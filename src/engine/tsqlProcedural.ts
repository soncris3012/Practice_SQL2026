import { Database } from 'sql.js';
import { ConsoleMessage, DatabaseId, QueryResult } from '@/types';
import {
  Token,
  formatSqlServerError,
  preprocessTSqlStatement,
  tokenizeTSql,
} from './tsqlAdapter';
import { tryHandleAlterTable, trySpRename } from './tsqlAlterTable';

/* ==========================================================================
 * T-SQL Procedural Sandbox
 * Parser + interpreter chạy trên SQLite WASM, hỗ trợ:
 *  - CREATE/ALTER/DROP PROCEDURE, FUNCTION (scalar, inline TVF, multi-statement TVF), TRIGGER
 *  - IF/ELSE, WHILE (BREAK/CONTINUE), BEGIN...END, TRY...CATCH, RAISERROR, THROW
 *  - DECLARE biến, biến bảng @T TABLE(...), CURSOR (OPEN/FETCH/CLOSE/DEALLOCATE, WHERE CURRENT OF)
 *  - EXEC (tham số OUTPUT, return code, EXEC(@sql), sp_executesql)
 *  - Trigger với bảng ảo inserted/deleted, nhiều sự kiện, INSTEAD OF, UPDATE(col)
 *  - BEGIN TRAN / COMMIT / ROLLBACK (savepoint)
 * ========================================================================== */

/* ------------------------------- Types ---------------------------------- */

export interface ProceduralParam {
  name: string;
  defaultValue?: string;
  isOutput?: boolean;
}

interface ProcDef {
  name: string;
  params: ProceduralParam[];
  body: string;
}

interface FuncDef {
  name: string;
  kind: 'scalar' | 'inline' | 'multi';
  params: ProceduralParam[];
  body: string;
  returnVar?: string;
  returnCols?: string;
}

interface TrigDef {
  name: string;
  table: string;
  timing: 'AFTER' | 'INSTEAD OF';
  events: string[];
  body: string;
  columns: string[];
}

interface Catalog {
  dbId: DatabaseId;
  procedures: Map<string, ProcDef>;
  functions: Map<string, FuncDef>;
  triggers: Map<string, TrigDef>;
  tempTables: Set<string>;
  sideMessages: ConsoleMessage[];
  tranStack: string[];
  counter: number;
  insteadActive: Set<string>;
  triggerDepth: number;
}

export interface ProceduralRunOutput {
  results: QueryResult[];
  messages: ConsoleMessage[];
  totalRowsAffected: number;
  hasMutatedSchemaOrData: boolean;
  hasError: boolean;
  returnValue?: unknown;
  switchedDatabase?: DatabaseId;
}

const catalogs = new WeakMap<Database, Catalog>();

export function getProceduralCatalog(db: Database, dbId?: DatabaseId): Catalog {
  let cat = catalogs.get(db);
  if (!cat) {
    cat = {
      dbId: dbId || 'QL_SinhVien',
      procedures: new Map(),
      functions: new Map(),
      triggers: new Map(),
      tempTables: new Set(),
      sideMessages: [],
      tranStack: [],
      counter: 0,
      insteadActive: new Set(),
      triggerDepth: 0,
    };
    catalogs.set(db, cat);
  }
  if (dbId) cat.dbId = dbId;
  return cat;
}

/* ------------------------------- Errors --------------------------------- */

class ParseError extends Error {}

class TsqlError extends Error {
  number: number;
  severity: number;
  state: number;
  display: string;
  line: number;
  constructor(
    message: string,
    number = 50000,
    severity = 16,
    state = 1,
    display?: string,
    line = 1
  ) {
    super(message);
    this.number = number;
    this.severity = severity;
    this.state = state;
    this.line = line;
    this.display =
      display || `Msg ${number}, Level ${severity}, State ${state}, Line ${line}\n${message}`;
  }
}

function sqlErr(e: unknown, line: number): TsqlError {
  if (e instanceof TsqlError) return e;
  let raw = e instanceof Error ? e.message : String(e);
  raw = raw.replace(/^(Error|SQLite Error):\s*/i, '');
  const formatted = formatSqlServerError(raw, line);
  const m = formatted.match(/^Msg (\d+), Level (\d+), State (\d+), Line \d+\n([\s\S]*)$/);
  if (m) {
    return new TsqlError(m[4], Number(m[1]), Number(m[2]), Number(m[3]), formatted, line);
  }
  return new TsqlError(raw, 50000, 16, 1, formatted, line);
}

/* ------------------------------ Lexing ---------------------------------- */

interface Tk {
  type: Token['type'];
  text: string;
  upper: string;
  line: number;
}

function lex(sql: string): Tk[] {
  const out: Tk[] = [];
  for (const t of tokenizeTSql(sql)) {
    if (t.type === 'ws' || t.type === 'comment') continue;
    const text = t.type === 'nstring' ? `N${t.value}` : t.value;
    out.push({ type: t.type, text, upper: text.toUpperCase(), line: t.line });
  }
  return out;
}

function rawTk(text: string, line = 0): Tk {
  return { type: 'number', text, upper: '', line };
}

function joinToks(toks: Tk[]): string {
  let s = '';
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (i > 0) {
      const p = toks[i - 1];
      const noSpace =
        t.text === ')' ||
        t.text === ',' ||
        t.text === '.' ||
        t.text === ';' ||
        p.text === '(' ||
        p.text === '.' ||
        (t.text === '(' && p.type === 'word');
      if (!noSpace) s += ' ';
    }
    s += t.text;
  }
  return s;
}

function isId(t?: Tk): boolean {
  return !!t && (t.type === 'word' || t.type === 'bracket' || t.type === 'dquote');
}

function idText(t: Tk): string {
  if (t.type === 'bracket') return t.text.slice(1, -1);
  if (t.type === 'dquote') return t.text.slice(1, -1);
  return t.text;
}

function readQualified(toks: Tk[], k: number): { name: string; next: number } | null {
  if (!isId(toks[k])) return null;
  let name = idText(toks[k]);
  k++;
  while (toks[k]?.text === '.' && isId(toks[k + 1])) {
    name = idText(toks[k + 1]);
    k += 2;
  }
  return { name, next: k };
}

function matchingParen(toks: Tk[], openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < toks.length; i++) {
    if (toks[i].text === '(') depth++;
    else if (toks[i].text === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findTop(toks: Tk[], word: string, from = 0): number {
  let depth = 0;
  for (let i = from; i < toks.length; i++) {
    const t = toks[i];
    if (t.text === '(') depth++;
    else if (t.text === ')') depth--;
    else if (depth === 0 && t.type === 'word' && t.upper === word) return i;
  }
  return -1;
}

function splitTop(toks: Tk[], sep = ','): Tk[][] {
  const groups: Tk[][] = [];
  let cur: Tk[] = [];
  let depth = 0;
  for (const t of toks) {
    if (t.text === '(') depth++;
    else if (t.text === ')') depth--;
    if (depth === 0 && t.text === sep) {
      groups.push(cur);
      cur = [];
      continue;
    }
    cur.push(t);
  }
  if (cur.length > 0) groups.push(cur);
  return groups;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function quoteId(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

export function toSqlLiteral(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number' || typeof val === 'bigint') return String(val);
  if (typeof val === 'boolean') return val ? '1' : '0';
  if (val instanceof Uint8Array) {
    return `X'${Array.from(val)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')}'`;
  }
  return `'${String(val).replace(/'/g, "''")}'`;
}

/* ------------------------------ Parsing --------------------------------- */

type Stmt =
  | { k: 'simple'; toks: Tk[] }
  | { k: 'block'; body: Stmt[] }
  | { k: 'if'; cond: Tk[]; then: Stmt; else?: Stmt }
  | { k: 'while'; cond: Tk[]; body: Stmt }
  | { k: 'try'; body: Stmt[]; catchBody: Stmt[] }
  | { k: 'break' }
  | { k: 'continue' }
  | { k: 'create'; toks: Tk[] };

const START_KW = new Set([
  'BEGIN',
  'SELECT',
  'INSERT',
  'UPDATE',
  'DELETE',
  'SET',
  'PRINT',
  'RAISERROR',
  'THROW',
  'RETURN',
  'EXEC',
  'EXECUTE',
  'DECLARE',
  'IF',
  'WHILE',
  'ROLLBACK',
  'COMMIT',
  'FETCH',
  'OPEN',
  'CLOSE',
  'DEALLOCATE',
  'BREAK',
  'CONTINUE',
  'TRUNCATE',
  'CREATE',
  'DROP',
  'ALTER',
  'MERGE',
  'USE',
  'WAITFOR',
  'SAVE',
  'GOTO',
]);

function parseProgram(toks: Tk[]): Stmt[] {
  let i = 0;
  const isW = (t: Tk | undefined, w: string) => !!t && t.type === 'word' && t.upper === w;

  function parseUntilEnd(): Stmt[] {
    const body: Stmt[] = [];
    while (i < toks.length && !isW(toks[i], 'END')) {
      const s = parseStatement();
      if (!s) break;
      body.push(s);
    }
    if (!isW(toks[i], 'END')) {
      throw new ParseError("Incorrect syntax: thiếu 'END' để đóng khối BEGIN.");
    }
    return body;
  }

  function isCondEnd(idx: number): boolean {
    const t = toks[idx];
    if (t.type !== 'word' || !START_KW.has(t.upper)) return false;
    if (t.upper === 'UPDATE' && toks[idx + 1]?.text === '(') return false;
    return true;
  }

  function collectCondition(): Tk[] {
    const start = i;
    let depth = 0;
    let cs = 0;
    while (i < toks.length) {
      const t = toks[i];
      if (t.text === '(') depth++;
      else if (t.text === ')') depth--;
      else if (depth === 0) {
        if (t.type === 'word' && t.upper === 'CASE') cs++;
        else if (t.type === 'word' && t.upper === 'END' && cs > 0) cs--;
        else if (cs === 0 && i > start && isCondEnd(i)) break;
      }
      i++;
    }
    return toks.slice(start, i);
  }

  function startsNewStmt(
    idx: number,
    verb: string,
    mainVerb: string,
    flags: { values: boolean; sel: boolean; set: boolean; main: boolean }
  ): boolean {
    const t = toks[idx];
    const u = t.upper;
    const prev = toks[idx - 1];
    const next = toks[idx + 1];
    const pu = prev ? prev.upper : '';
    switch (u) {
      case 'SELECT':
        if (['UNION', 'ALL', 'INTERSECT', 'EXCEPT', 'AS', 'FOR', 'ANY', 'SOME'].includes(pu)) return false;
        if (verb === 'INSERT') return flags.values || flags.sel;
        if (['WITH', 'CREATE', 'DECLARE', 'MERGE'].includes(verb)) return false;
        return true;
      case 'INSERT':
      case 'DELETE':
        if (verb === 'WITH' && !flags.main) return false;
        if (['THEN', 'FOR', 'INSTEAD', 'AFTER', 'OF', 'ON'].includes(pu)) return false;
        return true;
      case 'UPDATE':
        if (next?.text === '(') return false;
        if (verb === 'WITH' && !flags.main) return false;
        if (['THEN', 'FOR', 'ON'].includes(pu)) return false;
        return true;
      case 'SET':
        return !(mainVerb === 'UPDATE' && !flags.set);
      case 'FETCH':
        if (pu === 'ROWS' || pu === 'ROW') return false;
        return !!next && ['NEXT', 'PRIOR', 'FIRST', 'LAST', 'ABSOLUTE', 'RELATIVE', 'FROM', 'GLOBAL'].includes(next.upper);
      case 'EXEC':
      case 'EXECUTE':
        return !(verb === 'INSERT' && !flags.values && !flags.sel);
      case 'IF':
        return !['TABLE', 'VIEW', 'INDEX', 'PROC', 'PROCEDURE', 'FUNCTION', 'TRIGGER', 'COLUMN', 'DATABASE', 'SCHEMA'].includes(pu);
      case 'DROP':
        return verb !== 'ALTER';
      case 'SAVE':
        return !!next && (next.upper === 'TRAN' || next.upper === 'TRANSACTION');
      case 'OPEN':
        return true;
      default:
        return true;
    }
  }

  function parseSimple(): Stmt {
    const start = i;
    const verb = toks[i].upper;
    let mainVerb = verb;
    const flags = { values: false, sel: false, set: false, main: false };
    let depth = 0;
    let cs = 0;
    i++;
    while (i < toks.length) {
      const t = toks[i];
      if (t.text === '(') depth++;
      else if (t.text === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        if (t.text === ';') break;
        if (t.type === 'word') {
          const u = t.upper;
          if (u === 'CASE') cs++;
          else if (u === 'END') {
            if (cs > 0) cs--;
            else break;
          } else if (cs === 0) {
            if (u === 'ELSE') break;
            if (u === 'VALUES') flags.values = true;
            if (START_KW.has(u) && startsNewStmt(i, verb, mainVerb, flags)) break;
            if (verb === 'WITH' && !flags.main && ['SELECT', 'INSERT', 'UPDATE', 'DELETE'].includes(u)) {
              flags.main = true;
              mainVerb = u;
            }
            if (u === 'SET') flags.set = true;
            if (u === 'SELECT') flags.sel = true;
          }
        }
      }
      i++;
    }
    const stmtToks = toks.slice(start, i);
    if (toks[i]?.text === ';') i++;
    return { k: 'simple', toks: stmtToks };
  }

  function parseCreateObject(): Stmt | null {
    const start = i;
    let k = i;
    if (toks[k].upper === 'CREATE') {
      k++;
      if (toks[k]?.upper === 'OR' && toks[k + 1]?.upper === 'ALTER') k += 2;
    } else {
      k++;
    }
    const kw = toks[k]?.upper;
    const kind =
      kw === 'PROC' || kw === 'PROCEDURE' ? 'proc' : kw === 'FUNCTION' ? 'function' : kw === 'TRIGGER' ? 'trigger' : null;
    if (!kind) return null;
    i = k + 1;
    let depth = 0;
    while (i < toks.length) {
      const t = toks[i];
      if (t.text === '(') depth++;
      else if (t.text === ')') depth--;
      else if (depth === 0 && isW(t, 'AS')) break;
      i++;
    }
    if (i >= toks.length) {
      throw new ParseError(`Incorrect syntax: thiếu từ khóa AS trong CREATE ${kw}.`);
    }
    i++;
    if (isW(toks[i], 'BEGIN') && !['TRAN', 'TRANSACTION'].includes(toks[i + 1]?.upper || '')) {
      parseStatement();
    } else if (kind === 'function' && isW(toks[i], 'RETURN')) {
      i++;
      if (toks[i]?.text === '(') {
        const close = matchingParen(toks, i);
        if (close < 0) throw new ParseError('Incorrect syntax: thiếu dấu ngoặc đóng trong RETURN (...).');
        i = close + 1;
      } else {
        parseSimple();
      }
    } else {
      parseStatement();
    }
    const end = i;
    if (toks[i]?.text === ';') i++;
    return { k: 'create', toks: toks.slice(start, end) };
  }

  function parseStatement(): Stmt | null {
    while (toks[i]?.text === ';') i++;
    const t = toks[i];
    if (!t) return null;
    if (t.type === 'word') {
      switch (t.upper) {
        case 'BEGIN': {
          const n = toks[i + 1];
          if (n && n.type === 'word' && n.upper === 'TRY') {
            i += 2;
            const body = parseUntilEnd();
            i++; // END
            if (!isW(toks[i], 'TRY')) throw new ParseError("Incorrect syntax: cần 'END TRY'.");
            i++;
            while (toks[i]?.text === ';') i++;
            if (!(isW(toks[i], 'BEGIN') && isW(toks[i + 1], 'CATCH'))) {
              throw new ParseError("Incorrect syntax: sau 'END TRY' phải có 'BEGIN CATCH'.");
            }
            i += 2;
            const catchBody = parseUntilEnd();
            i++; // END
            if (!isW(toks[i], 'CATCH')) throw new ParseError("Incorrect syntax: cần 'END CATCH'.");
            i++;
            return { k: 'try', body, catchBody };
          }
          if (n && ['TRAN', 'TRANSACTION', 'DISTRIBUTED'].includes(n.upper)) return parseSimple();
          i++;
          const body = parseUntilEnd();
          i++; // END
          return { k: 'block', body };
        }
        case 'IF': {
          i++;
          const cond = collectCondition();
          if (cond.length === 0) throw new ParseError("Incorrect syntax near 'IF': thiếu điều kiện.");
          const thenS = parseStatement();
          if (!thenS) throw new ParseError("Incorrect syntax near 'IF': thiếu câu lệnh sau điều kiện.");
          while (toks[i]?.text === ';') i++;
          let elseS: Stmt | undefined;
          if (isW(toks[i], 'ELSE')) {
            i++;
            const e = parseStatement();
            if (!e) throw new ParseError("Incorrect syntax near 'ELSE'.");
            elseS = e;
          }
          return { k: 'if', cond, then: thenS, else: elseS };
        }
        case 'WHILE': {
          i++;
          const cond = collectCondition();
          if (cond.length === 0) throw new ParseError("Incorrect syntax near 'WHILE': thiếu điều kiện.");
          const body = parseStatement();
          if (!body) throw new ParseError("Incorrect syntax near 'WHILE': thiếu thân vòng lặp.");
          return { k: 'while', cond, body };
        }
        case 'BREAK':
          i++;
          return { k: 'break' };
        case 'CONTINUE':
          i++;
          return { k: 'continue' };
        case 'ELSE':
          throw new ParseError("Incorrect syntax near 'ELSE'.");
        case 'CREATE':
        case 'ALTER': {
          const c = parseCreateObject();
          if (c) return c;
          break;
        }
        default:
          break;
      }
    }
    return parseSimple();
  }

  const program: Stmt[] = [];
  while (i < toks.length) {
    while (toks[i]?.text === ';') i++;
    if (i >= toks.length) break;
    const s = parseStatement();
    if (!s) break;
    program.push(s);
  }
  return program;
}

const parseCache = new Map<string, Stmt[]>();

function parseCached(text: string): Stmt[] {
  let p = parseCache.get(text);
  if (!p) {
    p = parseProgram(lex(text));
    if (parseCache.size > 300) parseCache.clear();
    parseCache.set(text, p);
  }
  return p;
}

function stmtNeedsInterpreter(s: Stmt): boolean {
  if (s.k === 'create') return false;
  if (s.k !== 'simple') return true;
  const t = s.toks;
  const f = t[0].upper;
  if (['OPEN', 'FETCH', 'CLOSE', 'DEALLOCATE', 'RAISERROR', 'THROW', 'WAITFOR', 'BREAK', 'CONTINUE'].includes(f)) {
    return true;
  }
  if (f === 'DECLARE') {
    if (t[2]?.upper === 'CURSOR') return true;
    if (t[2]?.upper === 'TABLE' || (t[2]?.upper === 'AS' && t[3]?.upper === 'TABLE')) return true;
  }
  if (f === 'SET' && t[1]?.type === 'var' && ['+=', '-=', '*=', '/='].includes(t[2]?.text || '')) return true;
  if (f === 'SELECT' && t[1]?.type === 'var' && ['=', '+=', '-=', '*='].includes(t[2]?.text || '')) return true;
  if ((f === 'EXEC' || f === 'EXECUTE') && (t[1]?.type === 'var' || t[1]?.text === '(')) return true;
  return false;
}

/** Batch có chứa cấu trúc điều khiển / con trỏ / biến bảng cần chạy bằng trình thông dịch. */
export function batchNeedsInterpreter(batchSql: string): boolean {
  if (
    !/\b(WHILE|IF|BEGIN|CURSOR|OPEN|FETCH|CLOSE|DEALLOCATE|RAISERROR|THROW|TABLE|DECLARE|WAITFOR|EXEC|EXECUTE|SELECT|SET)\b/i.test(
      batchSql
    )
  ) {
    return false;
  }
  try {
    return parseCached(batchSql).some(stmtNeedsInterpreter);
  } catch {
    return false;
  }
}

/* ----------------------- UPDATE/DELETE ... FROM rewrite ------------------- */

function parseSourceAlias(
  toks: Tk[],
  start: number
): { table: string; alias: string; next: number } | null {
  const q = readQualified(toks, start);
  if (!q) return null;
  let k = q.next;
  let alias = '';
  if (toks[k]?.upper === 'AS' && isId(toks[k + 1])) {
    alias = idText(toks[k + 1]);
    k += 2;
  } else if (
    isId(toks[k]) &&
    !['JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'CROSS', 'ON', 'WHERE', 'WITH'].includes(toks[k].upper)
  ) {
    alias = idText(toks[k]);
    k++;
  }
  return { table: q.name, alias, next: k };
}

function rewriteUpdateFrom(toks: Tk[]): string | null {
  const tq = readQualified(toks, 1);
  if (!tq || toks[tq.next]?.upper !== 'SET') return null;
  const target = tq.name.toLowerCase();
  const setIdx = tq.next;
  const fromIdx = findTop(toks, 'FROM', setIdx);
  if (fromIdx < 0) return null;
  const whereIdx = findTop(toks, 'WHERE', fromIdx);
  const fromEnd = whereIdx >= 0 ? whereIdx : toks.length;
  const fromToks = toks.slice(fromIdx + 1, fromEnd);
  const src = parseSourceAlias(fromToks, 0);
  if (!src) return null;
  const qualifier = (src.alias || src.table).toLowerCase();
  if (target !== qualifier && target !== src.table.toLowerCase()) return null;

  const rest = fromToks.slice(src.next);
  let newFrom: Tk[] | null = null;
  let extraCond: Tk[] | null = null;
  if (rest.length > 0) {
    if (rest[0].text === ',') {
      newFrom = rest.slice(1);
    } else {
      let j = 0;
      if (rest[0].upper === 'INNER') j = 1;
      if (rest[j]?.upper !== 'JOIN') return null;
      const onIdx = findTop(rest, 'ON', j + 1);
      if (onIdx < 0) return null;
      let condEnd = rest.length;
      for (const kw of ['INNER', 'JOIN', 'LEFT', 'RIGHT', 'FULL', 'CROSS']) {
        const idx = findTop(rest, kw, onIdx + 1);
        if (idx >= 0 && idx < condEnd) condEnd = idx;
      }
      extraCond = rest.slice(onIdx + 1, condEnd);
      newFrom = rest.slice(j + 1, onIdx).concat(rest.slice(condEnd));
    }
  }

  // Bỏ tiền tố bảng/bí danh ở vế trái của SET
  const rawSet = toks.slice(setIdx + 1, fromIdx);
  const qualSet = new Set([target, qualifier, src.table.toLowerCase()]);
  const setToks: Tk[] = [];
  let atStart = true;
  let depth = 0;
  for (let k = 0; k < rawSet.length; k++) {
    const t = rawSet[k];
    if (atStart && depth === 0 && isId(t) && rawSet[k + 1]?.text === '.' && isId(rawSet[k + 2]) && qualSet.has(idText(t).toLowerCase())) {
      k += 1;
      atStart = false;
      continue;
    }
    if (t.text === '(') depth++;
    else if (t.text === ')') depth--;
    atStart = depth === 0 && t.text === ',';
    setToks.push(t);
  }

  const out: Tk[] = [rawTk('UPDATE'), rawTk(src.table)];
  if (src.alias && src.alias.toLowerCase() !== src.table.toLowerCase()) {
    out.push(rawTk('AS'), rawTk(src.alias));
  }
  out.push(rawTk('SET'), ...setToks);
  if (newFrom && newFrom.length > 0) out.push(rawTk('FROM'), ...newFrom);
  const origWhere = whereIdx >= 0 ? toks.slice(whereIdx + 1) : [];
  if (extraCond && origWhere.length > 0) {
    out.push(rawTk('WHERE'), rawTk('('), ...extraCond, rawTk(')'), rawTk('AND'), rawTk('('), ...origWhere, rawTk(')'));
  } else if (extraCond) {
    out.push(rawTk('WHERE'), ...extraCond);
  } else if (origWhere.length > 0) {
    out.push(rawTk('WHERE'), ...origWhere);
  }
  return joinToks(out);
}

function rewriteDeleteFrom(toks: Tk[]): string | null {
  const afterDelete = toks[1]?.upper === 'FROM' ? 2 : 1;
  const secondFrom = findTop(toks, 'FROM', afterDelete);
  if (secondFrom < 0) return null;
  const tq = readQualified(toks, afterDelete);
  if (!tq) return null;
  const target = tq.name.toLowerCase();
  const whereIdx = findTop(toks, 'WHERE', secondFrom);
  const srcToks = toks.slice(secondFrom + 1, whereIdx >= 0 ? whereIdx : toks.length);
  const src = parseSourceAlias(srcToks, 0);
  if (!src) return null;
  const qualifier = (src.alias || src.table).toLowerCase();
  if (target !== qualifier && target !== src.table.toLowerCase()) return null;
  const qualText = src.alias || src.table;
  const out: Tk[] = [
    rawTk('DELETE'),
    rawTk('FROM'),
    rawTk(src.table),
    rawTk('WHERE'),
    rawTk('rowid'),
    rawTk('IN'),
    rawTk('('),
    rawTk('SELECT'),
    rawTk(`${qualText}.rowid`),
    rawTk('FROM'),
    ...srcToks,
  ];
  if (whereIdx >= 0) out.push(rawTk('WHERE'), ...toks.slice(whereIdx + 1));
  out.push(rawTk(')'));
  return joinToks(out);
}

/** Chuyển UPDATE ... FROM ... JOIN và DELETE alias FROM ... JOIN của T-SQL sang cú pháp SQLite. */
export function rewriteTsqlMutations(sql: string): string {
  const trimmed = sql.trim();
  if (!/^(UPDATE|DELETE)\b/i.test(trimmed) || !/\bFROM\b/i.test(trimmed)) return sql;
  try {
    const toks = lex(trimmed.replace(/;+\s*$/, ''));
    if (toks.length === 0) return sql;
    const rewritten = toks[0].upper === 'UPDATE' ? rewriteUpdateFrom(toks) : rewriteDeleteFrom(toks);
    return rewritten ?? sql;
  } catch {
    return sql;
  }
}

/* ------------------------- Execution context ------------------------------ */

interface CursorState {
  name: string;
  selectToks: Tk[];
  open: boolean;
  cols: string[];
  rows: unknown[][];
  pos: number;
  rowidIdx: number;
  table: string;
}

interface ErrInfo {
  message: string;
  number: number;
  severity: number;
  state: number;
  line: number;
  procedure: string | null;
}

interface Out {
  results: QueryResult[];
  messages: ConsoleMessage[];
  totalRowsAffected: number;
  hasMutated: boolean;
  hasError: boolean;
  switchedDatabase?: DatabaseId;
}

interface TriggerInfo {
  name: string;
  table: string;
  event: string;
  changed: Set<string>;
  lastRaised: string | null;
}

interface Ctx {
  db: Database;
  dbId: DatabaseId;
  cat: Catalog;
  vars: Map<string, string>;
  aliases: Map<string, string>;
  cursors: Map<string, CursorState>;
  scopeTemps: string[];
  out: Out;
  returned: boolean;
  returnValue: unknown;
  loop: null | 'break' | 'continue';
  tryDepth: number;
  errInfo: ErrInfo | null;
  trigger?: TriggerInfo;
  nocount: boolean;
  lineBase: number;
  depth: number;
  procName: string | null;
}

const MAX_LOOP_ITERATIONS = 100000;
const MAX_NEST = 30;

function newCtx(db: Database, dbId: DatabaseId, vars: Map<string, string>): Ctx {
  const cat = getProceduralCatalog(db, dbId);
  if (!vars.has('@@fetch_status')) vars.set('@@fetch_status', '0');
  if (!vars.has('@@rowcount')) vars.set('@@rowcount', '0');
  if (!vars.has('@@error')) vars.set('@@error', '0');
  return {
    db,
    dbId,
    cat,
    vars,
    aliases: new Map(),
    cursors: new Map(),
    scopeTemps: [],
    out: {
      results: [],
      messages: [],
      totalRowsAffected: 0,
      hasMutated: false,
      hasError: false,
    },
    returned: false,
    returnValue: undefined,
    loop: null,
    tryDepth: 0,
    errInfo: null,
    nocount: false,
    lineBase: 1,
    depth: 0,
    procName: null,
  };
}

function lineOf(ctx: Ctx, toks: Tk[]): number {
  return ctx.lineBase + (toks[0]?.line ?? 1) - 1;
}

function dropTemps(ctx: Ctx): void {
  for (const id of ctx.scopeTemps) {
    try {
      ctx.db.run(`DROP TABLE IF EXISTS temp.${quoteId(id)}`);
    } catch {
      // ignore
    }
  }
  ctx.scopeTemps = [];
}

/** Dọn bảng tạm của hàm bảng nhiều câu lệnh và trả về thông báo phát sinh từ trigger. */
export function finishStatement(db: Database): ConsoleMessage[] {
  const cat = getProceduralCatalog(db);
  cat.tempTables.forEach((id) => {
    try {
      db.run(`DROP TABLE IF EXISTS temp.${quoteId(id)}`);
    } catch {
      // ignore
    }
  });
  cat.tempTables.clear();
  const msgs = cat.sideMessages.slice();
  cat.sideMessages.length = 0;
  return msgs;
}

/* ----------------------------- Rendering -------------------------------- */

const ERROR_FUNCS = new Set([
  'ERROR_MESSAGE',
  'ERROR_NUMBER',
  'ERROR_SEVERITY',
  'ERROR_STATE',
  'ERROR_LINE',
  'ERROR_PROCEDURE',
]);

function errorFuncLiteral(ctx: Ctx, fn: string): string {
  const e = ctx.errInfo;
  if (!e) return 'NULL';
  switch (fn) {
    case 'ERROR_MESSAGE':
      return toSqlLiteral(e.message);
    case 'ERROR_NUMBER':
      return String(e.number);
    case 'ERROR_SEVERITY':
      return String(e.severity);
    case 'ERROR_STATE':
      return String(e.state);
    case 'ERROR_LINE':
      return String(e.line);
    default:
      return e.procedure ? toSqlLiteral(e.procedure) : 'NULL';
  }
}

function renderToks(ctx: Ctx, toks: Tk[]): string {
  const out: Tk[] = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (t.type === 'var') {
      const key = t.text.toLowerCase();
      if (ctx.vars.has(key)) {
        out.push(rawTk(ctx.vars.get(key) as string, t.line));
        continue;
      }
      if (key === '@@identity') {
        out.push(rawTk('last_insert_rowid()', t.line));
        continue;
      }
      if (key === '@@trancount') {
        out.push(rawTk(String(ctx.cat.tranStack.length), t.line));
        continue;
      }
      if (key === '@@spid') {
        out.push(rawTk('1', t.line));
        continue;
      }
      if (key === '@@servername') {
        out.push(rawTk("'LOCALHOST\\SQLEXPRESS'", t.line));
        continue;
      }
      throw new TsqlError(`Must declare the scalar variable "${t.text}".`, 137, 15, 2, undefined, lineOf(ctx, toks));
    }
    if (t.type === 'word' && toks[i - 1]?.text !== '.') {
      if (ctx.aliases.size > 0 && ctx.aliases.has(t.upper)) {
        out.push(rawTk(ctx.aliases.get(t.upper) as string, t.line));
        continue;
      }
      if (t.upper === 'UPDATE' && ctx.trigger && toks[i + 1]?.text === '(' && toks[i + 3]?.text === ')') {
        const col = idText(toks[i + 2]).toLowerCase();
        out.push(rawTk(ctx.trigger.changed.has(col) ? '1' : '0', t.line));
        i += 3;
        continue;
      }
      if (ERROR_FUNCS.has(t.upper) && toks[i + 1]?.text === '(' && toks[i + 2]?.text === ')') {
        out.push(rawTk(errorFuncLiteral(ctx, t.upper), t.line));
        i += 2;
        continue;
      }
      if (t.upper === 'SCOPE_IDENTITY' && toks[i + 1]?.text === '(' && toks[i + 2]?.text === ')') {
        out.push(rawTk('last_insert_rowid()', t.line));
        i += 2;
        continue;
      }
    }
    out.push(t);
  }
  return joinToks(out);
}

/* ----------------------------- SQL execution ------------------------------ */

function evalSqlText(db: Database, dbId: DatabaseId, exprSql: string): unknown {
  const withFns = rewriteRegisteredFunctionCalls(db, `SELECT ${exprSql}`);
  const pre = preprocessTSqlStatement(withFns, dbId);
  const res = db.exec(pre.statements[0]);
  const v = res[0]?.values?.[0]?.[0];
  return v === undefined ? null : v;
}

function evalScalar(ctx: Ctx, toks: Tk[]): unknown {
  const line = lineOf(ctx, toks);
  const rendered = renderToks(ctx, toks);
  try {
    return evalSqlText(ctx.db, ctx.dbId, rendered);
  } catch (e) {
    throw sqlErr(e, line);
  }
}

function evalCond(ctx: Ctx, toks: Tk[]): boolean {
  const line = lineOf(ctx, toks);
  const cond = renderToks(ctx, toks);
  try {
    return Number(evalSqlText(ctx.db, ctx.dbId, `CASE WHEN (${cond}) THEN 1 ELSE 0 END`)) === 1;
  } catch (e) {
    throw sqlErr(e, line);
  }
}

function flushSide(ctx: Ctx): void {
  if (ctx.cat.sideMessages.length > 0) {
    ctx.out.messages.push(...ctx.cat.sideMessages);
    ctx.cat.sideMessages.length = 0;
  }
}

function pushCount(ctx: Ctx, n: number): void {
  ctx.vars.set('@@rowcount', String(n));
  if (!ctx.nocount) {
    ctx.out.messages.push({ type: 'info', text: `(${n} ${n === 1 ? 'row' : 'rows'} affected)` });
  }
}

const MUTATION_VERB_REGEX = /^\s*(CREATE|ALTER|DROP|INSERT|UPDATE|DELETE|TRUNCATE|REPLACE)\b/i;

function execOne(ctx: Ctx, s: string, line: number): void {
  const isDml = /^\s*(INSERT|UPDATE|DELETE)\b/i.test(s);
  const isReturning = /\bRETURNING\b/i.test(s);
  try {
    const stmt = ctx.db.prepare(s);
    try {
      const colNames = stmt.getColumnNames();
      if (colNames && colNames.length > 0 && (!isDml || isReturning)) {
        const rows: unknown[][] = [];
        while (stmt.step()) rows.push(stmt.get() as unknown[]);
        ctx.out.results.push({
          statementIndex: ctx.out.results.length + 1,
          columns: colNames,
          values: rows,
        });
        ctx.out.totalRowsAffected += rows.length;
        pushCount(ctx, rows.length);
      } else {
        stmt.step();
        if (isDml) {
          const modified = ctx.db.getRowsModified();
          ctx.out.totalRowsAffected += modified;
          ctx.out.hasMutated = true;
          pushCount(ctx, modified);
        } else if (!ctx.nocount) {
          ctx.out.messages.push({ type: 'info', text: 'Commands completed successfully.' });
        }
      }
    } finally {
      stmt.free();
    }
    if (MUTATION_VERB_REGEX.test(s)) ctx.out.hasMutated = true;
  } catch (e) {
    flushSide(ctx);
    throw sqlErr(e, line);
  }
  flushSide(ctx);
}

function runRendered(ctx: Ctx, rendered: string, line: number): void {
  const alt = tryHandleAlterTable(ctx.db, rendered);
  if (alt.handled) {
    if (alt.error) {
      const m = alt.error.match(/^Msg (\d+), Level (\d+), State (\d+)\n([\s\S]*)$/);
      throw new TsqlError(m ? m[4] : alt.error, m ? Number(m[1]) : 50000, m ? Number(m[2]) : 16, m ? Number(m[3]) : 1, undefined, line);
    }
    ctx.out.hasMutated = true;
    if (!ctx.nocount) ctx.out.messages.push({ type: 'info', text: alt.message || 'Commands completed successfully.' });
    return;
  }
  const withFns = rewriteRegisteredFunctionCalls(ctx.db, rendered);
  const withMut = rewriteTsqlMutations(withFns);
  let pre;
  try {
    pre = preprocessTSqlStatement(withMut, ctx.dbId);
  } catch (e) {
    throw sqlErr(e, line);
  }
  if (pre.kind === 'use') {
    if (pre.targetDb) {
      ctx.out.switchedDatabase = pre.targetDb;
      ctx.out.messages.push({ type: 'info', text: `Changed database context to '${pre.targetDb}'.` });
    } else {
      ctx.out.messages.push({
        type: 'warning',
        text: 'Database context note: chỉ hỗ trợ các DB thực hành có sẵn trong Object Explorer.',
      });
    }
    return;
  }
  if (pre.kind === 'unsupported') {
    ctx.out.messages.push({
      type: 'warning',
      text: pre.unsupportedReason || 'Cú pháp chưa được hỗ trợ trực tiếp trong SQLite WASM.',
    });
    return;
  }
  for (const s of pre.statements) {
    if (!s.trim()) continue;
    execOne(ctx, s, line);
  }
}

/* ------------------------------ Table variables --------------------------- */

function createTableVar(ctx: Ctx, varName: string, defToks: Tk[]): string {
  const old = ctx.vars.get(varName);
  if (old && old.startsWith('"__tv_')) {
    const oldId = old.slice(1, -1);
    try {
      ctx.db.run(`DROP TABLE IF EXISTS temp.${quoteId(oldId)}`);
    } catch {
      // ignore
    }
    ctx.scopeTemps = ctx.scopeTemps.filter((x) => x !== oldId);
  }
  const id = `__tv_${++ctx.cat.counter}`;
  const colsText = joinToks(defToks);
  try {
    const pre = preprocessTSqlStatement(`CREATE TABLE ${quoteId(id)} ${colsText}`, ctx.dbId);
    const stmt = pre.statements[0].replace(/^\s*CREATE\s+TABLE/i, 'CREATE TEMP TABLE');
    ctx.db.run(stmt);
  } catch (e) {
    throw sqlErr(e, lineOf(ctx, defToks));
  }
  ctx.scopeTemps.push(id);
  ctx.vars.set(varName, quoteId(id));
  return id;
}

/* ------------------------------- Statements -------------------------------- */

function formatRaiserror(fmt: string, args: unknown[]): string {
  let idx = 0;
  return fmt.replace(/%([-+0 #]*\d*(?:\.\d+)?)([sdiuoxXc%])/g, (_m, _flags, conv) => {
    if (conv === '%') return '%';
    const v = idx < args.length ? args[idx++] : '';
    if (v === null || v === undefined) return 'NULL';
    if (conv === 'x') return Number(v).toString(16);
    if (conv === 'X') return Number(v).toString(16).toUpperCase();
    return String(v);
  });
}

function raise(ctx: Ctx, msg: string, severity: number, state: number, line: number, number = 50000): void {
  if (ctx.trigger) ctx.trigger.lastRaised = msg;
  if (severity <= 10) {
    ctx.out.messages.push({ type: 'info', text: msg });
    return;
  }
  const err = new TsqlError(msg, number, severity, state, undefined, line);
  if (ctx.tryDepth > 0) throw err;
  ctx.out.hasError = true;
  ctx.out.messages.push({ type: 'error', text: err.display });
  ctx.vars.set('@@error', String(number));
}

function execRaiserror(ctx: Ctx, toks: Tk[]): void {
  const line = lineOf(ctx, toks);
  let inner: Tk[];
  if (toks[1]?.text === '(') {
    const close = matchingParen(toks, 1);
    inner = toks.slice(2, close < 0 ? toks.length : close);
  } else {
    inner = toks.slice(1);
    const w = findTop(inner, 'WITH', 0);
    if (w >= 0) inner = inner.slice(0, w);
  }
  const parts = splitTop(inner, ',');
  if (parts.length < 3) {
    throw new TsqlError('Incorrect syntax near RAISERROR: cần (msg, severity, state).', 102, 15, 1, undefined, line);
  }
  const first = evalScalar(ctx, parts[0]);
  const msgFmt = typeof first === 'number' ? `Error ${first}` : String(first ?? '');
  const sev = Number(evalScalar(ctx, parts[1]));
  const state = Number(evalScalar(ctx, parts[2]));
  const args = parts.slice(3).map((p) => evalScalar(ctx, p));
  raise(ctx, formatRaiserror(msgFmt, args), sev, state, line);
}

function execThrow(ctx: Ctx, toks: Tk[]): void {
  const line = lineOf(ctx, toks);
  if (toks.length === 1) {
    if (!ctx.errInfo) {
      throw new TsqlError('Incorrect syntax near THROW: THROW không tham số chỉ dùng trong khối CATCH.', 10704, 15, 1, undefined, line);
    }
    const e = ctx.errInfo;
    throw new TsqlError(e.message, e.number, e.severity, e.state, undefined, e.line);
  }
  const parts = splitTop(toks.slice(1), ',');
  if (parts.length < 3) {
    throw new TsqlError('Incorrect syntax near THROW: cần (error_number, message, state).', 102, 15, 1, undefined, line);
  }
  const num = Number(evalScalar(ctx, parts[0]));
  const msg = String(evalScalar(ctx, parts[1]) ?? '');
  const state = Number(evalScalar(ctx, parts[2]));
  if (ctx.trigger) ctx.trigger.lastRaised = msg;
  throw new TsqlError(msg, num, 16, state, undefined, line);
}

function execDeclare(ctx: Ctx, toks: Tk[]): void {
  // DECLARE cursor
  if (toks[1] && isId(toks[1]) && toks[2]?.upper === 'CURSOR') {
    let forIdx = -1;
    for (let k = 3; k < toks.length; k++) {
      if (toks[k].upper === 'FOR') {
        forIdx = k;
        break;
      }
    }
    if (forIdx < 0) {
      throw new TsqlError("Incorrect syntax: DECLARE ... CURSOR thiếu mệnh đề FOR <SELECT>.", 102, 15, 1, undefined, lineOf(ctx, toks));
    }
    let selToks = toks.slice(forIdx + 1);
    for (let k = selToks.length - 2; k > 0; k--) {
      if (selToks[k].upper === 'FOR' && ['READ', 'UPDATE'].includes(selToks[k + 1]?.upper || '')) {
        selToks = selToks.slice(0, k);
        break;
      }
    }
    const name = idText(toks[1]).toLowerCase();
    ctx.cursors.set(name, {
      name,
      selectToks: selToks,
      open: false,
      cols: [],
      rows: [],
      pos: -1,
      rowidIdx: -1,
      table: '',
    });
    return;
  }

  for (const item of splitTop(toks.slice(1), ',')) {
    if (item.length === 0) continue;
    if (item[0].type !== 'var') {
      throw new TsqlError(`Incorrect syntax near '${item[0].text}': sau DECLARE cần tên biến bắt đầu bằng @.`, 102, 15, 1, undefined, lineOf(ctx, toks));
    }
    const name = item[0].text.toLowerCase();
    let k = 1;
    if (item[k]?.upper === 'AS') k++;
    if (item[k]?.upper === 'TABLE') {
      createTableVar(ctx, name, item.slice(k + 1));
      continue;
    }
    k++; // type name
    if (item[k]?.text === '(') {
      const close = matchingParen(item, k);
      k = close < 0 ? item.length : close + 1;
    }
    let init = 'NULL';
    if (item[k]?.text === '=') {
      init = toSqlLiteral(evalScalar(ctx, item.slice(k + 1)));
    }
    ctx.vars.set(name, init);
  }
}

function execSet(ctx: Ctx, toks: Tk[]): void {
  if (toks[1]?.type !== 'var') {
    const opt = toks[1]?.upper || '';
    if (opt === 'NOCOUNT') ctx.nocount = (toks[2]?.upper || 'ON') === 'ON';
    return; // SET ANSI_NULLS, XACT_ABORT, DATEFORMAT ... bỏ qua
  }
  const name = toks[1].text.toLowerCase();
  const op = toks[2]?.text;
  if (!op || !['=', '+=', '-=', '*=', '/='].includes(op)) {
    throw new TsqlError(`Incorrect syntax near '${toks[2]?.text || 'SET'}'.`, 102, 15, 1, undefined, lineOf(ctx, toks));
  }
  let exprToks = toks.slice(3);
  if (op !== '=') {
    exprToks = [toks[1], rawTk(op[0]), rawTk('('), ...exprToks, rawTk(')')];
  }
  ctx.vars.set(name, toSqlLiteral(evalScalar(ctx, exprToks)));
}

function execSelectAssign(ctx: Ctx, toks: Tk[]): void {
  const line = lineOf(ctx, toks);
  const fromIdx = findTop(toks, 'FROM', 1);
  const listToks = toks.slice(1, fromIdx < 0 ? toks.length : fromIdx);
  const rest = fromIdx < 0 ? [] : toks.slice(fromIdx);
  const targets: string[] = [];
  const exprs: Tk[][] = [];
  for (const it of splitTop(listToks, ',')) {
    const op = it[1]?.text || '';
    if (it[0]?.type !== 'var' || !['=', '+=', '-=', '*=', '/='].includes(op)) {
      throw new TsqlError(
        'A SELECT statement that assigns a value to a variable must not be combined with data-retrieval operations.',
        141,
        15,
        1,
        undefined,
        line
      );
    }
    targets.push(it[0].text.toLowerCase());
    let e = it.slice(2);
    if (op !== '=') e = [it[0], rawTk(op[0]), rawTk('('), ...e, rawTk(')')];
    exprs.push(e);
  }
  const selectToks: Tk[] = [rawTk('SELECT')];
  exprs.forEach((e, idx) => {
    if (idx > 0) selectToks.push(rawTk(','));
    selectToks.push(...e);
  });
  selectToks.push(...rest);
  const rendered = renderToks(ctx, selectToks);
  let rows: unknown[][] = [];
  try {
    const withFns = rewriteRegisteredFunctionCalls(ctx.db, rendered);
    const pre = preprocessTSqlStatement(withFns, ctx.dbId);
    const res = ctx.db.exec(pre.statements[0]);
    rows = (res[0]?.values as unknown[][]) || [];
  } catch (e) {
    throw sqlErr(e, line);
  }
  flushSide(ctx);
  if (rows.length > 0) {
    const last = rows[rows.length - 1];
    targets.forEach((name, idx) => ctx.vars.set(name, toSqlLiteral(last[idx])));
  }
  pushCount(ctx, rows.length);
}

function rowidInject(sqliteSql: string): { sql: string; table: string } | null {
  if (!/^\s*SELECT\s+(?!DISTINCT\b|ALL\b)/i.test(sqliteSql)) return null;
  if (/\b(JOIN|GROUP\s+BY|UNION|INTERSECT|EXCEPT|HAVING)\b/i.test(sqliteSql)) return null;
  if (/\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(sqliteSql)) return null;
  const m = sqliteSql.match(/\bFROM\s+("[^"]+"|\w+)(?:\s+(?:AS\s+)?(?!WHERE\b|ORDER\b|LIMIT\b)\w+)?\s*(?:WHERE\b|ORDER\b|LIMIT\b|;|$)/i);
  if (!m) return null;
  const table = m[1].replace(/"/g, '');
  return { sql: sqliteSql.replace(/^\s*SELECT\s+/i, 'SELECT rowid AS __cur_rowid__, '), table };
}

function getCursor(ctx: Ctx, tok: Tk): CursorState {
  const c = ctx.cursors.get(idText(tok).toLowerCase());
  if (!c) {
    throw new TsqlError(`Cursor '${idText(tok)}' does not exist.`, 16916, 16, 1, undefined, lineOf(ctx, [tok]));
  }
  return c;
}

function execCursorOp(ctx: Ctx, toks: Tk[]): void {
  const op = toks[0].upper;
  const line = lineOf(ctx, toks);
  if (op === 'OPEN') {
    const c = getCursor(ctx, toks[1]);
    if (c.open) throw new TsqlError(`The cursor is already open.`, 16905, 16, 1, undefined, line);
    const rendered = renderToks(ctx, c.selectToks);
    const withFns = rewriteRegisteredFunctionCalls(ctx.db, rendered);
    let sqliteSql: string;
    try {
      sqliteSql = preprocessTSqlStatement(withFns, ctx.dbId).statements[0];
    } catch (e) {
      throw sqlErr(e, line);
    }
    let res: ReturnType<Database['exec']> | undefined;
    let rowidIdx = -1;
    let table = '';
    const inj = rowidInject(sqliteSql);
    if (inj) {
      try {
        res = ctx.db.exec(inj.sql);
        rowidIdx = 0;
        table = inj.table;
      } catch {
        res = undefined;
      }
    }
    if (!res) {
      try {
        res = ctx.db.exec(sqliteSql);
        rowidIdx = -1;
        table = '';
      } catch (e) {
        throw sqlErr(e, line);
      }
    }
    c.cols = res[0]?.columns || [];
    c.rows = (res[0]?.values as unknown[][]) || [];
    c.pos = -1;
    c.rowidIdx = rowidIdx;
    c.table = table;
    c.open = true;
    ctx.vars.set('@@cursor_rows', String(c.rows.length));
    return;
  }
  if (op === 'CLOSE') {
    const c = getCursor(ctx, toks[1]);
    c.open = false;
    c.rows = [];
    c.pos = -1;
    return;
  }
  if (op === 'DEALLOCATE') {
    const c = getCursor(ctx, toks[1]);
    ctx.cursors.delete(c.name);
    return;
  }
  // FETCH
  let k = 1;
  let dir = 'NEXT';
  let nTok: Tk[] | null = null;
  const u = toks[k]?.upper;
  if (u && ['NEXT', 'PRIOR', 'FIRST', 'LAST'].includes(u)) {
    dir = u;
    k++;
  } else if (u === 'ABSOLUTE' || u === 'RELATIVE') {
    dir = u;
    k++;
    nTok = [toks[k]];
    k++;
  }
  if (toks[k]?.upper === 'FROM') k++;
  if (toks[k]?.upper === 'GLOBAL') k++;
  const c = getCursor(ctx, toks[k]);
  k++;
  if (!c.open) throw new TsqlError(`The cursor is not open.`, 16917, 16, 1, undefined, line);
  const len = c.rows.length;
  let newPos = c.pos;
  switch (dir) {
    case 'NEXT':
      newPos = c.pos + 1;
      break;
    case 'PRIOR':
      newPos = c.pos - 1;
      break;
    case 'FIRST':
      newPos = 0;
      break;
    case 'LAST':
      newPos = len - 1;
      break;
    case 'ABSOLUTE': {
      const n = Number(evalScalar(ctx, nTok as Tk[]));
      newPos = n > 0 ? n - 1 : len + n;
      break;
    }
    default: {
      const n = Number(evalScalar(ctx, nTok as Tk[]));
      newPos = c.pos + n;
    }
  }
  let status = 0;
  if (newPos < 0) {
    newPos = -1;
    status = -1;
  } else if (newPos >= len) {
    newPos = len;
    status = -1;
  }
  c.pos = newPos;
  ctx.vars.set('@@fetch_status', String(status));
  if (status !== 0) return;
  const row = c.rows[newPos];
  const off = c.rowidIdx >= 0 ? 1 : 0;
  if (toks[k]?.upper === 'INTO') {
    const targets = splitTop(toks.slice(k + 1), ',');
    targets.forEach((tg, idx) => {
      if (tg[0]?.type !== 'var') {
        throw new TsqlError(`Incorrect syntax near FETCH INTO: '${tg[0]?.text}' không phải biến.`, 102, 15, 1, undefined, line);
      }
      ctx.vars.set(tg[0].text.toLowerCase(), toSqlLiteral(row[idx + off]));
    });
  } else {
    ctx.out.results.push({
      statementIndex: ctx.out.results.length + 1,
      columns: c.cols.slice(off),
      values: [row.slice(off)],
    });
  }
}

function applyCurrentOf(ctx: Ctx, toks: Tk[]): Tk[] {
  for (let i = 0; i + 3 < toks.length; i++) {
    if (toks[i].upper === 'WHERE' && toks[i + 1].upper === 'CURRENT' && toks[i + 2].upper === 'OF') {
      const c = getCursor(ctx, toks[i + 3]);
      if (!c.open || c.pos < 0 || c.pos >= c.rows.length) {
        throw new TsqlError('The cursor is not positioned on a row.', 16931, 16, 1, undefined, lineOf(ctx, toks));
      }
      if (c.rowidIdx < 0) {
        throw new TsqlError(
          `Cursor '${c.name}' không hỗ trợ WHERE CURRENT OF (chỉ hỗ trợ cursor SELECT trên một bảng, không JOIN/GROUP BY).`,
          16929,
          16,
          1,
          undefined,
          lineOf(ctx, toks)
        );
      }
      const rowid = c.rows[c.pos][c.rowidIdx];
      return [...toks.slice(0, i), rawTk('WHERE'), rawTk('rowid'), rawTk('='), rawTk(String(rowid)), ...toks.slice(i + 4)];
    }
  }
  return toks;
}

function execTran(ctx: Ctx, toks: Tk[]): void {
  const f = toks[0].upper;
  const line = lineOf(ctx, toks);
  const nameTok = ['TRAN', 'TRANSACTION'].includes(toks[1]?.upper || '') ? toks[2] : undefined;
  try {
    if (f === 'BEGIN') {
      const sp = `tsql_sp_${++ctx.cat.counter}`;
      ctx.db.run(`SAVEPOINT ${sp}`);
      ctx.cat.tranStack.push(sp);
      return;
    }
    if (f === 'SAVE') {
      if (nameTok) ctx.db.run(`SAVEPOINT ${quoteId(idText(nameTok))}`);
      return;
    }
    if (f === 'COMMIT') {
      const sp = ctx.cat.tranStack.pop();
      if (sp) ctx.db.run(`RELEASE ${sp}`);
      else {
        try {
          ctx.db.run('COMMIT');
        } catch {
          // no active transaction
        }
      }
      return;
    }
    // ROLLBACK
    if (ctx.trigger) {
      throw new TsqlError(
        ctx.trigger.lastRaised || 'The transaction ended in the trigger. The batch has been aborted.',
        3609,
        16,
        1,
        undefined,
        line
      );
    }
    if (nameTok) {
      ctx.db.run(`ROLLBACK TO ${quoteId(idText(nameTok))}`);
      return;
    }
    if (ctx.cat.tranStack.length > 0) {
      const base = ctx.cat.tranStack[0];
      ctx.db.run(`ROLLBACK TO ${base}`);
      ctx.db.run(`RELEASE ${base}`);
      ctx.cat.tranStack.length = 0;
    } else {
      try {
        ctx.db.run('ROLLBACK');
      } catch {
        // no active transaction
      }
    }
  } catch (e) {
    throw sqlErr(e, line);
  }
}

interface ExecBinding {
  param: string | null;
  valueToks: Tk[];
  isOutput: boolean;
  isDefault: boolean;
}

function parseExecArgs(args: Tk[]): ExecBinding[] {
  const out: ExecBinding[] = [];
  for (let g of splitTop(args, ',')) {
    if (g.length === 0) continue;
    let isOutput = false;
    while (g.length > 0 && ['OUTPUT', 'OUT'].includes(g[g.length - 1].upper)) {
      isOutput = true;
      g = g.slice(0, -1);
    }
    let param: string | null = null;
    if (g[0]?.type === 'var' && g[1]?.text === '=') {
      param = g[0].text.toLowerCase();
      g = g.slice(2);
    }
    const isDefault = g.length === 1 && g[0].upper === 'DEFAULT';
    out.push({ param, valueToks: g, isOutput, isDefault });
  }
  return out;
}

function runDynamicSql(ctx: Ctx, sqlText: string, vars: Map<string, string>): void {
  if (ctx.depth > MAX_NEST) {
    throw new TsqlError('Maximum stored procedure, function, trigger, or view nesting level exceeded (limit 32).', 217, 16, 1);
  }
  let prog: Stmt[];
  try {
    prog = parseCached(sqlText);
  } catch (e) {
    throw new TsqlError(e instanceof Error ? e.message : String(e), 102, 15, 1);
  }
  const child = newCtx(ctx.db, ctx.dbId, vars);
  child.out = ctx.out;
  child.depth = ctx.depth + 1;
  child.trigger = ctx.trigger;
  child.aliases = ctx.aliases;
  child.procName = ctx.procName;
  try {
    execStmts(child, prog);
  } finally {
    dropTemps(child);
  }
}

function callProcedure(
  ctx: Ctx,
  proc: ProcDef,
  bindings: ExecBinding[],
  line: number
): unknown {
  if (ctx.depth >= MAX_NEST) {
    throw new TsqlError(
      'Maximum stored procedure, function, trigger, or view nesting level exceeded (limit 32).',
      217,
      16,
      1,
      undefined,
      line
    );
  }
  const child = newCtx(ctx.db, ctx.dbId, new Map());
  child.out = ctx.out;
  child.depth = ctx.depth + 1;
  child.procName = proc.name;
  child.trigger = undefined;
  const bound = new Set<string>();
  const outputs: { param: string; callerVar: string }[] = [];

  bindings.forEach((b, idx) => {
    const p = b.param
      ? proc.params.find((x) => x.name === b.param)
      : proc.params[idx];
    if (!p) {
      throw new TsqlError(
        `Procedure or function '${proc.name}' has too many arguments specified.`,
        8144,
        16,
        2,
        undefined,
        line
      );
    }
    bound.add(p.name);
    if (b.isDefault) return;
    child.vars.set(p.name, toSqlLiteral(evalScalar(ctx, b.valueToks)));
    if (b.isOutput && b.valueToks.length === 1 && b.valueToks[0].type === 'var') {
      outputs.push({ param: p.name, callerVar: b.valueToks[0].text.toLowerCase() });
    }
  });

  for (const p of proc.params) {
    if (!child.vars.has(p.name)) {
      if (p.defaultValue !== undefined) child.vars.set(p.name, p.defaultValue);
      else if (!bound.has(p.name)) {
        throw new TsqlError(
          `Procedure or function '${proc.name}' expects parameter '${p.name}', which was not supplied.`,
          201,
          16,
          4,
          undefined,
          line
        );
      } else child.vars.set(p.name, 'NULL');
    }
  }

  try {
    execStmts(child, parseCached(proc.body));
  } finally {
    dropTemps(child);
  }
  for (const o of outputs) {
    if (child.vars.has(o.param)) ctx.vars.set(o.callerVar, child.vars.get(o.param) as string);
  }
  return child.returnValue === undefined ? 0 : child.returnValue;
}

function execExec(ctx: Ctx, toks: Tk[]): void {
  const line = lineOf(ctx, toks);
  let k = 1;
  let rcVar: string | null = null;
  if (toks[k]?.type === 'var' && toks[k + 1]?.text === '=') {
    rcVar = toks[k].text.toLowerCase();
    k += 2;
  }
  // EXEC ('dynamic sql')
  if (toks[k]?.text === '(') {
    const close = matchingParen(toks, k);
    const inner = toks.slice(k + 1, close < 0 ? toks.length : close);
    const sqlText = String(evalScalar(ctx, inner) ?? '');
    runDynamicSql(ctx, sqlText, new Map());
    return;
  }
  const q = readQualified(toks, k);
  if (!q) {
    throw new TsqlError(`Incorrect syntax near '${toks[k]?.text || 'EXEC'}'.`, 102, 15, 1, undefined, line);
  }
  const bindings = parseExecArgs(toks.slice(q.next));
  const lname = q.name.toLowerCase();

  if (lname === 'sp_executesql') {
    if (bindings.length === 0) {
      throw new TsqlError('Procedure expects parameter @statement of type ntext/nchar/nvarchar.', 201, 16, 1, undefined, line);
    }
    const stmtText = String(evalScalar(ctx, bindings[0].valueToks) ?? '');
    const dyn = new Map<string, string>();
    for (const b of bindings.slice(2)) {
      if (b.param) dyn.set(b.param, toSqlLiteral(evalScalar(ctx, b.valueToks)));
    }
    runDynamicSql(ctx, stmtText, dyn);
    return;
  }

  if (lname === 'sp_rename') {
    const vals = bindings.map((b) => {
      const v = evalScalar(ctx, b.valueToks);
      return v === null || v === undefined ? '' : String(v);
    });
    if (vals.length < 2 || !vals[0] || !vals[1]) {
      throw new TsqlError("Procedure 'sp_rename' cần 2 tham số: @objname, @newname.", 201, 16, 4, undefined, line);
    }
    const r = trySpRename(ctx.db, vals[0], vals[1], vals[2]);
    if (r.error) {
      const m = r.error.match(/^Msg (\d+), Level (\d+), State (\d+)\n([\s\S]*)$/);
      throw new TsqlError(m ? m[4] : r.error, m ? Number(m[1]) : 50000, m ? Number(m[2]) : 16, m ? Number(m[3]) : 1, undefined, line);
    }
    ctx.out.hasMutated = true;
    if (r.message) ctx.out.messages.push({ type: 'info', text: r.message });
    return;
  }

  const proc = ctx.cat.procedures.get(lname);
  if (!proc) {
    throw new TsqlError(`Could not find stored procedure '${q.name}'.`, 2812, 16, 62, undefined, line);
  }
  const rc = callProcedure(ctx, proc, bindings, line);
  if (rcVar) ctx.vars.set(rcVar, toSqlLiteral(rc));
}

function looksLikeProceduralDDL(toks: Tk[]): boolean {
  const f = toks[0].upper;
  if (f !== 'CREATE' && f !== 'ALTER' && f !== 'DROP') return false;
  const k = toks[1]?.upper === 'OR' ? 3 : 1;
  return ['PROC', 'PROCEDURE', 'FUNCTION', 'TRIGGER'].includes(toks[k]?.upper || '');
}

function execProceduralDDL(ctx: Ctx, toks: Tk[]): boolean {
  if (!looksLikeProceduralDDL(toks)) return false;
  const r = tryHandleProceduralDDL(ctx.db, joinToks(toks), ctx.dbId);
  if (!r.handled) return false;
  if (r.error) {
    throw new TsqlError(r.error.replace(/^Msg \d+, Level \d+, State \d+(?:, Line \d+)?:?\s*/i, ''), 102, 15, 1, undefined, lineOf(ctx, toks));
  }
  if (r.message) ctx.out.messages.push({ type: 'info', text: r.message });
  ctx.out.hasMutated = true;
  return true;
}

function execSimple(ctx: Ctx, toks: Tk[]): void {
  const first = toks[0].upper;
  const line = lineOf(ctx, toks);
  switch (first) {
    case 'DECLARE':
      execDeclare(ctx, toks);
      return;
    case 'SET':
      execSet(ctx, toks);
      return;
    case 'PRINT': {
      const v = evalScalar(ctx, toks.slice(1));
      ctx.out.messages.push({ type: 'info', text: v === null || v === undefined ? 'NULL' : String(v) });
      return;
    }
    case 'RAISERROR':
      execRaiserror(ctx, toks);
      return;
    case 'THROW':
      execThrow(ctx, toks);
      return;
    case 'RETURN': {
      if (toks.length > 1) ctx.returnValue = evalScalar(ctx, toks.slice(1));
      else if (ctx.returnValue === undefined) ctx.returnValue = 0;
      ctx.returned = true;
      return;
    }
    case 'EXEC':
    case 'EXECUTE':
      execExec(ctx, toks);
      return;
    case 'OPEN':
    case 'FETCH':
    case 'CLOSE':
    case 'DEALLOCATE':
      execCursorOp(ctx, toks);
      return;
    case 'BEGIN':
    case 'COMMIT':
    case 'ROLLBACK':
    case 'SAVE':
      execTran(ctx, toks);
      return;
    case 'WAITFOR':
      return;
    case 'GOTO':
      throw new TsqlError('GOTO/nhãn (label) chưa được hỗ trợ trong sandbox.', 102, 15, 1, undefined, line);
    case 'SELECT':
      if (toks[1]?.type === 'var' && ['=', '+=', '-=', '*=', '/='].includes(toks[2]?.text || '')) {
        execSelectAssign(ctx, toks);
        return;
      }
      break;
    case 'CREATE':
    case 'ALTER':
    case 'DROP':
      if (execProceduralDDL(ctx, toks)) return;
      break;
    default:
      break;
  }
  const rendered = renderToks(ctx, applyCurrentOf(ctx, toks));
  runRendered(ctx, rendered, line);
}

function execStmts(ctx: Ctx, list: Stmt[]): void {
  for (const s of list) {
    if (ctx.returned || ctx.loop) return;
    execStmt(ctx, s);
  }
}

function execStmt(ctx: Ctx, s: Stmt): void {
  switch (s.k) {
    case 'simple':
      execSimple(ctx, s.toks);
      return;
    case 'block':
      execStmts(ctx, s.body);
      return;
    case 'if':
      if (evalCond(ctx, s.cond)) execStmt(ctx, s.then);
      else if (s.else) execStmt(ctx, s.else);
      return;
    case 'while': {
      let iter = 0;
      for (;;) {
        if (!evalCond(ctx, s.cond)) break;
        if (++iter > MAX_LOOP_ITERATIONS) {
          throw new TsqlError(
            `Vòng lặp WHILE vượt quá ${MAX_LOOP_ITERATIONS} lần lặp (có thể bị lặp vô hạn). Hãy kiểm tra điều kiện dừng.`,
            50000,
            16,
            1,
            undefined,
            lineOf(ctx, s.cond)
          );
        }
        execStmt(ctx, s.body);
        if (ctx.returned) break;
        if (ctx.loop === 'break') {
          ctx.loop = null;
          break;
        }
        if (ctx.loop === 'continue') ctx.loop = null;
      }
      return;
    }
    case 'try': {
      ctx.tryDepth++;
      let caught: TsqlError | null = null;
      try {
        execStmts(ctx, s.body);
      } catch (e) {
        if (e instanceof ParseError) caught = new TsqlError(e.message, 102, 15, 1);
        else caught = sqlErr(e, 1);
      } finally {
        ctx.tryDepth--;
      }
      if (caught) {
        const prev = ctx.errInfo;
        ctx.errInfo = {
          message: caught.message,
          number: caught.number,
          severity: caught.severity,
          state: caught.state,
          line: caught.line,
          procedure: ctx.procName,
        };
        ctx.vars.set('@@error', String(caught.number));
        try {
          execStmts(ctx, s.catchBody);
        } finally {
          ctx.errInfo = prev;
        }
      }
      return;
    }
    case 'break':
      ctx.loop = 'break';
      return;
    case 'continue':
      ctx.loop = 'continue';
      return;
    case 'create': {
      if (!execProceduralDDL(ctx, s.toks)) {
        throw new TsqlError('Không nhận diện được định nghĩa đối tượng.', 102, 15, 1);
      }
      return;
    }
  }
}

function reportTopLevel(ctx: Ctx, e: unknown): void {
  ctx.out.hasError = true;
  if (e instanceof TsqlError) {
    ctx.out.messages.push({ type: 'error', text: e.display });
  } else if (e instanceof ParseError) {
    ctx.out.messages.push({ type: 'error', text: `Msg 102, Level 15, State 1, Line 1\n${e.message}` });
  } else {
    ctx.out.messages.push({ type: 'error', text: sqlErr(e, 1).display });
  }
}

function toOutput(ctx: Ctx): ProceduralRunOutput {
  return {
    results: ctx.out.results,
    messages: ctx.out.messages,
    totalRowsAffected: ctx.out.totalRowsAffected,
    hasMutatedSchemaOrData: ctx.out.hasMutated,
    hasError: ctx.out.hasError,
    returnValue: ctx.returnValue,
    switchedDatabase: ctx.out.switchedDatabase,
  };
}

/** Chạy cả một batch T-SQL (có IF/WHILE/CURSOR/TRY...CATCH...) bằng trình thông dịch. */
export function runBatchInterpreted(
  db: Database,
  batchSql: string,
  dbId: DatabaseId,
  vars: Map<string, string>,
  startLine = 1
): ProceduralRunOutput {
  const ctx = newCtx(db, dbId, vars);
  ctx.lineBase = startLine;
  try {
    execStmts(ctx, parseCached(batchSql));
  } catch (e) {
    reportTopLevel(ctx, e);
  } finally {
    dropTemps(ctx);
    flushSide(ctx);
    const extra = finishStatement(db);
    if (extra.length > 0) ctx.out.messages.push(...extra);
  }
  return toOutput(ctx);
}

export function executeProceduralBlock(
  db: Database,
  rawBlock: string,
  dbId: DatabaseId,
  vars: Map<string, string>
): ProceduralRunOutput {
  return runBatchInterpreted(db, rawBlock, dbId, vars, 1);
}

export function tryExecuteProcedureCall(
  db: Database,
  rawSql: string,
  dbId: DatabaseId,
  callerVars?: Map<string, string>
): { handled: boolean; output?: ProceduralRunOutput } {
  if (!/^\s*EXEC(UTE)?\b/i.test(rawSql)) return { handled: false };
  return { handled: true, output: runBatchInterpreted(db, rawSql, dbId, callerVars ?? new Map()) };
}

/* ------------------------------ Functions -------------------------------- */

function invokeScalarFunction(db: Database, name: string, args: unknown[]): unknown {
  const cat = getProceduralCatalog(db);
  const fn = cat.functions.get(name);
  if (!fn || fn.kind !== 'scalar') {
    throw new Error(`Cannot find either column "dbo" or the user-defined function or aggregate "dbo.${name}".`);
  }
  const ctx = newCtx(db, cat.dbId, new Map());
  fn.params.forEach((p, idx) => {
    if (idx < args.length && args[idx] !== undefined) ctx.vars.set(p.name, toSqlLiteral(args[idx]));
    else ctx.vars.set(p.name, p.defaultValue ?? 'NULL');
  });
  ctx.procName = fn.name;
  try {
    execStmts(ctx, parseCached(fn.body));
    if (ctx.out.hasError) {
      const err = ctx.out.messages.find((m) => m.type === 'error');
      throw new Error(err ? err.text.replace(/^Msg [^\n]*\n/, '') : 'Lỗi trong hàm.');
    }
  } catch (e) {
    throw new Error(e instanceof TsqlError ? e.message : e instanceof Error ? e.message : String(e));
  } finally {
    dropTemps(ctx);
  }
  return ctx.returnValue === undefined ? null : ctx.returnValue;
}

function makeUdf(db: Database, name: string, arity: number): (...a: unknown[]) => unknown {
  const call = (args: unknown[]) => invokeScalarFunction(db, name, args);
  switch (arity) {
    case 0:
      return () => call([]);
    case 1:
      return (a: unknown) => call([a]);
    case 2:
      return (a: unknown, b: unknown) => call([a, b]);
    case 3:
      return (a: unknown, b: unknown, c: unknown) => call([a, b, c]);
    case 4:
      return (a: unknown, b: unknown, c: unknown, d: unknown) => call([a, b, c, d]);
    case 5:
      return (a: unknown, b: unknown, c: unknown, d: unknown, e: unknown) => call([a, b, c, d, e]);
    default:
      return (a: unknown, b: unknown, c: unknown, d: unknown, e: unknown, f: unknown) =>
        call([a, b, c, d, e, f]);
  }
}

function substituteVarsInText(text: string, map: Map<string, string>): string {
  const toks = lex(text).map((t) => {
    if (t.type === 'var' && map.has(t.text.toLowerCase())) return rawTk(map.get(t.text.toLowerCase()) as string, t.line);
    return t;
  });
  return joinToks(toks);
}

function runMultiStatementTvf(db: Database, fn: FuncDef, argLits: string[]): string {
  const cat = getProceduralCatalog(db);
  const ctx = newCtx(db, cat.dbId, new Map());
  fn.params.forEach((p, idx) => {
    ctx.vars.set(p.name, idx < argLits.length ? argLits[idx] : p.defaultValue ?? 'NULL');
  });
  ctx.procName = fn.name;
  const id = createTableVar(ctx, fn.returnVar as string, lex(fn.returnCols as string));
  try {
    execStmts(ctx, parseCached(fn.body));
    if (ctx.out.hasError) {
      const err = ctx.out.messages.find((m) => m.type === 'error');
      throw new Error(err ? err.text.replace(/^Msg [^\n]*\n/, '') : 'Lỗi trong hàm bảng.');
    }
  } catch (e) {
    try {
      db.run(`DROP TABLE IF EXISTS temp.${quoteId(id)}`);
    } catch {
      // ignore
    }
    throw new Error(e instanceof TsqlError ? e.message : e instanceof Error ? e.message : String(e));
  } finally {
    ctx.scopeTemps = ctx.scopeTemps.filter((x) => x !== id);
    dropTemps(ctx);
  }
  cat.tempTables.add(id);
  return quoteId(id);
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
        if (depth === 0) return { inner: sql.slice(openIdx + 1, i), closeIdx: i };
      }
    }
  }
  return null;
}

function splitTopLevelCommas(body: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inSingle = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === "'") inSingle = !inSingle;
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

/** Bung hàm bảng (inline / nhiều câu lệnh) và bỏ tiền tố dbo. trước khi chạy SQLite. */
export function rewriteRegisteredFunctionCalls(db: Database, sql: string): string {
  const cat = getProceduralCatalog(db);
  let result = sql;
  const tvfs = Array.from(cat.functions.values()).filter((f) => f.kind !== 'scalar');
  for (const fn of tvfs) {
    const regex = new RegExp(`(?:\\bdbo\\s*\\.\\s*)?\\b${escapeRe(fn.name)}\\s*\\(`, 'gi');
    let m: RegExpExecArray | null;
    while ((m = regex.exec(result)) !== null) {
      const openIdx = m.index + m[0].length - 1;
      const paren = extractParenExpr(result, openIdx);
      if (!paren) break;
      const argTexts = paren.inner.trim() ? splitTopLevelCommas(paren.inner) : [];
      let replacement: string;
      if (fn.kind === 'inline') {
        const map = new Map<string, string>();
        fn.params.forEach((p, idx) => {
          map.set(p.name, idx < argTexts.length ? `(${argTexts[idx]})` : p.defaultValue ?? 'NULL');
        });
        replacement = `(${substituteVarsInText(fn.body, map)})`;
      } else {
        const lits = argTexts.map((a) => toSqlLiteral(evalSqlText(db, cat.dbId, a)));
        replacement = runMultiStatementTvf(db, fn, lits);
      }
      result = result.slice(0, m.index) + replacement + result.slice(paren.closeIdx + 1);
      regex.lastIndex = m.index + replacement.length;
    }
  }
  return result.replace(/\bdbo\s*\.\s*/gi, '');
}

/* ------------------------------ Triggers --------------------------------- */

function ensureTriggerRuntime(db: Database): void {
  db.create_function('__tsql_trg', (name: unknown, ev: unknown, n: unknown, o: unknown) =>
    runInterpretedTrigger(
      db,
      String(name),
      String(ev),
      n === null || n === undefined ? null : String(n),
      o === null || o === undefined ? null : String(o)
    )
  );
}

function runInterpretedTrigger(
  db: Database,
  name: string,
  event: string,
  newJson: string | null,
  oldJson: string | null
): number {
  const cat = getProceduralCatalog(db);
  const trig = cat.triggers.get(name.toLowerCase());
  if (!trig) return 0;
  const isInstead = trig.timing === 'INSTEAD OF';
  if (isInstead) {
    if (cat.insteadActive.has(trig.name)) return 0;
    cat.insteadActive.add(trig.name);
  }
  const depth = ++cat.triggerDepth;
  const insName = `__ins_${depth}`;
  const delName = `__del_${depth}`;
  const created: string[] = [];
  try {
    if (depth > 32) throw new Error('Maximum stored procedure, function, trigger, or view nesting level exceeded (limit 32).');
    const newObj: Record<string, unknown> | null = newJson ? JSON.parse(newJson) : null;
    const oldObj: Record<string, unknown> | null = oldJson ? JSON.parse(oldJson) : null;
    for (const [nm, obj] of [
      [insName, newObj],
      [delName, oldObj],
    ] as [string, Record<string, unknown> | null][]) {
      db.run(`DROP TABLE IF EXISTS temp.${quoteId(nm)}`);
      db.run(`CREATE TEMP TABLE ${quoteId(nm)} AS SELECT * FROM main.${quoteId(trig.table)} WHERE 0`);
      created.push(nm);
      if (obj) {
        const cols = trig.columns;
        db.run(
          `INSERT INTO temp.${quoteId(nm)} (${cols.map(quoteId).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
          cols.map((c) => {
            const v = obj[c];
            return v === undefined ? null : (v as string | number | null);
          }) as (string | number | null)[]
        );
      }
    }
    const changed = new Set<string>();
    if (event === 'INSERT') trig.columns.forEach((c) => changed.add(c.toLowerCase()));
    else if (event === 'UPDATE' && newObj && oldObj) {
      trig.columns.forEach((c) => {
        if (newObj[c] !== oldObj[c]) changed.add(c.toLowerCase());
      });
    }
    const ctx = newCtx(db, cat.dbId, new Map());
    ctx.aliases.set('INSERTED', quoteId(insName));
    ctx.aliases.set('DELETED', quoteId(delName));
    ctx.trigger = { name: trig.name, table: trig.table, event, changed, lastRaised: null };
    ctx.procName = trig.name;
    ctx.nocount = true;
    try {
      execStmts(ctx, parseCached(trig.body));
    } finally {
      dropTemps(ctx);
    }
    for (const m of ctx.out.messages) {
      if (/^\(\d+ rows? affected\)$/.test(m.text) || m.text === 'Commands completed successfully.') continue;
      cat.sideMessages.push(m);
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg.replace(/^(Error|SQLite Error):\s*/i, ''));
  } finally {
    for (const nm of created) {
      try {
        db.run(`DROP TABLE IF EXISTS temp.${quoteId(nm)}`);
      } catch {
        // ignore
      }
    }
    cat.triggerDepth--;
    if (isInstead) cat.insteadActive.delete(trig.name);
  }
  return isInstead ? 1 : 0;
}

function tableColumns(db: Database, table: string): string[] {
  try {
    const info = db.exec(`PRAGMA table_info(${quoteId(table)});`);
    return info[0] ? info[0].values.map((r) => String(r[1])) : [];
  } catch {
    return [];
  }
}

/** Chuyển trigger đơn giản (dạng kiểm tra RAISERROR / UPDATE FROM inserted) sang SQLite thuần để bền vững khi lưu snapshot. */
function tryLegacyTrigger(
  db: Database,
  trigName: string,
  tableName: string,
  timing: 'AFTER' | 'INSTEAD OF',
  event: string,
  bodyText: string
): string[] | null {
  if (timing !== 'AFTER') return null;
  let body = bodyText.trim();
  if (/^BEGIN\b/i.test(body) && /\bEND\s*;?$/i.test(body) && !/^BEGIN\s+(TRY|TRAN)/i.test(body)) {
    body = body.replace(/^BEGIN\b/i, '').replace(/\bEND\s*;?$/i, '').trim();
  }
  body = body
    .replace(/\bSET\s+NOCOUNT\s+(ON|OFF)\s*;?/gi, '')
    .replace(/\bN'([^']*)'/g, "'$1'")
    .trim();
  const cols = tableColumns(db, tableName);
  const virt = (prefix: 'NEW' | 'OLD') =>
    cols.length > 0 ? `(SELECT ${cols.map((c) => `${prefix}.${quoteId(c)} AS ${quoteId(c)}`).join(', ')})` : '(SELECT 1)';

  const guard = body.match(/^IF\s+(NOT\s+)?EXISTS\s*\(([\s\S]+?)\)\s*BEGIN\s*([\s\S]+?)\s*END\s*;?$/i);
  if (guard) {
    const inner = guard[3].trim();
    const innerOk =
      /^RAISERROR\s*\(\s*'[^']*'\s*(?:,[^)]*)?\)\s*;?\s*(?:ROLLBACK(?:\s+TRAN(?:SACTION)?)?\s*;?)?\s*(?:RETURN\s*;?)?$/i.test(inner);
    if (!innerOk) return null;
    const raiseM = inner.match(/RAISERROR\s*\(\s*'([^']*)'/i);
    const errMsg = raiseM ? raiseM[1] : 'Vi phạm ràng buộc nghiệp vụ trong Trigger.';
    const existsQuery = guard[2]
      .trim()
      .replace(/\binserted\b/gi, virt('NEW'))
      .replace(/\bdeleted\b/gi, virt('OLD'));
    const stmt = `SELECT RAISE(ABORT, '${errMsg.replace(/'/g, "''")}') WHERE ${guard[1] ? 'NOT ' : ''}EXISTS (${existsQuery});`;
    return [
      `DROP TRIGGER IF EXISTS ${quoteId(trigName)};`,
      `CREATE TRIGGER ${quoteId(trigName)} AFTER ${event} ON ${quoteId(tableName)} BEGIN ${stmt} END;`,
    ];
  }

  const upd = body.match(
    /^UPDATE\s+(\[?\w+\]?)\s+SET\s+([\s\S]+?)\s+FROM\s+\1(?:\s+(?:AS\s+)?(\w+))?\s+(?:INNER\s+)?JOIN\s+(inserted|deleted)(?:\s+(?:AS\s+)?(\w+))?\s+ON\s+([\s\S]+?)\s*;?$/i
  );
  if (upd) {
    const onClause0 = upd[6].trim();
    if (/;\s*\S/.test(onClause0) || /\bWHERE\b/i.test(onClause0)) return null;
    const targetTbl = upd[1].replace(/^\[|\]$/g, '');
    const tblAlias = upd[3] || targetTbl;
    const virtKind = upd[4].toLowerCase() === 'deleted' ? 'OLD' : 'NEW';
    const virtAlias = upd[5] || upd[4];
    const fix = (s: string, qualifyTarget: boolean) =>
      s
        .replace(new RegExp(`\\b${escapeRe(targetTbl)}\\.`, 'gi'), qualifyTarget ? `${targetTbl}.` : '')
        .replace(new RegExp(`\\b${escapeRe(tblAlias)}\\.`, 'gi'), qualifyTarget ? `${targetTbl}.` : '')
        .replace(new RegExp(`\\b${escapeRe(virtAlias)}\\.`, 'gi'), `${virtKind}.`)
        .replace(new RegExp(`\\b${escapeRe(upd[4])}\\.`, 'gi'), `${virtKind}.`);
    const setClause = fix(upd[2].trim(), false);
    const onClause = fix(onClause0, true);
    return [
      `DROP TRIGGER IF EXISTS ${quoteId(trigName)};`,
      `CREATE TRIGGER ${quoteId(trigName)} AFTER ${event} ON ${quoteId(tableName)} BEGIN UPDATE ${quoteId(targetTbl)} SET ${setClause} WHERE ${onClause}; END;`,
    ];
  }
  return null;
}

function dropInterpretedTriggerObjects(db: Database, trig: TrigDef): void {
  for (const ev of ['INSERT', 'UPDATE', 'DELETE']) {
    try {
      db.run(`DROP TRIGGER IF EXISTS ${quoteId(`${trig.name}__${ev}`)};`);
    } catch {
      // ignore
    }
  }
}

/* ------------------------- Object registration & persistence -------------- */

function persistObject(db: Database, kind: string, name: string, ddl: string): void {
  db.run(
    'CREATE TABLE IF NOT EXISTS __tsql_objects (kind TEXT NOT NULL, name TEXT NOT NULL, ddl TEXT NOT NULL, PRIMARY KEY (kind, name))'
  );
  db.run('INSERT OR REPLACE INTO __tsql_objects (kind, name, ddl) VALUES (?, ?, ?)', [kind, name, ddl]);
}

function forgetObject(db: Database, kind: string, name: string): void {
  try {
    db.run('DELETE FROM __tsql_objects WHERE kind = ? AND name = ?', [kind, name]);
  } catch {
    // table may not exist
  }
}

function parseParams(header: Tk[]): ProceduralParam[] {
  const params: ProceduralParam[] = [];
  for (const p of splitTop(header, ',')) {
    if (p.length === 0 || p[0].type !== 'var') continue;
    const isOutput = p.some((t) => t.upper === 'OUTPUT' || t.upper === 'OUT');
    const eq = p.findIndex((t) => t.text === '=');
    let defaultValue: string | undefined;
    if (eq >= 0) {
      defaultValue = joinToks(
        p.slice(eq + 1).filter((t) => !['OUTPUT', 'OUT', 'READONLY'].includes(t.upper))
      );
    }
    params.push({ name: p[0].text.toLowerCase(), defaultValue, isOutput });
  }
  return params;
}

function stripOuterParens(toks: Tk[]): Tk[] {
  if (toks[0]?.text === '(' && matchingParen(toks, 0) === toks.length - 1) return toks.slice(1, -1);
  return toks;
}

function parseObjectPrefix(toks: Tk[]): { kind: 'proc' | 'function' | 'trigger'; name: string; next: number } | null {
  let k = 0;
  if (toks[0]?.upper === 'CREATE') {
    k = 1;
    if (toks[k]?.upper === 'OR' && toks[k + 1]?.upper === 'ALTER') k += 2;
  } else if (toks[0]?.upper === 'ALTER') k = 1;
  else return null;
  const kw = toks[k]?.upper;
  const kind =
    kw === 'PROC' || kw === 'PROCEDURE' ? 'proc' : kw === 'FUNCTION' ? 'function' : kw === 'TRIGGER' ? 'trigger' : null;
  if (!kind) return null;
  const q = readQualified(toks, k + 1);
  if (!q) return null;
  return { kind, name: q.name, next: q.next };
}

export interface ProceduralDdlResult {
  handled: boolean;
  message?: string;
  error?: string;
}

function validateBody(bodyText: string, what: string): string | null {
  try {
    parseCached(bodyText);
    return null;
  } catch (e) {
    return `Msg 102, Level 15, State 1: Lỗi cú pháp trong thân ${what}: ${e instanceof Error ? e.message : String(e)}`;
  }
}

/**
 * Xử lý CREATE / ALTER / DROP cho PROCEDURE, FUNCTION, TRIGGER (cú pháp SQL Server).
 */
export function tryHandleProceduralDDL(
  db: Database,
  rawSql: string,
  dbId: DatabaseId,
  opts: { persist?: boolean } = {}
): ProceduralDdlResult {
  const persist = opts.persist !== false;
  const text = rawSql.trim().replace(/;+\s*$/, '');
  if (!/^(CREATE|ALTER|DROP)\b/i.test(text)) return { handled: false };
  let toks: Tk[];
  try {
    toks = lex(text);
  } catch {
    return { handled: false };
  }
  const cat = getProceduralCatalog(db, dbId);

  // DROP PROC / FUNCTION / TRIGGER [IF EXISTS] a, b
  if (toks[0]?.upper === 'DROP') {
    const kw = toks[1]?.upper;
    const kind =
      kw === 'PROC' || kw === 'PROCEDURE' ? 'proc' : kw === 'FUNCTION' ? 'function' : kw === 'TRIGGER' ? 'trigger' : null;
    if (!kind) return { handled: false };
    let k = 2;
    if (toks[k]?.upper === 'IF' && toks[k + 1]?.upper === 'EXISTS') k += 2;
    const names: string[] = [];
    for (const g of splitTop(toks.slice(k), ',')) {
      const q = readQualified(g, 0);
      if (q) names.push(q.name);
    }
    for (const nm of names) {
      const key = nm.toLowerCase();
      if (kind === 'proc') {
        cat.procedures.delete(key);
        forgetObject(db, 'proc', key);
      } else if (kind === 'function') {
        cat.functions.delete(key);
        forgetObject(db, 'function', key);
      } else {
        const trig = cat.triggers.get(key);
        if (trig) {
          dropInterpretedTriggerObjects(db, trig);
          cat.triggers.delete(key);
          forgetObject(db, 'trigger', key);
        } else {
          try {
            db.run(`DROP TRIGGER IF EXISTS ${quoteId(nm)};`);
          } catch {
            // ignore
          }
        }
      }
    }
    return { handled: true, message: 'Commands completed successfully.' };
  }

  const prefix = parseObjectPrefix(toks);
  if (!prefix) return { handled: false };
  const { kind, name } = prefix;
  const key = name.toLowerCase();

  if (kind === 'proc') {
    const asIdx = findTop(toks, 'AS', prefix.next);
    if (asIdx < 0) return { handled: true, error: `Msg 156, Level 15, State 1: Thiếu từ khóa AS trong CREATE PROCEDURE '${name}'.` };
    let header = toks.slice(prefix.next, asIdx);
    const wi = findTop(header, 'WITH', 0);
    if (wi >= 0) header = header.slice(0, wi);
    header = stripOuterParens(header);
    const bodyText = joinToks(toks.slice(asIdx + 1));
    if (!bodyText.trim()) return { handled: true, error: `Msg 156, Level 15, State 1: Thân thủ tục '${name}' không được để trống.` };
    const bad = validateBody(bodyText, `thủ tục '${name}'`);
    if (bad) return { handled: true, error: bad };
    cat.procedures.set(key, { name: key, params: parseParams(header), body: bodyText });
    if (persist) persistObject(db, 'proc', key, text);
    return { handled: true, message: `Stored procedure '${name}' đã được biên dịch vào phiên thực hành.` };
  }

  if (kind === 'function') {
    if (toks[prefix.next]?.text !== '(') {
      return { handled: true, error: `Msg 102, Level 15, State 1: Lỗi cú pháp danh sách tham số trong CREATE FUNCTION '${name}'.` };
    }
    const close = matchingParen(toks, prefix.next);
    if (close < 0) return { handled: true, error: `Msg 102, Level 15, State 1: Thiếu dấu ')' trong danh sách tham số của '${name}'.` };
    const params = parseParams(toks.slice(prefix.next + 1, close));
    let k = close + 1;
    if (toks[k]?.upper !== 'RETURNS') {
      return { handled: true, error: `Msg 156, Level 15, State 1: Thiếu mệnh đề RETURNS trong CREATE FUNCTION '${name}'.` };
    }
    k++;
    if (toks[k]?.upper === 'TABLE') {
      const asIdx = findTop(toks, 'AS', k + 1);
      if (asIdx < 0 || toks[asIdx + 1]?.upper !== 'RETURN') {
        return { handled: true, error: `Msg 156, Level 15, State 1: Hàm bảng '${name}' cần dạng RETURNS TABLE AS RETURN (SELECT ...).` };
      }
      const bodyToks = stripOuterParens(toks.slice(asIdx + 2));
      const bodyText = joinToks(bodyToks);
      cat.functions.set(key, { name: key, kind: 'inline', params, body: bodyText });
      if (persist) persistObject(db, 'function', key, text);
      return { handled: true, message: `Table-valued function 'dbo.${name}' đã được biên dịch vào phiên thực hành.` };
    }
    if (toks[k]?.type === 'var' && toks[k + 1]?.upper === 'TABLE') {
      const defClose = matchingParen(toks, k + 2);
      if (toks[k + 2]?.text !== '(' || defClose < 0) {
        return { handled: true, error: `Msg 102, Level 15, State 1: Thiếu định nghĩa cột cho bảng trả về của '${name}'.` };
      }
      const asIdx = findTop(toks, 'AS', defClose + 1);
      if (asIdx < 0) return { handled: true, error: `Msg 156, Level 15, State 1: Thiếu từ khóa AS trong CREATE FUNCTION '${name}'.` };
      const bodyText = joinToks(toks.slice(asIdx + 1));
      const bad = validateBody(bodyText, `hàm '${name}'`);
      if (bad) return { handled: true, error: bad };
      cat.functions.set(key, {
        name: key,
        kind: 'multi',
        params,
        body: bodyText,
        returnVar: toks[k].text.toLowerCase(),
        returnCols: joinToks(toks.slice(k + 2, defClose + 1)),
      });
      if (persist) persistObject(db, 'function', key, text);
      return { handled: true, message: `Multi-statement table-valued function 'dbo.${name}' đã được biên dịch vào phiên thực hành.` };
    }
    const asIdx = findTop(toks, 'AS', k);
    if (asIdx < 0) {
      return { handled: true, error: `Msg 156, Level 15, State 1: Thiếu từ khóa AS trong CREATE FUNCTION '${name}'.` };
    }
    const bodyText = joinToks(toks.slice(asIdx + 1));
    const bad = validateBody(bodyText, `hàm '${name}'`);
    if (bad) return { handled: true, error: bad };
    cat.functions.set(key, { name: key, kind: 'scalar', params, body: bodyText });
    try {
      db.create_function(key, makeUdf(db, key, params.length));
    } catch (e) {
      return { handled: true, error: `Msg 50000, Level 16, State 1: ${e instanceof Error ? e.message : String(e)}` };
    }
    if (persist) persistObject(db, 'function', key, text);
    return { handled: true, message: `Scalar function 'dbo.${name}' đã được biên dịch vào phiên thực hành.` };
  }

  // TRIGGER
  if (toks[prefix.next]?.upper !== 'ON') {
    if (['BEFORE', 'AFTER', 'INSTEAD'].includes(toks[prefix.next]?.upper || '')) {
      return { handled: false };
    }
    return { handled: true, error: `Msg 156, Level 15, State 1: Thiếu mệnh đề ON <bảng> trong CREATE TRIGGER '${name}'.` };
  }
  const tq = readQualified(toks, prefix.next + 1);
  if (!tq) return { handled: true, error: `Msg 102, Level 15, State 1: Thiếu tên bảng trong CREATE TRIGGER '${name}'.` };
  let k = tq.next;
  while (k < toks.length && !['AFTER', 'FOR', 'INSTEAD'].includes(toks[k].upper)) k++;
  let timing: 'AFTER' | 'INSTEAD OF' = 'AFTER';
  if (toks[k]?.upper === 'INSTEAD') {
    timing = 'INSTEAD OF';
    k += 2;
  } else if (toks[k]) k++;
  const events: string[] = [];
  while (k < toks.length && toks[k].upper !== 'AS') {
    const u = toks[k].upper;
    if (u === 'INSERT' || u === 'UPDATE' || u === 'DELETE') events.push(u);
    k++;
  }
  if (events.length === 0 || toks[k]?.upper !== 'AS') {
    return { handled: true, error: `Msg 156, Level 15, State 1: CREATE TRIGGER '${name}' cần AFTER/FOR/INSTEAD OF {INSERT|UPDATE|DELETE} ... AS.` };
  }
  const bodyToks = toks.slice(k + 1);
  const bodyText = joinToks(bodyToks);
  const bad = validateBody(bodyText, `trigger '${name}'`);
  if (bad) return { handled: true, error: bad };
  const table = tq.name;
  const columns = tableColumns(db, table);
  if (columns.length === 0) {
    return { handled: true, error: `Msg 208, Level 16, State 1: Invalid object name '${table}'.` };
  }

  // Dọn phiên bản cũ nếu ALTER / CREATE OR ALTER
  const old = cat.triggers.get(key);
  if (old) dropInterpretedTriggerObjects(db, old);
  cat.triggers.delete(key);
  try {
    db.run(`DROP TRIGGER IF EXISTS ${quoteId(name)};`);
  } catch {
    // ignore
  }

  if (events.length === 1) {
    const legacy = tryLegacyTrigger(db, name, table, timing, events[0], bodyText);
    if (legacy) {
      try {
        for (const s of legacy) db.run(s);
      } catch (e) {
        return { handled: true, error: formatSqlServerError(e instanceof Error ? e.message : String(e)) };
      }
      forgetObject(db, 'trigger', key);
      return { handled: true, message: 'Trigger đã được biên dịch thành công.' };
    }
  }

  ensureTriggerRuntime(db);
  cat.triggers.set(key, { name, table, timing, events, body: bodyText, columns });
  const newObj = `json_object(${columns.map((c) => `'${c.replace(/'/g, "''")}', NEW.${quoteId(c)}`).join(', ')})`;
  const oldObj = `json_object(${columns.map((c) => `'${c.replace(/'/g, "''")}', OLD.${quoteId(c)}`).join(', ')})`;
  try {
    for (const ev of events) {
      const when = timing === 'INSTEAD OF' ? 'BEFORE' : 'AFTER';
      const n = ev === 'DELETE' ? 'NULL' : newObj;
      const o = ev === 'INSERT' ? 'NULL' : oldObj;
      const call = `__tsql_trg('${name.replace(/'/g, "''")}', '${ev}', ${n}, ${o})`;
      const action = timing === 'INSTEAD OF' ? `SELECT RAISE(IGNORE) WHERE ${call} = 1;` : `SELECT ${call};`;
      db.run(`DROP TRIGGER IF EXISTS ${quoteId(`${name}__${ev}`)};`);
      db.run(`CREATE TRIGGER ${quoteId(`${name}__${ev}`)} ${when} ${ev} ON ${quoteId(table)} FOR EACH ROW BEGIN ${action} END;`);
    }
  } catch (e) {
    cat.triggers.delete(key);
    return { handled: true, error: formatSqlServerError(e instanceof Error ? e.message : String(e)) };
  }
  if (persist) persistObject(db, 'trigger', key, text);
  return { handled: true, message: 'Trigger đã được biên dịch thành công.' };
}

/** Nạp lại thủ tục / hàm / trigger đã lưu trong snapshot CSDL (bảng ẩn __tsql_objects). */
export function rehydrateTSqlObjects(db: Database, dbId: DatabaseId): void {
  getProceduralCatalog(db, dbId);
  let rows: unknown[][] = [];
  try {
    const res = db.exec('SELECT kind, name, ddl FROM __tsql_objects ORDER BY rowid');
    rows = (res[0]?.values as unknown[][]) || [];
  } catch {
    return;
  }
  for (const r of rows) {
    try {
      tryHandleProceduralDDL(db, String(r[2]), dbId, { persist: false });
    } catch {
      // bỏ qua đối tượng lỗi
    }
  }
}
