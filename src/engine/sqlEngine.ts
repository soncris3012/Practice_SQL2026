import initSqlJs, { Database, SqlJsStatic } from 'sql.js';
import {
  ConsoleMessage,
  DatabaseId,
  ExecutionResult,
  Exercise,
  LiveColumnInfo,
  LiveTableInfo,
  QueryResult,
  ValidationResult,
} from '@/types';
import { databasesMap, normalizeDatabaseId } from '@/data/databases';
import {
  formatSqlServerError,
  preprocessTSqlStatement,
  registerTSqlFunctions,
  splitGoBatches,
  splitSqlStatements,
} from './tsqlAdapter';
import {
  batchNeedsInterpreter,
  finishStatement,
  rehydrateTSqlObjects,
  rewriteRegisteredFunctionCalls,
  rewriteTsqlMutations,
  runBatchInterpreted,
  tryExecuteProcedureCall,
  tryHandleProceduralDDL,
} from './tsqlProcedural';
import { tryHandleAlterTable } from './tsqlAlterTable';

let SQL: SqlJsStatic | null = null;
let activeDb: Database | null = null;
let activeDbId: DatabaseId = 'QL_SinhVien';

export async function getSqlInstance(): Promise<SqlJsStatic> {
  if (SQL) return SQL;
  const isNode =
    typeof window === 'undefined' &&
    typeof process !== 'undefined' &&
    typeof process.cwd === 'function';
  SQL = await initSqlJs({
    locateFile: (file: string) =>
      isNode ? `${process.cwd()}/public/${file}` : `/${file}`,
  } as any);
  return SQL;
}

function formatElapsedMs(ms: number): string {
  const totalMs = Math.max(0, Math.round(ms));
  const hours = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const millis = totalMs % 1000;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

export async function initDatabaseFromSeed(dbId: DatabaseId = 'QL_SinhVien'): Promise<Database> {
  const sqlInstance = await getSqlInstance();
  if (activeDb) {
    try {
      activeDb.close();
    } catch {
      // ignore close errors
    }
  }

  const normalized = normalizeDatabaseId(dbId);
  const db = new sqlInstance.Database();
  registerTSqlFunctions(db);

  const cfg = databasesMap[normalized];
  if (cfg?.initSql) {
    db.run(cfg.initSql);
  }
  db.run('PRAGMA foreign_keys = ON;');

  activeDb = db;
  activeDbId = normalized;
  return db;
}

export async function loadDatabaseFromBinary(
  dbId: DatabaseId,
  binaryData: Uint8Array
): Promise<Database> {
  const sqlInstance = await getSqlInstance();
  if (activeDb) {
    try {
      activeDb.close();
    } catch {
      // ignore
    }
  }

  const db = new sqlInstance.Database(binaryData);
  registerTSqlFunctions(db);
  db.run('PRAGMA foreign_keys = ON;');
  rehydrateTSqlObjects(db, normalizeDatabaseId(dbId));

  activeDb = db;
  activeDbId = normalizeDatabaseId(dbId);
  return db;
}

export function exportActiveDatabaseBinary(): Uint8Array | null {
  if (!activeDb) return null;
  try {
    return activeDb.export();
  } catch {
    return null;
  }
}

export async function getActiveDatabase(dbId?: DatabaseId): Promise<Database> {
  if (!activeDb || (dbId && dbId !== activeDbId)) {
    return await initDatabaseFromSeed(dbId || activeDbId);
  }
  return activeDb;
}

export function getCurrentDbId(): DatabaseId {
  return activeDbId;
}

const MUTATION_VERB_REGEX =
  /^\s*(CREATE|ALTER|DROP|INSERT|UPDATE|DELETE|TRUNCATE|REPLACE)\b/i;

/**
 * Simple batch-local @var substitution for DECLARE / SET statements
 */
function substituteBatchVars(sql: string, vars: Map<string, string>): string {
  if (vars.size === 0) return sql;
  let result = sql;
  vars.forEach((valLiteral, varName) => {
    const escaped = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    result = result.replace(new RegExp(`${escaped}\\b`, 'gi'), valLiteral);
  });
  return result;
}

function toSqlLiteral(val: any): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

function splitTopLevelCommas(body: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inSingle = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === "'") {
      inSingle = !inSingle;
      cur += c;
      continue;
    }
    if (!inSingle) {
      if (c === '(') depth++;
      else if (c === ')') depth = Math.max(0, depth - 1);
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

/**
 * Run a script inside an arbitrary sql.js Database instance (used for both Workbench execution & Auto-grading).
 */
export function runTSqlOnDbInstance(
  db: Database,
  rawScript: string,
  dbId: DatabaseId
): ExecutionResult {
  const t0 = performance.now();
  const messages: ConsoleMessage[] = [];
  const results: QueryResult[] = [];
  let totalRowsAffected = 0;
  let hasMutatedSchemaOrData = false;
  let switchedDatabase: DatabaseId | undefined;
  let hasError = false;

  const trimmed = rawScript.trim();
  if (!trimmed) {
    const elapsed = performance.now() - t0;
    return {
      success: true,
      results: [],
      messages: [
        { type: 'info', text: 'Commands completed successfully.' },
        { type: 'info', text: `Completion time: ${formatElapsedMs(elapsed)}` },
      ],
      totalRowsAffected: 0,
      executionTimeMs: Math.round(elapsed * 100) / 100,
      formattedElapsed: formatElapsedMs(elapsed),
      hasMutatedSchemaOrData: false,
    };
  }

  const batches = splitGoBatches(rawScript);

  for (const batch of batches) {
    const batchVars = new Map<string, string>();

    // Batch có IF / WHILE / CURSOR / TRY...CATCH / biến bảng: chạy bằng trình thông dịch T-SQL
    if (batchNeedsInterpreter(batch.sql)) {
      const out = runBatchInterpreted(db, batch.sql, dbId, batchVars, batch.startLine);
      out.results.forEach((r) => results.push({ ...r, statementIndex: results.length + 1 }));
      messages.push(...out.messages);
      totalRowsAffected += out.totalRowsAffected;
      if (out.hasMutatedSchemaOrData) hasMutatedSchemaOrData = true;
      if (out.switchedDatabase) switchedDatabase = out.switchedDatabase;
      if (out.hasError) {
        hasError = true;
        break;
      }
      continue;
    }

    const statements = splitSqlStatements(batch.sql, batch.startLine);

    for (const stmtChunk of statements) {
      messages.push(...finishStatement(db));
      const sqlWithVars = substituteBatchVars(stmtChunk.sql, batchVars);

      // 1. CREATE / ALTER / DROP PROCEDURE, FUNCTION, TRIGGER (T-SQL)
      const ddlRes = tryHandleProceduralDDL(db, stmtChunk.sql, dbId);
      if (ddlRes.handled) {
        if (ddlRes.error) {
          hasError = true;
          messages.push({ type: 'error', text: ddlRes.error });
          break;
        }
        hasMutatedSchemaOrData = true;
        if (ddlRes.message) {
          messages.push({ type: 'info', text: ddlRes.message });
        }
        continue;
      }

      // 2. EXEC / EXECUTE thủ tục (hỗ trợ tham số OUTPUT ghi ngược vào biến batch)
      const procExec = tryExecuteProcedureCall(db, stmtChunk.sql, dbId, batchVars);
      if (procExec.handled && procExec.output) {
        procExec.output.results.forEach((r) => results.push({ ...r, statementIndex: results.length + 1 }));
        messages.push(...procExec.output.messages);
        totalRowsAffected += procExec.output.totalRowsAffected;
        if (procExec.output.hasMutatedSchemaOrData) hasMutatedSchemaOrData = true;
        if (procExec.output.hasError) {
          hasError = true;
          break;
        }
        continue;
      }

      // 3. ALTER TABLE nâng cao: ADD CONSTRAINT UNIQUE/PK/FK/DEFAULT FOR, ALTER COLUMN
      const altRes = tryHandleAlterTable(db, sqlWithVars);
      if (altRes.handled) {
        if (altRes.error) {
          hasError = true;
          messages.push({
            type: 'error',
            text: altRes.error.replace(
              /^(Msg \d+, Level \d+, State \d+)\n/,
              `$1, Line ${stmtChunk.startLine}\n`
            ),
          });
          break;
        }
        hasMutatedSchemaOrData = true;
        messages.push({ type: 'info', text: altRes.message || 'Commands completed successfully.' });
        continue;
      }

      const rewrittenVarsSql = rewriteTsqlMutations(rewriteRegisteredFunctionCalls(db, sqlWithVars));
      const pre = preprocessTSqlStatement(rewrittenVarsSql, dbId);

      if (pre.kind === 'use') {
        if (pre.targetDb) {
          switchedDatabase = pre.targetDb;
          messages.push({
            type: 'info',
            text: `Changed database context to '${pre.targetDb}'.`,
          });
        } else {
          messages.push({
            type: 'warning',
            text: `Database context note: chỉ hỗ trợ các DB thực hành có sẵn trong Object Explorer.`,
          });
        }
        continue;
      }

      if (pre.kind === 'unsupported') {
        messages.push({
          type: 'warning',
          text: pre.unsupportedReason || 'Cú pháp chưa được hỗ trợ trực tiếp trong SQLite WASM.',
        });
        continue;
      }

      if (pre.kind === 'declare') {
        // Parse: DECLARE @var TYPE [= expr] [, @var2 TYPE [= expr]]
        const body = sqlWithVars.replace(/^DECLARE\s+/i, '').trim();
        const declParts = splitTopLevelCommas(body);
        for (const p of declParts) {
          const m = p.trim().match(/^(@[A-Za-z0-9_]+)\s+[^\s=(]+(?:\s*\([^)]+\))?(?:\s*=\s*([\s\S]+))?$/i);
          if (m) {
            const varName = m[1].toLowerCase();
            if (m[2]) {
              try {
                const evalPre = preprocessTSqlStatement(`SELECT ${m[2]}`, dbId);
                const valRes = db.exec(evalPre.statements[0]);
                const val = valRes[0]?.values?.[0]?.[0];
                batchVars.set(varName, toSqlLiteral(val));
              } catch {
                batchVars.set(varName, 'NULL');
              }
            } else {
              batchVars.set(varName, 'NULL');
            }
          }
        }
        continue;
      }

      if (pre.kind === 'set') {
        const m = sqlWithVars.match(/^SET\s+(@[A-Za-z0-9_]+)\s*=\s*([\s\S]+)$/i);
        if (m) {
          const varName = m[1].toLowerCase();
          try {
            const evalPre = preprocessTSqlStatement(`SELECT ${m[2]}`, dbId);
            const valRes = db.exec(evalPre.statements[0]);
            const val = valRes[0]?.values?.[0]?.[0];
            batchVars.set(varName, toSqlLiteral(val));
          } catch (err: any) {
            hasError = true;
            messages.push({
              type: 'error',
              text: formatSqlServerError(err?.message || String(err), stmtChunk.startLine),
            });
            break;
          }
        }
        continue;
      }

      if (pre.kind === 'print') {
        try {
          const printRes = db.exec(pre.statements[0]);
          const printVal = printRes[0]?.values?.[0]?.[0];
          messages.push({
            type: 'info',
            text: printVal === null || printVal === undefined ? 'NULL' : String(printVal),
          });
        } catch (err: any) {
          hasError = true;
          messages.push({
            type: 'error',
            text: formatSqlServerError(err?.message || String(err), stmtChunk.startLine),
          });
          break;
        }
        continue;
      }

      // Execute normal SQL statements
      for (const s of pre.statements) {
        if (!s.trim()) continue;
        try {
          const isDml = /^\s*(INSERT|UPDATE|DELETE)\b/i.test(s);
          const isDdl = /^\s*(CREATE|ALTER|DROP|TRUNCATE)\b/i.test(s);
          const isReturning = /\bRETURNING\b/i.test(s);

          const stmt = db.prepare(s);
          try {
            const colNames = stmt.getColumnNames();
            if (colNames && colNames.length > 0 && (!isDml || isReturning)) {
              const rows: any[][] = [];
              while (stmt.step()) {
                rows.push(stmt.get());
              }
              results.push({
                statementIndex: results.length + 1,
                columns: colNames,
                values: rows,
              });
              totalRowsAffected += rows.length;
              messages.push({
                type: 'info',
                text: `(${rows.length} ${rows.length === 1 ? 'row' : 'rows'} affected)`,
              });
            } else {
              stmt.step();
              if (isDml) {
                const modified = db.getRowsModified();
                totalRowsAffected += modified;
                hasMutatedSchemaOrData = true;
                messages.push({
                  type: 'info',
                  text: `(${modified} ${modified === 1 ? 'row' : 'rows'} affected)`,
                });
              } else {
                messages.push({ type: 'info', text: 'Commands completed successfully.' });
              }
            }
          } finally {
            stmt.free();
          }

          if (isDdl || MUTATION_VERB_REGEX.test(s)) {
            hasMutatedSchemaOrData = true;
          }
        } catch (err: any) {
          hasError = true;
          messages.push({
            type: 'error',
            text: formatSqlServerError(err?.message || String(err), stmtChunk.startLine),
          });
          break;
        }
      }

      if (hasError) break;
    }

    messages.push(...finishStatement(db));
    if (hasError) break;
  }

  const elapsed = performance.now() - t0;
  const formattedElapsed = formatElapsedMs(elapsed);

  if (!hasError && messages.length === 0) {
    messages.push({ type: 'info', text: 'Commands completed successfully.' });
  }
  messages.push({ type: 'info', text: `Completion time: ${formattedElapsed}` });

  return {
    success: !hasError,
    results,
    messages,
    totalRowsAffected,
    executionTimeMs: Math.round(elapsed * 100) / 100,
    formattedElapsed,
    hasMutatedSchemaOrData: !hasError && hasMutatedSchemaOrData,
    switchedDatabase,
  };
}

/**
 * Execute T-SQL in the active Workbench Database.
 */
export async function executeTSql(
  sqlQuery: string,
  targetDbId?: DatabaseId
): Promise<ExecutionResult> {
  const db = await getActiveDatabase(targetDbId);
  const effectiveDbId = targetDbId || activeDbId;
  return runTSqlOnDbInstance(db, sqlQuery, effectiveDbId);
}

/**
 * Dynamically inspect active database schema (merging seed T-SQL type hints with live sqlite_master).
 */
export async function inspectLiveSchema(dbId?: DatabaseId): Promise<LiveTableInfo[]> {
  const targetDbId = dbId || activeDbId;
  const db = await getActiveDatabase(targetDbId);
  const seedTables = databasesMap[targetDbId]?.tables || [];
  const seedMap = new Map(seedTables.map((t) => [t.name.toLowerCase(), t]));

  const masterRes = db.exec(
    `SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' AND name != '__tsql_objects' ORDER BY type, name;`
  );
  if (!masterRes[0]) return [];

  const liveObjects: LiveTableInfo[] = [];

  for (const row of masterRes[0].values) {
    const objName = String(row[0]);
    const objType = String(row[1]) === 'view' ? 'view' : 'table';
    const seedTbl = seedMap.get(objName.toLowerCase());

    const colRes = db.exec(`PRAGMA table_info("${objName}");`);
    const fkRes = objType === 'table' ? db.exec(`PRAGMA foreign_key_list("${objName}");`) : [];

    const fkMap = new Map<string, { table: string; column: string }>();
    if (fkRes[0]) {
      for (const fkRow of fkRes[0].values) {
        // id, seq, table, from, to, ...
        fkMap.set(String(fkRow[3]).toLowerCase(), {
          table: String(fkRow[2]),
          column: String(fkRow[4]),
        });
      }
    }

    const columns: LiveColumnInfo[] = [];
    if (colRes[0]) {
      for (const cRow of colRes[0].values) {
        const colName = String(cRow[1]);
        const rawType = String(cRow[2] || 'NVARCHAR(100)');
        const notNull = Number(cRow[3]) === 1;
        const isPk = Number(cRow[5]) > 0;
        const seedCol = seedTbl?.columns.find(
          (sc) => sc.name.toLowerCase() === colName.toLowerCase()
        );

        columns.push({
          name: colName,
          type: seedCol?.type || rawType.toUpperCase(),
          pk: isPk || Boolean(seedCol?.pk),
          fk: fkMap.get(colName.toLowerCase()) || seedCol?.fk,
          nullable: seedCol ? seedCol.nullable !== false : !notNull && !isPk,
        });
      }
    }

    liveObjects.push({
      name: objName,
      objectType: objType,
      columns,
    });
  }

  return liveObjects;
}

/**
 * Semantic comparison of two query result tables with detailed diff explanation.
 */
export function compareQueryResults(
  userRes: QueryResult,
  expectedRes: QueryResult,
  checkOrder = false,
  checkColumnNames = false
): { match: boolean; details: string } {
  if (userRes.columns.length !== expectedRes.columns.length) {
    return {
      match: false,
      details: `Sai số lượng cột: Truy vấn trả về ${userRes.columns.length} cột (${userRes.columns.join(', ')}), đáp án cần ${expectedRes.columns.length} cột (${expectedRes.columns.join(', ')}).`,
    };
  }

  if (checkColumnNames) {
    const uCols = userRes.columns.map((c) => c.trim().toLowerCase());
    const eCols = expectedRes.columns.map((c) => c.trim().toLowerCase());
    for (let c = 0; c < eCols.length; c++) {
      if (uCols[c] !== eCols[c]) {
        return {
          match: false,
          details: `Sai tên/bí danh cột tại vị trí ${c + 1}: nhận được '${userRes.columns[c]}', mong đợi '${expectedRes.columns[c]}'.`,
        };
      }
    }
  }

  if (userRes.values.length !== expectedRes.values.length) {
    return {
      match: false,
      details: `Sai số lượng dòng: Truy vấn trả về ${userRes.values.length} dòng, nhưng kết quả mong đợi có ${expectedRes.values.length} dòng.`,
    };
  }

  const normalizeVal = (v: any): string => {
    if (v === null || v === undefined) return '__NULL__';
    if (typeof v === 'number') {
      return String(Math.round(v * 100) / 100);
    }
    return String(v).trim().toLowerCase();
  };

  const stringifyRow = (row: any[]) => row.map(normalizeVal).join(' | ');

  if (checkOrder) {
    for (let i = 0; i < expectedRes.values.length; i++) {
      const uStr = stringifyRow(userRes.values[i]);
      const eStr = stringifyRow(expectedRes.values[i]);
      if (uStr !== eStr) {
        return {
          match: false,
          details: `Dữ liệu hoặc thứ tự dòng #${i + 1} chưa khớp. Nhận được [${uStr}], mong đợi [${eStr}]. Kiểm tra lại ORDER BY hoặc điều kiện lọc.`,
        };
      }
    }
  } else {
    const uRows = userRes.values.map(stringifyRow).sort();
    const eRows = expectedRes.values.map(stringifyRow).sort();
    for (let i = 0; i < eRows.length; i++) {
      if (uRows[i] !== eRows[i]) {
        return {
          match: false,
          details: `Tập giá trị khác với đáp án (sai lệch tại dòng đối chiếu #${i + 1}: '${uRows[i]}' vs '${eRows[i]}'). Kiểm tra lại WHERE, JOIN, GROUP BY hoặc hàm xử lý.`,
        };
      }
    }
  }

  return { match: true, details: 'Kết quả khớp chính xác với đáp án.' };
}

/**
 * Compute expected output table for an exercise on an isolated seeded clone.
 */
export async function computeExpectedPreview(exercise: Exercise): Promise<QueryResult | null> {
  const sqlInstance = await getSqlInstance();
  const cfg = databasesMap[exercise.database];
  if (!cfg) return null;

  const db = new sqlInstance.Database();
  registerTSqlFunctions(db);
  db.run(cfg.initSql);
  db.run('PRAGMA foreign_keys = ON;');

  try {
    if (
      exercise.gradingMode === 'dml_state' ||
      exercise.gradingMode === 'ddl_table' ||
      exercise.gradingMode === 'procedural'
    ) {
      runTSqlOnDbInstance(db, exercise.solution, exercise.database);
      if (exercise.gradingMode === 'procedural' && exercise.testCalls) {
        for (const tc of exercise.testCalls) {
          const r = runTSqlOnDbInstance(db, tc, exercise.database);
          if (r.results.length > 0) {
            const lastRes = r.results[r.results.length - 1];
            db.close();
            return lastRes;
          }
        }
      }
    }
    const execRes = runTSqlOnDbInstance(db, exercise.validationQuery, exercise.database);
    const lastRes = execRes.results[execRes.results.length - 1] || null;
    db.close();
    return lastRes;
  } catch {
    db.close();
    return null;
  }
}

/**
 * Auto-grade user's T-SQL submission against the exercise on isolated cloned DBs.
 */
export async function evaluateExerciseSubmission(
  userSql: string,
  exercise: Exercise
): Promise<ValidationResult> {
  if (!userSql.trim()) {
    return {
      isCorrect: false,
      message: 'Trình soạn thảo chưa có mã SQL.',
      diagnosticDetails: 'Vui lòng viết câu truy vấn trước khi bấm Chấm bài.',
    };
  }

  const sqlInstance = await getSqlInstance();
  const cfg = databasesMap[exercise.database];
  if (!cfg) {
    return { isCorrect: false, message: 'Không tìm thấy cấu hình CSDL mẫu.' };
  }

  const createSeededClone = () => {
    const clone = new sqlInstance.Database();
    registerTSqlFunctions(clone);
    clone.run(cfg.initSql);
    clone.run('PRAGMA foreign_keys = ON;');
    return clone;
  };

  const mode = exercise.gradingMode || 'result';

  // Mode 0: Procedural (CREATE PROC / CREATE FUNCTION / CREATE TRIGGER) verification
  if (mode === 'procedural') {
    const expectedClone = createSeededClone();
    const userClone = createSeededClone();

    try {
      const expDef = runTSqlOnDbInstance(expectedClone, exercise.solution, exercise.database);
      if (!expDef.success) {
        expectedClone.close();
        userClone.close();
        return { isCorrect: false, message: 'Lỗi cấu hình đáp án mẫu thủ tục/hàm.' };
      }

      const userDef = runTSqlOnDbInstance(userClone, userSql, exercise.database);
      if (!userDef.success) {
        const errLine = userDef.messages.find((m) => m.type === 'error')?.text;
        expectedClone.close();
        userClone.close();
        return {
          isCorrect: false,
          message: 'Lỗi biên dịch Thủ tục / Hàm / Trigger.',
          diagnosticDetails: errLine,
        };
      }

      const calls =
        exercise.testCalls && exercise.testCalls.length > 0
          ? exercise.testCalls
          : [exercise.validationQuery];

      let lastExpectedResult: QueryResult | undefined;
      let lastUserResult: QueryResult | undefined;

      for (let i = 0; i < calls.length; i++) {
        const callSql = calls[i];
        const expRun = runTSqlOnDbInstance(expectedClone, callSql, exercise.database);
        const usrRun = runTSqlOnDbInstance(userClone, callSql, exercise.database);

        if (expRun.results.length > 0) {
          lastExpectedResult = expRun.results[expRun.results.length - 1];
        }
        if (usrRun.results.length > 0) {
          lastUserResult = usrRun.results[usrRun.results.length - 1];
        }

        // Case A: Expected to reject/abort (e.g. validation trigger or RAISERROR in proc)
        if (!expRun.success) {
          if (usrRun.success) {
            expectedClone.close();
            userClone.close();
            return {
              isCorrect: false,
              message: `Chưa chặn được trường hợp vi phạm (Test case ${i + 1}).`,
              diagnosticDetails: `Khi chạy "${callSql}", hệ thống cần phát hiện vi phạm và báo lỗi/ROLLBACK, nhưng lệnh của bạn vẫn cho phép chạy qua.`,
            };
          }
          continue;
        }

        // Case B: Expected to succeed
        if (!usrRun.success) {
          const errLine = usrRun.messages.find((m) => m.type === 'error')?.text;
          expectedClone.close();
          userClone.close();
          return {
            isCorrect: false,
            message: `Lỗi khi chạy thử nghiệm Test case ${i + 1}.`,
            diagnosticDetails: `Lệnh "${callSql}" bị lỗi: ${errLine || 'Không xác định'}`,
            expectedResult: lastExpectedResult,
          };
        }

        if (expRun.results.length > 0) {
          const expRes = expRun.results[expRun.results.length - 1];
          const usrRes = usrRun.results[usrRun.results.length - 1];
          if (!usrRes) {
            expectedClone.close();
            userClone.close();
            return {
              isCorrect: false,
              message: `Test case ${i + 1} không trả về dữ liệu.`,
              diagnosticDetails: `Khi chạy "${callSql}", đáp án trả về bảng dữ liệu nhưng bài làm của bạn không có kết quả SELECT.`,
              expectedResult: expRes,
            };
          }
          const cmp = compareQueryResults(
            usrRes,
            expRes,
            Boolean(exercise.checkOrder),
            Boolean(exercise.requireExactColumnNames)
          );
          if (!cmp.match) {
            expectedClone.close();
            userClone.close();
            return {
              isCorrect: false,
              message: `Kết quả Test case ${i + 1} chưa khớp.`,
              diagnosticDetails: `Test "${callSql}": ${cmp.details}`,
              userResult: usrRes,
              expectedResult: expRes,
            };
          }
        }
      }

      // Final DB state verification via validationQuery if specified
      if (exercise.validationQuery && exercise.validationQuery.trim()) {
        const expCheck = runTSqlOnDbInstance(
          expectedClone,
          exercise.validationQuery,
          exercise.database
        );
        const usrCheck = runTSqlOnDbInstance(
          userClone,
          exercise.validationQuery,
          exercise.database
        );
        const expState = expCheck.results[expCheck.results.length - 1];
        const usrState = usrCheck.results[usrCheck.results.length - 1];
        if (expState) {
          lastExpectedResult = expState;
          if (!usrState) {
            expectedClone.close();
            userClone.close();
            return {
              isCorrect: false,
              message: 'Không kiểm tra được trạng thái dữ liệu sau khi chạy.',
              expectedResult: expState,
            };
          }
          lastUserResult = usrState;
          const cmpState = compareQueryResults(
            usrState,
            expState,
            Boolean(exercise.checkOrder),
            Boolean(exercise.requireExactColumnNames)
          );
          if (!cmpState.match) {
            expectedClone.close();
            userClone.close();
            return {
              isCorrect: false,
              message: 'Trạng thái dữ liệu sau khi thực thi Thủ tục / Trigger chưa khớp.',
              diagnosticDetails: cmpState.details,
              userResult: usrState,
              expectedResult: expState,
            };
          }
        }
      }

      expectedClone.close();
      userClone.close();
      return {
        isCorrect: true,
        message: `Chính xác (${exercise.id.toUpperCase()}): Đã vượt qua toàn bộ ${calls.length} test case kiểm thử.`,
        userResult: lastUserResult,
        expectedResult: lastExpectedResult,
      };
    } catch (err: any) {
      expectedClone.close();
      userClone.close();
      return {
        isCorrect: false,
        message: 'Lỗi hệ thống khi chấm bài Thủ tục / Hàm / Trigger.',
        diagnosticDetails: err?.message || String(err),
      };
    }
  }

  // Mode 1: DDL / DML state verification
  if (mode === 'dml_state' || mode === 'ddl_table') {
    const expectedClone = createSeededClone();
    const userClone = createSeededClone();

    try {
      runTSqlOnDbInstance(expectedClone, exercise.solution, exercise.database);
      const expectedCheck = runTSqlOnDbInstance(
        expectedClone,
        exercise.validationQuery,
        exercise.database
      );
      const expectedResult = expectedCheck.results[expectedCheck.results.length - 1];

      const userRun = runTSqlOnDbInstance(userClone, userSql, exercise.database);
      if (!userRun.success) {
        const errLine = userRun.messages.find((m) => m.type === 'error')?.text;
        expectedClone.close();
        userClone.close();
        return {
          isCorrect: false,
          message: 'Lỗi thực thi SQL khi chấm bài.',
          diagnosticDetails: errLine,
          expectedResult,
        };
      }

      const userCheck = runTSqlOnDbInstance(
        userClone,
        exercise.validationQuery,
        exercise.database
      );
      const userResult = userCheck.results[userCheck.results.length - 1];

      expectedClone.close();
      userClone.close();

      if (!expectedResult) {
        return { isCorrect: false, message: 'Lỗi cấu hình kiểm thử bài tập.' };
      }
      if (!userResult) {
        return {
          isCorrect: false,
          message: 'Không tìm thấy đối tượng/dữ liệu sau khi thực thi lệnh.',
          diagnosticDetails: 'Kiểm tra lại tên bảng, tên cột hoặc lệnh DDL/DML của bạn.',
          expectedResult,
        };
      }

      const cmp = compareQueryResults(
        userResult,
        expectedResult,
        Boolean(exercise.checkOrder),
        Boolean(exercise.requireExactColumnNames)
      );

      return {
        isCorrect: cmp.match,
        message: cmp.match
          ? `Đạt yêu cầu (${exercise.id.toUpperCase()}): Trạng thái bảng và dữ liệu khớp hoàn toàn.`
          : 'Trạng thái dữ liệu sau khi thực thi chưa khớp với đáp án.',
        diagnosticDetails: cmp.details,
        userResult,
        expectedResult,
      };
    } catch (err: any) {
      expectedClone.close();
      userClone.close();
      return {
        isCorrect: false,
        message: 'Lỗi hệ thống khi chấm bài DDL/DML.',
        diagnosticDetails: err?.message || String(err),
      };
    }
  }

  // Mode 2: Standard SELECT / CTE / View Query result verification
  const expectedClone = createSeededClone();
  const userClone = createSeededClone();

  try {
    const expectedRun = runTSqlOnDbInstance(
      expectedClone,
      exercise.validationQuery,
      exercise.database
    );
    const expectedResult = expectedRun.results[expectedRun.results.length - 1];

    const userRun = runTSqlOnDbInstance(userClone, userSql, exercise.database);
    expectedClone.close();
    userClone.close();

    if (!userRun.success) {
      const errLine = userRun.messages.find((m) => m.type === 'error')?.text;
      return {
        isCorrect: false,
        message: 'Câu truy vấn gặp lỗi cú pháp hoặc tên đối tượng.',
        diagnosticDetails: errLine,
        expectedResult,
      };
    }

    if (!expectedResult) {
      return { isCorrect: false, message: 'Lỗi cấu hình câu kiểm thử đáp án.' };
    }

    const userResult = userRun.results[userRun.results.length - 1];
    if (!userResult) {
      return {
        isCorrect: false,
        message: 'Truy vấn không trả về tập kết quả nào.',
        diagnosticDetails: 'Hãy chắc chắn bạn có câu lệnh SELECT trả về bảng dữ liệu.',
        expectedResult,
      };
    }

    const hasOrderBy =
      exercise.checkOrder !== undefined
        ? exercise.checkOrder
        : /\border\s+by\b/i.test(exercise.validationQuery);

    const cmp = compareQueryResults(
      userResult,
      expectedResult,
      hasOrderBy,
      Boolean(exercise.requireExactColumnNames)
    );

    return {
      isCorrect: cmp.match,
      message: cmp.match
        ? `Chính xác (${exercise.id.toUpperCase()}): Tập kết quả hoàn toàn hợp lệ.`
        : 'Tập kết quả chưa khớp với yêu cầu bài tập.',
      diagnosticDetails: cmp.details,
      userResult,
      expectedResult,
    };
  } catch (err: any) {
    expectedClone.close();
    userClone.close();
    return {
      isCorrect: false,
      message: 'Lỗi chấm bài.',
      diagnosticDetails: err?.message || String(err),
    };
  }
}
