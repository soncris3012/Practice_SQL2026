import { Database } from 'sql.js';
import { ConsoleMessage, DatabaseId, QueryResult } from '@/types';
import {
  formatSqlServerError,
  preprocessTSqlStatement,
  splitSqlStatements,
} from './tsqlAdapter';

export interface ProceduralParam {
  name: string;
  defaultValue?: string;
  isOutput?: boolean;
}

export interface ParsedProcedure {
  name: string;
  params: ProceduralParam[];
  body: string;
}

export interface ParsedFunction {
  name: string;
  kind: 'scalar' | 'table';
  params: ProceduralParam[];
  body: string;
}

interface ProceduralCatalog {
  procedures: Map<string, ParsedProcedure>;
  functions: Map<string, ParsedFunction>;
}

const catalogMap = new WeakMap<Database, ProceduralCatalog>();

export function getProceduralCatalog(db: Database): ProceduralCatalog {
  let cat = catalogMap.get(db);
  if (!cat) {
    cat = {
      procedures: new Map(),
      functions: new Map(),
    };
    catalogMap.set(db, cat);
  }
  return cat;
}

function normalizeObjectName(raw: string): string {
  return raw
    .trim()
    .replace(/^dbo\./i, '')
    .replace(/^\[|\]$/g, '')
    .replace(/^"|"$/g, '')
    .toLowerCase();
}

function stripOuterBeginEnd(sql: string): string {
  let s = sql.trim();
  if (/^BEGIN\b/i.test(s) && /\bEND\s*;?$/i.test(s)) {
    s = s.replace(/^BEGIN\b/i, '').replace(/\bEND\s*;?$/i, '').trim();
  }
  return s;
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
        if (cur.trim()) parts.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += c;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseParamList(rawParams: string): ProceduralParam[] {
  const cleaned = rawParams.trim().replace(/^\(|\)$/g, '').trim();
  if (!cleaned) return [];
  return splitTopLevelCommas(cleaned)
    .map((item) => {
      const isOutput = /\b(OUTPUT|OUT)\b/i.test(item);
      const withoutOut = item.replace(/\b(OUTPUT|OUT)\b/gi, '').trim();
      const eqIdx = withoutOut.indexOf('=');
      let left = withoutOut;
      let defaultValue: string | undefined;
      if (eqIdx !== -1) {
        left = withoutOut.slice(0, eqIdx).trim();
        defaultValue = withoutOut.slice(eqIdx + 1).trim();
      }
      const m = left.match(/^(@[A-Za-z0-9_]+)/);
      if (!m) return null;
      return {
        name: m[1].toLowerCase(),
        defaultValue,
        isOutput,
      } as ProceduralParam;
    })
    .filter((p): p is ProceduralParam => p !== null);
}

function toSqlLiteral(val: any): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number' || typeof val === 'bigint') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

function substituteVars(sql: string, vars: Map<string, string>): string {
  if (vars.size === 0) return sql;
  return sql.replace(/@[A-Za-z0-9_]+/g, (match) => {
    const key = match.toLowerCase();
    return vars.has(key) ? (vars.get(key) as string) : match;
  });
}

function findMatchingEnd(sql: string, beginIndex: number): number {
  let depth = 0;
  let i = beginIndex;
  let inSingle = false;
  while (i < sql.length) {
    const ch = sql[i];
    if (ch === "'") {
      inSingle = !inSingle;
      i++;
      continue;
    }
    if (!inSingle) {
      const rest = sql.slice(i);
      if (/^BEGIN\b/i.test(rest) && (i === 0 || !/[A-Za-z0-9_]/.test(sql[i - 1]))) {
        depth++;
        i += 5;
        continue;
      }
      if (/^END\b/i.test(rest) && (i === 0 || !/[A-Za-z0-9_]/.test(sql[i - 1]))) {
        depth--;
        if (depth === 0) return i;
        i += 3;
        continue;
      }
    }
    i++;
  }
  return -1;
}

function extractParenExpr(sql: string, openIdx: number): { inner: string; closeIdx: number } | null {
  if (sql[openIdx] !== '(') return null;
  let depth = 0;
  let inSingle = false;
  for (let i = openIdx; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'") {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle) {
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) {
          return {
            inner: sql.slice(openIdx + 1, i),
            closeIdx: i,
          };
        }
      }
    }
  }
  return null;
}

export function tryRegisterProcedure(db: Database, rawSql: string): {
  handled: boolean;
  message?: string;
  error?: string;
} {
  const trimmed = rawSql.trim();

  const dropMatch = trimmed.match(
    /^DROP\s+PROC(?:EDURE)?\s+(?:IF\s+EXISTS\s+)?(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s*;?$/i
  );
  if (dropMatch) {
    const name = normalizeObjectName(dropMatch[1]);
    getProceduralCatalog(db).procedures.delete(name);
    return { handled: true, message: 'Commands completed successfully.' };
  }

  const procMatch = trimmed.match(
    /^CREATE\s+(?:OR\s+ALTER\s+)?PROC(?:EDURE)?\s+(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s*([\s\S]*)$/i
  );
  if (!procMatch) return { handled: false };

  const name = normalizeObjectName(procMatch[1]);
  const rest = procMatch[2].trim();

  // Split parameter header and AS body
  const asMatch = rest.match(/\bAS\b([\s\S]+)$/i);
  if (!asMatch || asMatch.index === undefined) {
    return {
      handled: true,
      error: `Msg 156, Level 15, State 1: Thiếu từ khóa AS trong CREATE PROCEDURE '${name}'.`,
    };
  }

  const paramHeader = rest.slice(0, asMatch.index).trim();
  const body = stripOuterBeginEnd(asMatch[1]);
  if (!body) {
    return {
      handled: true,
      error: `Msg 156, Level 15, State 1: Thân thủ tục '${name}' không được để trống.`,
    };
  }

  const params = parseParamList(paramHeader);
  getProceduralCatalog(db).procedures.set(name, { name, params, body });
  return {
    handled: true,
    message: `Stored procedure '${name}' đã được biên dịch vào phiên thực hành.`,
  };
}

export function tryRegisterFunction(db: Database, rawSql: string): {
  handled: boolean;
  message?: string;
  error?: string;
} {
  const trimmed = rawSql.trim();

  const dropMatch = trimmed.match(
    /^DROP\s+FUNCTION\s+(?:IF\s+EXISTS\s+)?(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s*;?$/i
  );
  if (dropMatch) {
    const name = normalizeObjectName(dropMatch[1]);
    getProceduralCatalog(db).functions.delete(name);
    return { handled: true, message: 'Commands completed successfully.' };
  }

  const fnMatch = trimmed.match(
    /^CREATE\s+(?:OR\s+ALTER\s+)?FUNCTION\s+(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s*\(([\s\S]*)$/i
  );
  if (!fnMatch) return { handled: false };

  const name = normalizeObjectName(fnMatch[1]);
  const afterName = `(${fnMatch[2]}`;
  const paramGroup = extractParenExpr(afterName, 0);
  if (!paramGroup) {
    return {
      handled: true,
      error: `Msg 156, Level 15, State 1: Lỗi cú pháp danh sách tham số trong CREATE FUNCTION '${name}'.`,
    };
  }

  const params = parseParamList(paramGroup.inner);
  const afterParams = afterName.slice(paramGroup.closeIdx + 1).trim();

  // Inline Table-Valued Function: RETURNS TABLE AS RETURN (SELECT ...)
  const tvfMatch = afterParams.match(
    /^RETURNS\s+TABLE\s+AS\s+RETURN\s*\(([\s\S]+)\)\s*;?$/i
  );
  if (tvfMatch) {
    getProceduralCatalog(db).functions.set(name, {
      name,
      kind: 'table',
      params,
      body: tvfMatch[1].trim(),
    });
    return {
      handled: true,
      message: `Table-valued function 'dbo.${name}' đã được biên dịch vào phiên thực hành.`,
    };
  }

  // Scalar Function: RETURNS <type> AS BEGIN ... RETURN <expr>; END
  const scalarMatch = afterParams.match(
    /^RETURNS\s+[A-Za-z0-9_]+(?:\s*\([^)]+\))?\s+AS\s+([\s\S]+)$/i
  );
  if (!scalarMatch) {
    return {
      handled: true,
      error: `Msg 156, Level 15, State 1: Thiếu mệnh đề RETURNS ... AS hợp lệ trong CREATE FUNCTION '${name}'.`,
    };
  }

  const body = stripOuterBeginEnd(scalarMatch[1]);
  getProceduralCatalog(db).functions.set(name, {
    name,
    kind: 'scalar',
    params,
    body,
  });

  // Register scalar function into sqlite so SELECT dbo.fn(...) and WHERE dbo.fn(...) work directly
  const fnDef = getProceduralCatalog(db).functions.get(name)!;
  try {
    db.create_function(name, (...args: any[]) => {
      const vars = new Map<string, string>();
      fnDef.params.forEach((p, idx) => {
        const val = idx < args.length ? args[idx] : undefined;
        if (val !== undefined) vars.set(p.name, toSqlLiteral(val));
        else if (p.defaultValue !== undefined) vars.set(p.name, p.defaultValue);
        else vars.set(p.name, 'NULL');
      });
      const execOut = executeProceduralBlock(db, fnDef.body, 'QL_SinhVien', vars);
      return execOut.returnValue ?? null;
    });
  } catch {
    // Non-fatal if sql.js cannot bind variadic function
  }

  return {
    handled: true,
    message: `Scalar function 'dbo.${name}' đã được biên dịch vào phiên thực hành.`,
  };
}

export function rewriteRegisteredFunctionCalls(
  db: Database,
  sql: string
): string {
  const catalog = getProceduralCatalog(db);
  if (catalog.functions.size === 0) {
    return sql.replace(/\bdbo\./gi, '');
  }

  let result = sql;

  // Rewrite Inline Table-Valued Functions: FROM [dbo.]fnName(args) [AS alias]
  for (const fn of Array.from(catalog.functions.values())) {
    if (fn.kind !== 'table') continue;
    const regex = new RegExp(
      `\\b(?:dbo\\.)?${fn.name}\\s*\\(`,
      'gi'
    );
    let match: RegExpExecArray | null;
    while ((match = regex.exec(result)) !== null) {
      const openIdx = match.index + match[0].length - 1;
      const paren = extractParenExpr(result, openIdx);
      if (!paren) break;

      const argValues = paren.inner.trim() ? splitTopLevelCommas(paren.inner) : [];
      const vars = new Map<string, string>();
      fn.params.forEach((p, idx) => {
        if (idx < argValues.length) vars.set(p.name, argValues[idx]);
        else if (p.defaultValue !== undefined) vars.set(p.name, p.defaultValue);
        else vars.set(p.name, 'NULL');
      });

      const expanded = `(${substituteVars(fn.body, vars)})`;
      result =
        result.slice(0, match.index) +
        expanded +
        result.slice(paren.closeIdx + 1);
      regex.lastIndex = match.index + expanded.length;
    }
  }

  // Strip dbo. prefix for scalar functions and tables
  result = result.replace(/\bdbo\./gi, '');
  return result;
}

export interface ProceduralRunOutput {
  results: QueryResult[];
  messages: ConsoleMessage[];
  totalRowsAffected: number;
  hasMutatedSchemaOrData: boolean;
  hasError: boolean;
  returnValue?: any;
}

function evalScalarExpr(db: Database, expr: string, dbId: DatabaseId, vars: Map<string, string>): any {
  const sub = substituteVars(expr, vars).trim();
  const rewritten = rewriteRegisteredFunctionCalls(db, `SELECT ${sub}`);
  const pre = preprocessTSqlStatement(rewritten, dbId);
  const res = db.exec(pre.statements[0]);
  return res[0]?.values?.[0]?.[0] ?? null;
}

function evalBooleanCondition(
  db: Database,
  cond: string,
  dbId: DatabaseId,
  vars: Map<string, string>
): boolean {
  const trimmed = cond.trim();
  const notExistsMatch = trimmed.match(/^NOT\s+EXISTS\s*\(([\s\S]+)\)$/i);
  if (notExistsMatch) {
    const inner = rewriteRegisteredFunctionCalls(db, substituteVars(notExistsMatch[1], vars));
    const pre = preprocessTSqlStatement(inner, dbId);
    const res = db.exec(pre.statements[0]);
    return !res[0] || res[0].values.length === 0;
  }

  const existsMatch = trimmed.match(/^EXISTS\s*\(([\s\S]+)\)$/i);
  if (existsMatch) {
    const inner = rewriteRegisteredFunctionCalls(db, substituteVars(existsMatch[1], vars));
    const pre = preprocessTSqlStatement(inner, dbId);
    const res = db.exec(pre.statements[0]);
    return Boolean(res[0] && res[0].values.length > 0);
  }

  const val = evalScalarExpr(db, `CASE WHEN ${trimmed} THEN 1 ELSE 0 END`, dbId, vars);
  return Number(val) === 1;
}

export function executeProceduralBlock(
  db: Database,
  rawBlock: string,
  dbId: DatabaseId,
  vars: Map<string, string>
): ProceduralRunOutput {
  const results: QueryResult[] = [];
  const messages: ConsoleMessage[] = [];
  let totalRowsAffected = 0;
  let hasMutatedSchemaOrData = false;
  let hasError = false;
  let returnValue: any = undefined;

  let cursor = 0;
  const src = rawBlock.trim();

  while (cursor < src.length) {
    while (cursor < src.length && /[\s;]/.test(src[cursor])) cursor++;
    if (cursor >= src.length) break;

    const rest = src.slice(cursor);

    // Handle IF <cond> BEGIN ... END [ELSE BEGIN ... END]
    if (/^IF\b/i.test(rest)) {
      const afterIf = rest.slice(2).trimStart();
      const beginMatch = afterIf.match(/\bBEGIN\b/i);
      if (beginMatch && beginMatch.index !== undefined) {
        const condStr = afterIf.slice(0, beginMatch.index).trim();
        const absBegin = cursor + (rest.length - afterIf.length) + beginMatch.index;
        const endIdx = findMatchingEnd(src, absBegin);
        if (endIdx !== -1) {
          const thenBlock = src.slice(absBegin + 5, endIdx).trim();
          let nextCursor = endIdx + 3;
          while (nextCursor < src.length && /[\s;]/.test(src[nextCursor])) nextCursor++;

          let elseBlock = '';
          if (/^ELSE\b/i.test(src.slice(nextCursor))) {
            const afterElse = src.slice(nextCursor + 4).trimStart();
            const elseOffset = src.length - afterElse.length;
            if (/^BEGIN\b/i.test(afterElse)) {
              const elseEnd = findMatchingEnd(src, elseOffset);
              if (elseEnd !== -1) {
                elseBlock = src.slice(elseOffset + 5, elseEnd).trim();
                nextCursor = elseEnd + 3;
              }
            }
          }

          let condTrue = false;
          try {
            condTrue = evalBooleanCondition(db, condStr, dbId, vars);
          } catch (err: any) {
            hasError = true;
            messages.push({
              type: 'error',
              text: formatSqlServerError(err?.message || String(err)),
            });
            break;
          }

          const branchToRun = condTrue ? thenBlock : elseBlock;
          if (branchToRun) {
            const subOut = executeProceduralBlock(db, branchToRun, dbId, vars);
            results.push(...subOut.results);
            messages.push(...subOut.messages);
            totalRowsAffected += subOut.totalRowsAffected;
            hasMutatedSchemaOrData = hasMutatedSchemaOrData || subOut.hasMutatedSchemaOrData;
            if (subOut.hasError) {
              hasError = true;
              break;
            }
            if (subOut.returnValue !== undefined) {
              returnValue = subOut.returnValue;
              break;
            }
          }

          cursor = nextCursor;
          continue;
        }
      }
    }

    // Read single statement up to semicolon (or end)
    const chunks = splitSqlStatements(rest, 1);
    const firstChunk = chunks[0];
    if (!firstChunk) break;
    const stmtText = firstChunk.sql.trim();
    const semiIdx = rest.indexOf(stmtText) + stmtText.length;
    cursor += semiIdx + (rest[semiIdx] === ';' ? 1 : 0);

    if (/^SET\s+NOCOUNT\b/i.test(stmtText)) continue;

    // RAISERROR / THROW
    const raiseMatch = stmtText.match(/^RAISERROR\s*\(\s*N?'([^']+)'/i);
    if (raiseMatch) {
      hasError = true;
      messages.push({
        type: 'error',
        text: `Msg 50000, Level 16, State 1: ${raiseMatch[1]}`,
      });
      break;
    }
    if (/^ROLLBACK\b/i.test(stmtText)) {
      continue;
    }

    // RETURN [expr]
    const retMatch = stmtText.match(/^RETURN(?:\s+([\s\S]+))?$/i);
    if (retMatch) {
      if (retMatch[1] && retMatch[1].trim()) {
        try {
          returnValue = evalScalarExpr(db, retMatch[1].trim(), dbId, vars);
        } catch {
          returnValue = null;
        }
      }
      break;
    }

    // DECLARE @var TYPE [= expr]
    if (/^DECLARE\b/i.test(stmtText)) {
      const body = stmtText.replace(/^DECLARE\s+/i, '').trim();
      for (const p of splitTopLevelCommas(body)) {
        const m = p.match(/^(@[A-Za-z0-9_]+)\s+[^\s=(]+(?:\s*\([^)]+\))?(?:\s*=\s*([\s\S]+))?$/i);
        if (m) {
          const vn = m[1].toLowerCase();
          if (m[2]) {
            try {
              vars.set(vn, toSqlLiteral(evalScalarExpr(db, m[2], dbId, vars)));
            } catch {
              vars.set(vn, 'NULL');
            }
          } else {
            vars.set(vn, 'NULL');
          }
        }
      }
      continue;
    }

    // SET @var = expr
    const setMatch = stmtText.match(/^SET\s+(@[A-Za-z0-9_]+)\s*=\s*([\s\S]+)$/i);
    if (setMatch) {
      const vn = setMatch[1].toLowerCase();
      try {
        vars.set(vn, toSqlLiteral(evalScalarExpr(db, setMatch[2], dbId, vars)));
      } catch {
        vars.set(vn, 'NULL');
      }
      continue;
    }

    // SELECT @var = expr [FROM ...]
    const selAssignMatch = stmtText.match(/^SELECT\s+(@[A-Za-z0-9_]+)\s*=\s*([\s\S]+)$/i);
    if (selAssignMatch) {
      const vn = selAssignMatch[1].toLowerCase();
      try {
        vars.set(vn, toSqlLiteral(evalScalarExpr(db, selAssignMatch[2], dbId, vars)));
      } catch {
        vars.set(vn, 'NULL');
      }
      continue;
    }

    // Standard SQL statement inside procedure
    const withVars = rewriteRegisteredFunctionCalls(db, substituteVars(stmtText, vars));
    const pre = preprocessTSqlStatement(withVars, dbId);
    for (const sqlStmt of pre.statements) {
      if (!sqlStmt.trim()) continue;
      try {
        const isPrint = pre.kind === 'print';
        const isQuery = /^\s*(SELECT|WITH|PRAGMA|EXPLAIN)\b/i.test(sqlStmt);
        if (isPrint) {
          const execRes = db.exec(sqlStmt);
          const val = execRes[0]?.values?.[0]?.[0];
          messages.push({ type: 'info', text: String(val ?? 'NULL') });
        } else if (isQuery) {
          const execRes = db.exec(sqlStmt);
          if (execRes.length > 0) {
            const first = execRes[0];
            results.push({
              columns: first.columns,
              values: first.values,
              title: 'Kết quả thủ tục',
            });
            messages.push({
              type: 'info',
              text: `(${first.values.length} rows affected)`,
            });
          } else {
            const stmt = db.prepare(sqlStmt);
            const cols = stmt.getColumnNames();
            stmt.free();
            if (cols.length > 0) {
              results.push({ columns: cols, values: [], title: 'Kết quả thủ tục' });
            }
            messages.push({ type: 'info', text: '(0 rows affected)' });
          }
        } else {
          db.run(sqlStmt);
          const modified = db.getRowsModified();
          totalRowsAffected += modified;
          hasMutatedSchemaOrData = true;
          messages.push({ type: 'info', text: `(${modified} rows affected)` });
        }
      } catch (err: any) {
        hasError = true;
        messages.push({
          type: 'error',
          text: formatSqlServerError(err?.message || String(err)),
        });
        break;
      }
    }

    if (hasError) break;
  }

  return {
    results,
    messages,
    totalRowsAffected,
    hasMutatedSchemaOrData,
    hasError,
    returnValue,
  };
}

export function tryExecuteProcedureCall(
  db: Database,
  rawSql: string,
  dbId: DatabaseId,
  callerVars?: Map<string, string>
): { handled: boolean; output?: ProceduralRunOutput } {
  const trimmed = rawSql.trim().replace(/;+$/, '').trim();
  const execMatch = trimmed.match(
    /^EXEC(?:UTE)?\s+(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)(?:\s+([\s\S]+))?$/i
  );
  if (!execMatch) return { handled: false };

  const procName = normalizeObjectName(execMatch[1]);
  const proc = getProceduralCatalog(db).procedures.get(procName);
  if (!proc) {
    return {
      handled: true,
      output: {
        results: [],
        messages: [
          {
            type: 'error',
            text: `Msg 2812, Level 16, State 62: Could not find stored procedure '${procName}'.`,
          },
        ],
        totalRowsAffected: 0,
        hasMutatedSchemaOrData: false,
        hasError: true,
      },
    };
  }

  const vars = new Map<string, string>();
  const outputBindings: { paramName: string; callerVar: string }[] = [];
  const argRaw = (execMatch[2] || '').trim();
  const argList = argRaw ? splitTopLevelCommas(argRaw) : [];

  // Bind defaults first
  proc.params.forEach((p) => {
    if (p.defaultValue !== undefined) vars.set(p.name, p.defaultValue);
    else vars.set(p.name, 'NULL');
  });

  // Bind positional or named arguments (and track OUTPUT bindings)
  argList.forEach((arg, idx) => {
    const isOut = /\b(OUTPUT|OUT)\b/i.test(arg);
    const named = arg.match(/^(@[A-Za-z0-9_]+)\s*=\s*([\s\S]+)$/);
    if (named) {
      const paramName = named[1].toLowerCase();
      const valClean = named[2].replace(/\b(OUTPUT|OUT)\b/gi, '').trim();
      if (isOut && /^@[A-Za-z0-9_]+$/i.test(valClean)) {
        outputBindings.push({ paramName, callerVar: valClean.toLowerCase() });
      }
      const resolved =
        callerVars && /^@[A-Za-z0-9_]+$/i.test(valClean) && callerVars.has(valClean.toLowerCase())
          ? (callerVars.get(valClean.toLowerCase()) as string)
          : valClean;
      vars.set(paramName, resolved);
    } else if (idx < proc.params.length) {
      const paramName = proc.params[idx].name;
      const valClean = arg.replace(/\b(OUTPUT|OUT)\b/gi, '').trim();
      if (isOut && /^@[A-Za-z0-9_]+$/i.test(valClean)) {
        outputBindings.push({ paramName, callerVar: valClean.toLowerCase() });
      }
      const resolved =
        callerVars && /^@[A-Za-z0-9_]+$/i.test(valClean) && callerVars.has(valClean.toLowerCase())
          ? (callerVars.get(valClean.toLowerCase()) as string)
          : valClean;
      vars.set(paramName, resolved);
    }
  });

  const out = executeProceduralBlock(db, proc.body, dbId, vars);

  // Write OUTPUT parameter values back into caller batch variables
  if (callerVars && !out.hasError) {
    for (const binding of outputBindings) {
      if (vars.has(binding.paramName)) {
        callerVars.set(binding.callerVar, vars.get(binding.paramName) as string);
      }
    }
  }

  return { handled: true, output: out };
}

/**
 * Transpile T-SQL CREATE TRIGGER (using inserted / deleted virtual tables) into valid SQLite CREATE TRIGGER.
 */
export function tryTranspileTSqlTrigger(db: Database, rawSql: string): {
  handled: boolean;
  sqlStatements?: string[];
  error?: string;
} {
  const trimmed = rawSql.trim();
  const trigMatch = trimmed.match(
    /^CREATE\s+(?:OR\s+ALTER\s+)?TRIGGER\s+(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s+ON\s+(?:dbo\.)?(\[?[A-Za-z0-9_]+\]?)\s+(AFTER|FOR|INSTEAD\s+OF)\s+(INSERT|UPDATE|DELETE)\s+AS\s+([\s\S]+)$/i
  );
  if (!trigMatch) return { handled: false };

  const trigName = normalizeObjectName(trigMatch[1]);
  const tableName = trigMatch[2].replace(/^\[|\]$/g, '').trim();
  const timingRaw = trigMatch[3].toUpperCase();
  const timing = timingRaw.startsWith('INSTEAD') ? 'INSTEAD OF' : 'AFTER';
  const event = trigMatch[4].toUpperCase();
  const body = stripOuterBeginEnd(trigMatch[5])
    .replace(/\bSET\s+NOCOUNT\s+(ON|OFF)\s*;?/gi, '')
    .replace(/\bN'([^']*)'/g, "'$1'")
    .trim();

  // Inspect live columns of target table to synthesize virtual inserted/deleted rows
  let cols: string[] = [];
  try {
    const colInfo = db.exec(`PRAGMA table_info("${tableName}");`);
    if (colInfo[0]) {
      cols = colInfo[0].values.map((r) => String(r[1]));
    }
  } catch {
    cols = [];
  }

  const buildVirtualSelect = (prefix: 'NEW' | 'OLD') =>
    cols.length > 0
      ? `(SELECT ${cols.map((c) => `${prefix}.${c} AS ${c}`).join(', ')})`
      : `(SELECT 1)`;

  let sqliteBody = body;

  // Handle IF EXISTS (...) BEGIN RAISERROR('...', ...) ROLLBACK ... END
  const guardMatch = sqliteBody.match(
    /^IF\s+(NOT\s+)?EXISTS\s*\(([\s\S]+?)\)\s*BEGIN\s*([\s\S]+?)\s*END\s*;?$/i
  );
  if (guardMatch) {
    const isNot = Boolean(guardMatch[1]);
    let existsQuery = guardMatch[2].trim();
    const innerAction = guardMatch[3].trim();
    const raiseM = innerAction.match(/RAISERROR\s*\(\s*N?'([^']+)'/i);
    const errMsg = raiseM ? raiseM[1] : 'Vi phạm ràng buộc nghiệp vụ trong Trigger.';

    if (cols.length > 0) {
      existsQuery = existsQuery
        .replace(/\binserted\b/gi, buildVirtualSelect('NEW'))
        .replace(/\bdeleted\b/gi, buildVirtualSelect('OLD'));
    }

    const sqliteStmt = `SELECT RAISE(ABORT, '${errMsg.replace(/'/g, "''")}') WHERE ${
      isNot ? 'NOT ' : ''
    }EXISTS (${existsQuery});`;

    return {
      handled: true,
      sqlStatements: [
        `DROP TRIGGER IF EXISTS "${trigName}";`,
        `CREATE TRIGGER "${trigName}" ${timing} ${event} ON "${tableName}" BEGIN ${sqliteStmt} END;`,
      ],
    };
  }

  // Handle T-SQL UPDATE Target SET Target.Col = ... FROM Target JOIN inserted ins ON Target.PK = ins.PK
  const updateJoinMatch = sqliteBody.match(
    /^UPDATE\s+(\[?[A-Za-z0-9_]+\]?)\s+SET\s+([\s\S]+?)\s+FROM\s+\1(?:\s+(?:AS\s+)?([A-Za-z0-9_]+))?\s+(?:INNER\s+)?JOIN\s+(inserted|deleted)(?:\s+(?:AS\s+)?([A-Za-z0-9_]+))?\s+ON\s+([\s\S]+?)\s*;?$/i
  );
  if (updateJoinMatch) {
    const targetTbl = updateJoinMatch[1].replace(/^\[|\]$/g, '');
    let setClause = updateJoinMatch[2].trim();
    const tblAlias = updateJoinMatch[3] || targetTbl;
    const virtKind = updateJoinMatch[4].toLowerCase() === 'deleted' ? 'OLD' : 'NEW';
    const virtAlias = updateJoinMatch[5] || updateJoinMatch[4];
    let onClause = updateJoinMatch[6].trim();

    // Strip target table/alias prefix in SET LHS & RHS
    setClause = setClause
      .replace(new RegExp(`\\b${targetTbl}\\.`, 'gi'), '')
      .replace(new RegExp(`\\b${tblAlias}\\.`, 'gi'), '')
      .replace(new RegExp(`\\b${virtAlias}\\.`, 'gi'), `${virtKind}.`)
      .replace(new RegExp(`\\b${updateJoinMatch[4]}\\.`, 'gi'), `${virtKind}.`);

    onClause = onClause
      .replace(new RegExp(`\\b${targetTbl}\\.`, 'gi'), `${targetTbl}.`)
      .replace(new RegExp(`\\b${tblAlias}\\.`, 'gi'), `${targetTbl}.`)
      .replace(new RegExp(`\\b${virtAlias}\\.`, 'gi'), `${virtKind}.`)
      .replace(new RegExp(`\\b${updateJoinMatch[4]}\\.`, 'gi'), `${virtKind}.`);

    const sqliteUpdate = `UPDATE "${targetTbl}" SET ${setClause} WHERE ${onClause};`;
    return {
      handled: true,
      sqlStatements: [
        `DROP TRIGGER IF EXISTS "${trigName}";`,
        `CREATE TRIGGER "${trigName}" ${timing} ${event} ON "${tableName}" BEGIN ${sqliteUpdate} END;`,
      ],
    };
  }

  // Generic replacement of inserted/deleted if user wrote SQLite-compatible body or subquery
  if (cols.length > 0) {
    sqliteBody = sqliteBody
      .replace(/\binserted\b/gi, buildVirtualSelect('NEW'))
      .replace(/\bdeleted\b/gi, buildVirtualSelect('OLD'));
  }

  return {
    handled: true,
    sqlStatements: [
      `DROP TRIGGER IF EXISTS "${trigName}";`,
      `CREATE TRIGGER "${trigName}" ${timing} ${event} ON "${tableName}" BEGIN ${sqliteBody.replace(/;+$/, '')}; END;`,
    ],
  };
}
