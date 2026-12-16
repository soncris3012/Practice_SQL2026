import { Database } from 'sql.js';

/* ==========================================================================
 * ALTER TABLE nâng cao cho T-SQL trên SQLite:
 *  - ADD CONSTRAINT <tên> UNIQUE / PRIMARY KEY / FOREIGN KEY / DEFAULT ... FOR <cột>
 *  - ALTER COLUMN <cột> <kiểu> [NULL | NOT NULL]
 *  - sp_rename (bảng / cột)
 * SQLite không hỗ trợ trực tiếp các lệnh này nên bảng được dựng lại
 * (tạo bảng mới, chép dữ liệu, xóa bảng cũ, đổi tên, tạo lại index/trigger).
 * ========================================================================== */

export interface AlterTableResult {
  handled: boolean;
  message?: string;
  error?: string;
}

const q = (name: string) => `"${name.replace(/"/g, '""')}"`;
const stripId = (s: string) => s.trim().replace(/^\[|\]$/g, '').replace(/^"|"$/g, '');
const stripDbo = (s: string) => s.replace(/^\s*\[?dbo\]?\s*\.\s*/i, '');

function splitTop(body: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inStr = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === "'") inStr = !inStr;
    if (!inStr) {
      if (c === '(') depth++;
      else if (c === ')') depth--;
      else if (c === ',' && depth === 0) {
        parts.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += c;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

interface Rebuild {
  header: string; // "CREATE TABLE name"
  parts: string[];
}

function readCreateSql(db: Database, table: string): Rebuild | null {
  const res = db.exec(
    `SELECT sql FROM sqlite_master WHERE type = 'table' AND lower(name) = lower(${"'" + table.replace(/'/g, "''") + "'"})`
  );
  const sql = res[0]?.values?.[0]?.[0];
  if (!sql || typeof sql !== 'string') return null;
  const open = sql.indexOf('(');
  const close = sql.lastIndexOf(')');
  if (open < 0 || close < open) return null;
  return {
    header: sql.slice(0, open).trim(),
    parts: splitTop(sql.slice(open + 1, close)),
  };
}

const TABLE_CONSTRAINT_START = /^(CONSTRAINT|PRIMARY|FOREIGN|UNIQUE|CHECK)\b/i;

function colName(part: string): string {
  const m = part.match(/^("[^"]+"|\[[^\]]+\]|\S+)/);
  return m ? stripId(m[1]) : '';
}

function rebuildTable(
  db: Database,
  table: string,
  transform: (parts: string[]) => string[] | string
): string | null {
  const info = readCreateSql(db, table);
  if (!info) return `Msg 4902, Level 16, State 1\nCannot find the object "${table}" because it does not exist or you do not have permissions.`;
  const result = transform(info.parts);
  if (typeof result === 'string') return result;

  const newName = `__rebuild_${table}`;
  const colsRes = db.exec(`PRAGMA table_info(${q(table)})`);
  const oldCols: string[] = colsRes[0] ? colsRes[0].values.map((r) => String(r[1])) : [];
  const newColNames = result.filter((p) => !TABLE_CONSTRAINT_START.test(p)).map(colName);
  const copyCols = oldCols.filter((c) => newColNames.some((n) => n.toLowerCase() === c.toLowerCase()));

  const aux = db.exec(
    `SELECT sql FROM sqlite_master WHERE tbl_name = ${"'" + table.replace(/'/g, "''") + "'"} AND type IN ('index','trigger') AND sql IS NOT NULL`
  );
  const auxSql: string[] = aux[0] ? aux[0].values.map((r) => String(r[0])) : [];

  const fkRes = db.exec('PRAGMA foreign_keys');
  const fkWasOn = Number(fkRes[0]?.values?.[0]?.[0]) === 1;
  try {
    db.run('PRAGMA foreign_keys = OFF');
  } catch {
    // ignore
  }
  db.run('SAVEPOINT tsql_alter_rebuild');
  try {
    db.run('PRAGMA legacy_alter_table = ON');
    db.run(`DROP TABLE IF EXISTS ${q(newName)}`);
    db.run(`CREATE TABLE ${q(newName)} (\n  ${result.join(',\n  ')}\n)`);
    if (copyCols.length > 0) {
      const list = copyCols.map(q).join(', ');
      db.run(`INSERT INTO ${q(newName)} (${list}) SELECT ${list} FROM ${q(table)}`);
    }
    db.run(`DROP TABLE ${q(table)}`);
    db.run(`ALTER TABLE ${q(newName)} RENAME TO ${q(table)}`);
    for (const s of auxSql) db.run(s);
    db.run('RELEASE tsql_alter_rebuild');
    return null;
  } catch (e) {
    try {
      db.run('ROLLBACK TO tsql_alter_rebuild');
      db.run('RELEASE tsql_alter_rebuild');
    } catch {
      // ignore
    }
    const msg = e instanceof Error ? e.message : String(e);
    if (/UNIQUE constraint failed/i.test(msg)) {
      return `Msg 1505, Level 16, State 1\nDữ liệu hiện có đang trùng lặp nên không thể thêm ràng buộc (${msg}).`;
    }
    if (/FOREIGN KEY constraint failed/i.test(msg)) {
      return 'Msg 547, Level 16, State 0\nDữ liệu hiện có vi phạm khóa ngoại nên không thể thêm ràng buộc.';
    }
    if (/NOT NULL constraint failed/i.test(msg)) {
      return `Msg 515, Level 16, State 2\nCột đang có giá trị NULL nên không thể đặt NOT NULL (${msg}).`;
    }
    if (/CHECK constraint failed/i.test(msg)) {
      return `Msg 547, Level 16, State 0\nDữ liệu hiện có vi phạm điều kiện CHECK (${msg}).`;
    }
    return `Msg 50000, Level 16, State 1\n${msg}`;
  } finally {
    try {
      db.run('PRAGMA legacy_alter_table = OFF');
      if (fkWasOn) db.run('PRAGMA foreign_keys = ON');
    } catch {
      // ignore
    }
  }
}

const ID = '(\\[?"?[A-Za-z0-9_]+"?\\]?)';
const TBL = `((?:\\[?dbo\\]?\\s*\\.\\s*)?${ID})`;

export function tryHandleAlterTable(db: Database, rawSql: string): AlterTableResult {
  const sql = rawSql.trim().replace(/;+\s*$/, '');
  if (!/^ALTER\s+TABLE\b/i.test(sql)) return { handled: false };

  // ADD CONSTRAINT name UNIQUE [CLUSTERED|NONCLUSTERED] (cols)
  let m = sql.match(
    new RegExp(`^ALTER\\s+TABLE\\s+${TBL}\\s+ADD\\s+CONSTRAINT\\s+${ID}\\s+UNIQUE\\s*(?:NONCLUSTERED|CLUSTERED)?\\s*\\(([^)]+)\\)$`, 'i')
  );
  if (m) {
    const table = stripId(stripDbo(m[1]));
    const name = stripId(m[3]);
    const cols = m[4].split(',').map((c) => q(stripId(c.replace(/\b(ASC|DESC)\b/gi, '').trim())));
    try {
      db.run(`CREATE UNIQUE INDEX ${q(name)} ON ${q(table)} (${cols.join(', ')})`);
      return { handled: true, message: 'Commands completed successfully.' };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return {
        handled: true,
        error: /UNIQUE constraint failed/i.test(msg)
          ? `Msg 1505, Level 16, State 1\nDữ liệu hiện có đang trùng lặp nên không thể thêm ràng buộc UNIQUE (${msg}).`
          : `Msg 50000, Level 16, State 1\n${msg}`,
      };
    }
  }

  // ADD CONSTRAINT name PRIMARY KEY (cols)
  m = sql.match(
    new RegExp(`^ALTER\\s+TABLE\\s+${TBL}\\s+ADD\\s+CONSTRAINT\\s+${ID}\\s+PRIMARY\\s+KEY\\s*(?:NONCLUSTERED|CLUSTERED)?\\s*\\(([^)]+)\\)$`, 'i')
  );
  if (m) {
    const table = stripId(stripDbo(m[1]));
    const name = stripId(m[3]);
    const cols = m[4].split(',').map((c) => q(stripId(c.trim())));
    const err = rebuildTable(db, table, (parts) => {
      if (parts.some((p) => /\bPRIMARY\s+KEY\b/i.test(p))) {
        return `Msg 1779, Level 16, State 0\nTable '${table}' already has a primary key defined on it.`;
      }
      return [...parts, `CONSTRAINT ${q(name)} PRIMARY KEY (${cols.join(', ')})`];
    });
    return err ? { handled: true, error: err } : { handled: true, message: 'Commands completed successfully.' };
  }

  // ADD CONSTRAINT name FOREIGN KEY (cols) REFERENCES tbl (cols) [ON DELETE ...]
  m = sql.match(
    new RegExp(
      `^ALTER\\s+TABLE\\s+${TBL}\\s+ADD\\s+CONSTRAINT\\s+${ID}\\s+FOREIGN\\s+KEY\\s*\\(([^)]+)\\)\\s*REFERENCES\\s+${TBL}\\s*(\\([^)]+\\))?\\s*([\\s\\S]*)$`,
      'i'
    )
  );
  if (m) {
    const table = stripId(stripDbo(m[1]));
    const name = stripId(m[3]);
    const cols = m[4].split(',').map((c) => q(stripId(c.trim())));
    const refTable = stripId(stripDbo(m[5]));
    const refCols = m[7]
      ? `(${m[7].slice(1, -1).split(',').map((c) => q(stripId(c.trim()))).join(', ')})`
      : '';
    const tail = (m[8] || '').trim();
    const err = rebuildTable(db, table, (parts) => [
      ...parts,
      `CONSTRAINT ${q(name)} FOREIGN KEY (${cols.join(', ')}) REFERENCES ${q(refTable)} ${refCols} ${tail}`.replace(/\s+/g, ' ').trim(),
    ]);
    return err ? { handled: true, error: err } : { handled: true, message: 'Commands completed successfully.' };
  }

  // ADD [CONSTRAINT name] DEFAULT expr FOR col
  m = sql.match(
    new RegExp(`^ALTER\\s+TABLE\\s+${TBL}\\s+ADD\\s+(?:CONSTRAINT\\s+${ID}\\s+)?DEFAULT\\s+([\\s\\S]+?)\\s+FOR\\s+${ID}$`, 'i')
  );
  if (m) {
    const table = stripId(stripDbo(m[1]));
    const name = m[3] ? stripId(m[3]) : '';
    let expr = m[4].trim();
    if (!/^\(/.test(expr) && !/^'/.test(expr) && !/^-?[0-9.]+$/.test(expr) && !/^N'/i.test(expr)) expr = `(${expr})`;
    expr = expr.replace(/^N'/i, "'");
    const target = stripId(m[5]).toLowerCase();
    let found = false;
    const err = rebuildTable(db, table, (parts) =>
      parts.map((p) => {
        if (TABLE_CONSTRAINT_START.test(p) || colName(p).toLowerCase() !== target) return p;
        found = true;
        const cleaned = p.replace(/\s+(?:CONSTRAINT\s+\S+\s+)?DEFAULT\s+(\([^)]*\)|'[^']*'|\S+)/i, '');
        return `${cleaned} ${name ? `CONSTRAINT ${q(name)} ` : ''}DEFAULT ${expr}`;
      })
    );
    if (!err && !found) {
      return { handled: true, error: `Msg 1911, Level 16, State 1\nColumn name '${stripId(m[5])}' does not exist in the target table '${table}'.` };
    }
    return err ? { handled: true, error: err } : { handled: true, message: 'Commands completed successfully.' };
  }

  // ALTER COLUMN col type [NULL | NOT NULL]
  m = sql.match(
    new RegExp(`^ALTER\\s+TABLE\\s+${TBL}\\s+ALTER\\s+COLUMN\\s+${ID}\\s+([A-Za-z0-9_]+(?:\\s*\\(\\s*(?:MAX|\\d+(?:\\s*,\\s*\\d+)?)\\s*\\))?)\\s*(NOT\\s+NULL|NULL)?$`, 'i')
  );
  if (m) {
    const table = stripId(stripDbo(m[1]));
    const col = stripId(m[3]);
    let newType = m[4].trim().replace(/\(\s*MAX\s*\)/i, '').trim();
    if (/^(N?VARCHAR|N?CHAR|N?TEXT)$/i.test(newType) && /MAX/i.test(m[4])) newType = 'TEXT';
    const nullSpec = (m[5] || '').replace(/\s+/g, ' ').toUpperCase();
    let found = false;
    const err = rebuildTable(db, table, (parts) =>
      parts.map((p) => {
        if (TABLE_CONSTRAINT_START.test(p) || colName(p).toLowerCase() !== col.toLowerCase()) return p;
        found = true;
        const rest = p.match(
          /^(?:"[^"]+"|\[[^\]]+\]|\S+)\s+[\s\S]*?((?:\s+(?:NOT\s+NULL|NULL|DEFAULT|PRIMARY|UNIQUE|CHECK|REFERENCES|CONSTRAINT|AUTOINCREMENT|COLLATE)\b[\s\S]*)?)$/i
        );
        let tail = rest ? rest[1] : '';
        if (nullSpec) tail = tail.replace(/(?<!DEFAULT\s)\b(NOT\s+NULL|NULL)\b/gi, '').replace(/\s+/g, ' ');
        return `${q(col)} ${newType}${nullSpec ? ` ${nullSpec}` : ''}${tail ? ` ${tail.trim()}` : ''}`;
      })
    );
    if (!err && !found) {
      return { handled: true, error: `Msg 4924, Level 16, State 1\nALTER TABLE ALTER COLUMN failed because column '${col}' does not exist in table '${table}'.` };
    }
    return err ? { handled: true, error: err } : { handled: true, message: 'Commands completed successfully.' };
  }

  return { handled: false };
}

/** sp_rename 'cu', 'moi' [, 'COLUMN'] */
export function trySpRename(
  db: Database,
  oldName: string,
  newName: string,
  objectType?: string
): AlterTableResult {
  const oldClean = stripDbo(oldName.trim());
  try {
    if ((objectType || '').toUpperCase() === 'COLUMN') {
      const parts = oldClean.split('.').map(stripId);
      if (parts.length < 2) {
        return { handled: true, error: "Msg 15248, Level 11, State 1\nTên cột cần có dạng 'Bang.Cot'." };
      }
      const col = parts[parts.length - 1];
      const table = parts[parts.length - 2];
      db.run(`ALTER TABLE ${q(table)} RENAME COLUMN ${q(col)} TO ${q(stripId(newName))}`);
    } else if ((objectType || '').toUpperCase() === 'INDEX') {
      return { handled: true, error: 'Msg 15248, Level 11, State 1\nsp_rename cho INDEX chưa được hỗ trợ trong sandbox.' };
    } else {
      db.run(`ALTER TABLE ${q(stripId(oldClean))} RENAME TO ${q(stripId(newName))}`);
    }
    return { handled: true, message: "Caution: Changing any part of an object name could break scripts and stored procedures." };
  } catch (e) {
    return { handled: true, error: `Msg 15225, Level 11, State 1\n${e instanceof Error ? e.message : String(e)}` };
  }
}
