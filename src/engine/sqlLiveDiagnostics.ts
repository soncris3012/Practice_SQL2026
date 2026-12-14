import type { Database } from 'sql.js';
import type { ConsoleMessage, DatabaseId, LiveTableInfo } from '@/types';
import {
  formatSqlServerError,
  preprocessTSqlStatement,
} from './tsqlAdapter';

export interface SqlDiagnostic {
  line: number;
  col: number;
  from: number;
  to: number;
  severity: 'error' | 'warning';
  source: string;
  message: string;
}

type RawTokenType =
  | 'word'
  | 'number'
  | 'string'
  | 'var'
  | 'temp'
  | 'op'
  | 'punct';

interface ScannedToken {
  type: RawTokenType;
  value: string;
  upper: string;
  raw: string;
  from: number;
  to: number;
  line: number;
  col: number;
}

const KNOWN_KEYWORD_TYPOS: Record<string, string> = {
  SELEC: 'SELECT',
  SELCT: 'SELECT',
  SLECT: 'SELECT',
  SEELCT: 'SELECT',
  SELECTT: 'SELECT',
  WHER: 'WHERE',
  WHRE: 'WHERE',
  WEHRE: 'WHERE',
  GROP: 'GROUP',
  GOUP: 'GROUP',
  ORDR: 'ORDER',
  ODER: 'ORDER',
  INSET: 'INSERT',
  INSRT: 'INSERT',
  UPDAT: 'UPDATE',
  UPDAET: 'UPDATE',
  DELET: 'DELETE',
  DELEET: 'DELETE',
  VAULES: 'VALUES',
  VALUSE: 'VALUES',
  DISTICT: 'DISTINCT',
  DISINCT: 'DISTINCT',
  BETWEN: 'BETWEEN',
  HAIVNG: 'HAVING',
  HAVNG: 'HAVING',
  CREAT: 'CREATE',
  ALTR: 'ALTER',
  TRUNCAT: 'TRUNCATE',
  JOING: 'JOIN',
  JION: 'JOIN',
  JON: 'JOIN',
};

const STATEMENT_START_VERBS = new Set([
  'SELECT',
  'INSERT',
  'UPDATE',
  'DELETE',
  'CREATE',
  'ALTER',
  'DROP',
  'TRUNCATE',
  'DECLARE',
  'SET',
  'PRINT',
  'USE',
  'EXEC',
  'EXECUTE',
  'MERGE',
  'WITH',
  'BEGIN',
  'COMMIT',
  'ROLLBACK',
  'IF',
  'WHILE',
  'RETURN',
]);

const TRAILING_COMMA_STOP_WORDS = new Set([
  'FROM',
  'WHERE',
  'GROUP',
  'HAVING',
  'ORDER',
  'UNION',
  'INTERSECT',
  'EXCEPT',
  'INTO',
  'VALUES',
  'SET',
  'ON',
  'JOIN',
  'INNER',
  'LEFT',
  'RIGHT',
  'FULL',
  'CROSS',
  'OUTER',
]);

function pushDiagnostic(
  list: SqlDiagnostic[],
  seen: Set<string>,
  diag: SqlDiagnostic
) {
  const safeFrom = Math.max(0, diag.from);
  const safeTo = Math.max(safeFrom, diag.to);
  const key = `${diag.line}:${diag.severity}:${diag.message}`;
  if (seen.has(key)) return;
  seen.add(key);
  list.push({
    ...diag,
    from: safeFrom,
    to: safeTo,
    line: Math.max(1, diag.line),
    col: Math.max(1, diag.col),
  });
}

function unquoteIdentifier(token: ScannedToken): string {
  const raw = token.raw;
  if (raw.startsWith('[') && raw.endsWith(']')) {
    return raw.slice(1, -1);
  }
  if (raw.startsWith('"') && raw.endsWith('"')) {
    return raw.slice(1, -1).replace(/""/g, '"');
  }
  return token.value;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function isIdentStart(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (
    ch === '_' ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    code >= 128
  );
}

function isIdentCont(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return isIdentStart(ch) || ch === '$' || (code >= 48 && code <= 57);
}

function findClosestName(target: string, candidates: string[]): string | null {
  const lower = target.toLowerCase();
  let best: string | null = null;
  let bestDist = 3;
  for (const cand of candidates) {
    const dist = levenshtein(lower, cand.toLowerCase());
    if (dist > 0 && dist < bestDist && dist <= Math.max(1, Math.floor(cand.length / 2))) {
      bestDist = dist;
      best = cand;
    }
  }
  return best;
}

interface LineIndex {
  lineStarts: number[];
}

function buildLineIndex(text: string): LineIndex {
  const lineStarts = [0];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') {
      lineStarts.push(i + 1);
    }
  }
  return { lineStarts };
}

function getOffsetForLine(index: LineIndex, line: number, col = 1, docLen = 0): { from: number; to: number } {
  const clampedLine = Math.max(1, Math.min(index.lineStarts.length, line));
  const lineStart = index.lineStarts[clampedLine - 1];
  const nextLineStart =
    clampedLine < index.lineStarts.length ? index.lineStarts[clampedLine] - 1 : docLen;
  const from = Math.min(docLen, Math.max(lineStart, lineStart + Math.max(0, col - 1)));
  const to = Math.max(from, nextLineStart);
  return { from, to };
}

/**
 * Lexical scanner preserving exact 0-based offsets and 1-based line/col positions.
 */
function scanTSqlWithOffsets(
  input: string,
  baseOffset: number,
  baseLine: number,
  diags: SqlDiagnostic[],
  seen: Set<string>
): ScannedToken[] {
  const tokens: ScannedToken[] = [];
  let i = 0;
  let line = baseLine;
  let col = 1;
  const n = input.length;

  const advance = (count = 1) => {
    for (let k = 0; k < count && i < n; k++) {
      if (input[i] === '\n') {
        line++;
        col = 1;
      } else {
        col++;
      }
      i++;
    }
  };

  while (i < n) {
    const ch = input[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      advance(1);
      continue;
    }

    // Line comment --
    if (ch === '-' && input[i + 1] === '-') {
      while (i < n && input[i] !== '\n') {
        advance(1);
      }
      continue;
    }

    // Block comment /* ... */
    if (ch === '/' && input[i + 1] === '*') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(2);
      let closed = false;
      while (i < n) {
        if (input[i] === '*' && input[i + 1] === '/') {
          advance(2);
          closed = true;
          break;
        }
        advance(1);
      }
      if (!closed) {
        pushDiagnostic(diags, seen, {
          line: startLine,
          col: startCol,
          from: startFrom,
          to: startFrom + 2,
          severity: 'error',
          source: 'T-SQL',
          message: 'Comment khối /* ... */ chưa được đóng (thiếu */)',
        });
      }
      continue;
    }

    // String literal N'...' or '...'
    if (ch === '\'' || ((ch === 'N' || ch === 'n') && input[i + 1] === '\'')) {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      if (ch === 'N' || ch === 'n') advance(1);
      advance(1); // opening '
      let closed = false;
      while (i < n) {
        if (input[i] === '\'') {
          if (input[i + 1] === '\'') {
            advance(2);
            continue;
          }
          advance(1);
          closed = true;
          break;
        }
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      if (!closed) {
        pushDiagnostic(diags, seen, {
          line: startLine,
          col: startCol,
          from: startFrom,
          to: Math.min(baseOffset + i, startFrom + Math.max(1, raw.indexOf('\n') >= 0 ? raw.indexOf('\n') : raw.length)),
          severity: 'error',
          source: 'T-SQL',
          message: "Chuỗi ký tự chưa được đóng (thiếu dấu nháy đơn ')",
        });
      }
      tokens.push({
        type: 'string',
        value: raw,
        upper: raw.toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Bracket identifier [...]
    if (ch === '[') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      let closed = false;
      while (i < n && input[i] !== '\n') {
        if (input[i] === ']') {
          advance(1);
          closed = true;
          break;
        }
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      if (!closed) {
        pushDiagnostic(diags, seen, {
          line: startLine,
          col: startCol,
          from: startFrom,
          to: baseOffset + i,
          severity: 'error',
          source: 'T-SQL',
          message: 'Định danh [...] chưa được đóng (thiếu dấu ])',
        });
      }
      tokens.push({
        type: 'word',
        value: closed ? raw.slice(1, -1) : raw.slice(1),
        upper: (closed ? raw.slice(1, -1) : raw.slice(1)).toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Quoted identifier "..."
    if (ch === '"') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      let closed = false;
      while (i < n && input[i] !== '\n') {
        if (input[i] === '"') {
          if (input[i + 1] === '"') {
            advance(2);
            continue;
          }
          advance(1);
          closed = true;
          break;
        }
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      if (!closed) {
        pushDiagnostic(diags, seen, {
          line: startLine,
          col: startCol,
          from: startFrom,
          to: baseOffset + i,
          severity: 'error',
          source: 'T-SQL',
          message: 'Định danh "..." chưa được đóng (thiếu dấu ")',
        });
      }
      const inner = closed ? raw.slice(1, -1).replace(/""/g, '"') : raw.slice(1);
      tokens.push({
        type: 'word',
        value: inner,
        upper: inner.toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Variable @var or @@sysvar
    if (ch === '@') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      if (i < n && input[i] === '@') advance(1);
      while (i < n && isIdentCont(input[i])) {
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      tokens.push({
        type: 'var',
        value: raw,
        upper: raw.toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Temp table #temp / ##temp
    if (ch === '#') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      if (i < n && input[i] === '#') advance(1);
      while (i < n && isIdentCont(input[i])) {
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      tokens.push({
        type: 'temp',
        value: raw,
        upper: raw.toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      while (i < n && /[0-9._]/.test(input[i])) {
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      tokens.push({
        type: 'number',
        value: raw,
        upper: raw,
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Identifier / Keyword
    if (isIdentStart(ch)) {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      while (i < n && isIdentCont(input[i])) {
        advance(1);
      }
      const raw = input.slice(startFrom - baseOffset, i);
      tokens.push({
        type: 'word',
        value: raw,
        upper: raw.toUpperCase(),
        raw,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Punctuation
    if (ch === '(' || ch === ')' || ch === ',' || ch === ';' || ch === '.') {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      tokens.push({
        type: 'punct',
        value: ch,
        upper: ch,
        raw: ch,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Operators (2-char & 1-char)
    const two = input.slice(i, i + 2);
    if (
      two === '<>' ||
      two === '!=' ||
      two === '<=' ||
      two === '>=' ||
      two === '!<' ||
      two === '!>' ||
      two === '+=' ||
      two === '-=' ||
      two === '*=' ||
      two === '/=' ||
      two === '%='
    ) {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(2);
      tokens.push({
        type: 'op',
        value: two,
        upper: two,
        raw: two,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    if ('=<>+-*/%&|^~!:'.includes(ch)) {
      const startFrom = baseOffset + i;
      const startLine = line;
      const startCol = col;
      advance(1);
      tokens.push({
        type: 'op',
        value: ch,
        upper: ch,
        raw: ch,
        from: startFrom,
        to: baseOffset + i,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Any other char
    advance(1);
  }

  return tokens;
}

/**
 * Split batch tokens into statement slices matching T-SQL statement boundaries
 * (explicit `;` or top-level statement-start keywords outside parens).
 */
function splitTokensIntoStatements(tokens: ScannedToken[]): ScannedToken[][] {
  const stmts: ScannedToken[][] = [];
  let current: ScannedToken[] = [];
  let parenDepth = 0;
  let blockDepth = 0;
  let currentVerb = '';
  let insideWithCte = false;
  let justSawAs = false;
  let justSawSetCombinator = false;

  const flush = () => {
    if (current.length > 0) {
      stmts.push(current);
      current = [];
    }
    currentVerb = '';
    insideWithCte = false;
    justSawAs = false;
    justSawSetCombinator = false;
  };

  for (let idx = 0; idx < tokens.length; idx++) {
    const tok = tokens[idx];
    const prev = idx > 0 ? tokens[idx - 1] : null;
    const prev2 = idx > 1 ? tokens[idx - 2] : null;
    const next = idx + 1 < tokens.length ? tokens[idx + 1] : null;

    if (tok.value === '(') {
      parenDepth++;
    } else if (tok.value === ')' && parenDepth > 0) {
      parenDepth--;
    }

    if (parenDepth === 0) {
      if (tok.upper === 'BEGIN') {
        const isTxnStart =
          !next ||
          next.upper === 'TRAN' ||
          next.upper === 'TRANSACTION' ||
          next.value === ';';
        if (!isTxnStart) blockDepth++;
      } else if (tok.upper === 'CASE') {
        blockDepth++;
      } else if (tok.upper === 'END' && blockDepth > 0) {
        blockDepth--;
      }
    }

    if (parenDepth === 0 && blockDepth === 0 && tok.value === ';') {
      flush();
      continue;
    }

    if (
      parenDepth === 0 &&
      blockDepth === 0 &&
      current.length > 0 &&
      STATEMENT_START_VERBS.has(tok.upper)
    ) {
      const isControlBodyContinuation =
        prev?.upper === 'ELSE' ||
        prev?.upper === 'THEN' ||
        prev?.upper === 'TRY' ||
        prev?.upper === 'CATCH' ||
        prev?.upper === 'BEGIN' ||
        prev?.upper === 'RETURN' ||
        prev?.upper === 'AFTER' ||
        prev?.upper === 'FOR' ||
        prev?.upper === 'OF';

      const isValidClauseKeyword =
        (tok.upper === 'SELECT' &&
          (justSawAs ||
            justSawSetCombinator ||
            insideWithCte ||
            prev?.upper === 'ALL' ||
            prev?.upper === 'INTO' ||
            prev?.upper === 'VALUES' ||
            currentVerb === 'INSERT')) ||
        (tok.upper === 'SET' && (currentVerb === 'UPDATE' || currentVerb === 'DECLARE')) ||
        (tok.upper === 'VALUES' && currentVerb === 'INSERT') ||
        ((tok.upper === 'DELETE' || tok.upper === 'UPDATE') && prev?.upper === 'ON') ||
        (tok.upper === 'DEFAULT' && prev?.upper === 'ON') ||
        (tok.upper === 'WITH' &&
          (prev?.upper === 'CHECK' ||
            prev?.upper === 'EXECUTE' ||
            prev?.upper === 'OPTION' ||
            currentVerb === 'CREATE' ||
            currentVerb === 'ALTER')) ||
        (tok.upper === 'BEGIN' && currentVerb === 'IF') ||
        tok.upper === 'RETURN';

      const isCreateOrAlterObject =
        (currentVerb === 'CREATE' || currentVerb === 'ALTER' || currentVerb === 'DROP') &&
        (prev?.upper === 'VIEW' ||
          prev?.upper === 'TRIGGER' ||
          prev?.upper === 'PROCEDURE' ||
          prev?.upper === 'PROC' ||
          prev?.upper === 'FUNCTION' ||
          prev?.upper === 'AS' ||
          prev2?.upper === 'AS');

      // Also don't split inside BEGIN ... END blocks right on BEGIN itself, and only split when not part of `UNION [ALL] SELECT`
      if (
        !isControlBodyContinuation &&
        !isValidClauseKeyword &&
        !isCreateOrAlterObject &&
        !(tok.upper === 'BEGIN' && prev?.upper === 'BEGIN') &&
        !(prev?.upper === 'COMMIT' && tok.upper === 'TRANSACTION') &&
        !(prev?.upper === 'ROLLBACK' && tok.upper === 'TRANSACTION') &&
        !(prev?.upper === 'BEGIN' && tok.upper === 'TRANSACTION') &&
        prev?.value !== '.' &&
        prev?.value !== ','
      ) {
        // Check IF condition (...) statement boundary or UPDATE/INSERT/SELECT chains
        const canSplit =
          !(currentVerb === 'IF' || currentVerb === 'WHILE') ||
          prev?.value === ')' ||
          prev?.type === 'number' ||
          prev?.type === 'string' ||
          prev?.type === 'word';

        if (canSplit && !(currentVerb === 'WITH' && tok.upper === 'SELECT' && prev?.value === ')')) {
          flush();
        }
      }
    }

    if (current.length === 0) {
      currentVerb = tok.upper;
      if (tok.upper === 'WITH') {
        insideWithCte = true;
      }
    }

    current.push(tok);

    if (parenDepth === 0) {
      justSawAs = tok.upper === 'AS';
      justSawSetCombinator =
        tok.upper === 'UNION' ||
        tok.upper === 'INTERSECT' ||
        tok.upper === 'EXCEPT' ||
        (tok.upper === 'ALL' && prev?.upper === 'UNION');
      if (tok.upper === 'SELECT' && currentVerb === 'WITH') {
        insideWithCte = false;
      }
    }
  }

  flush();
  return stmts;
}

/**
 * Collect script-local tables, views, CTEs, and temp tables declared anywhere in the script
 * so valid multi-statement DDL + DML workflows don't trigger unknown-table false positives.
 */
function collectScriptDefinedObjects(tokens: ScannedToken[]): Set<string> {
  const localTables = new Set<string>();
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const next = tokens[i + 1];
    const next2 = tokens[i + 2];
    const next3 = tokens[i + 3];

    // CREATE [OR ALTER] TABLE/VIEW [dbo.]Name
    if (
      tok.upper === 'CREATE' &&
      next &&
      (next.upper === 'TABLE' || next.upper === 'VIEW')
    ) {
      if (next2 && next3?.value === '.' && tokens[i + 4]) {
        localTables.add(unquoteIdentifier(tokens[i + 4]).toLowerCase());
      } else if (next2) {
        localTables.add(unquoteIdentifier(next2).toLowerCase());
      }
    }

    if (
      tok.upper === 'CREATE' &&
      next?.upper === 'OR' &&
      next2?.upper === 'ALTER' &&
      next3 &&
      (next3.upper === 'TABLE' || next3.upper === 'VIEW') &&
      tokens[i + 4]
    ) {
      if (tokens[i + 5]?.value === '.' && tokens[i + 6]) {
        localTables.add(unquoteIdentifier(tokens[i + 6]).toLowerCase());
      } else {
        localTables.add(unquoteIdentifier(tokens[i + 4]).toLowerCase());
      }
    }

    // ALTER TABLE [dbo.]Name (schema mutated in-script; skip pre-exec column false positives)
    if (tok.upper === 'ALTER' && next?.upper === 'TABLE' && next2) {
      if (next3?.value === '.' && tokens[i + 4]) {
        localTables.add(unquoteIdentifier(tokens[i + 4]).toLowerCase());
      } else {
        localTables.add(unquoteIdentifier(next2).toLowerCase());
      }
    }

    // CTE: WITH Name [(...)] AS (...) or , Name [(...)] AS (...)
    if (tok.upper === 'WITH' && next && (next2?.upper === 'AS' || next2?.value === '(')) {
      localTables.add(unquoteIdentifier(next).toLowerCase());
    }
    if (tok.value === ',' && next && (next2?.upper === 'AS' || next2?.value === '(')) {
      // Check ahead up to balancing ')' if next2 === '(' to confirm AS follows
      if (next2.upper === 'AS') {
        localTables.add(unquoteIdentifier(next).toLowerCase());
      } else if (next2.value === '(') {
        let depth = 1;
        let k = i + 3;
        while (k < tokens.length && depth > 0) {
          if (tokens[k].value === '(') depth++;
          else if (tokens[k].value === ')') depth--;
          k++;
        }
        if (tokens[k]?.upper === 'AS') {
          localTables.add(unquoteIdentifier(next).toLowerCase());
        }
      }
    }

    // SELECT ... INTO #temp / NewTable
    if (tok.upper === 'INTO' && next && (next.type === 'word' || next.type === 'temp')) {
      localTables.add(unquoteIdentifier(next).toLowerCase());
    }
  }
  return localTables;
}

function buildSchemaLookup(liveSchema: LiveTableInfo[]): {
  tableMap: Map<string, { displayName: string; columns: Map<string, string> }>;
  allTableNames: string[];
} {
  const tableMap = new Map<string, { displayName: string; columns: Map<string, string> }>();
  const allTableNames: string[] = [];

  for (const tbl of liveSchema) {
    const colMap = new Map<string, string>();
    for (const col of tbl.columns) {
      colMap.set(col.name.toLowerCase(), col.name);
    }
    tableMap.set(tbl.name.toLowerCase(), { displayName: tbl.name, columns: colMap });
    allTableNames.push(tbl.name);
  }

  return { tableMap, allTableNames };
}

function isKeywordAfterTableName(upper: string): boolean {
  return (
    upper === 'WHERE' ||
    upper === 'GROUP' ||
    upper === 'HAVING' ||
    upper === 'ORDER' ||
    upper === 'JOIN' ||
    upper === 'INNER' ||
    upper === 'LEFT' ||
    upper === 'RIGHT' ||
    upper === 'FULL' ||
    upper === 'CROSS' ||
    upper === 'OUTER' ||
    upper === 'ON' ||
    upper === 'SET' ||
    upper === 'UNION' ||
    upper === 'INTERSECT' ||
    upper === 'EXCEPT' ||
    upper === 'VALUES' ||
    upper === 'SELECT' ||
    upper === 'WITH' ||
    upper === 'OPTION' ||
    upper === 'FOR' ||
    upper === 'INTO' ||
    upper === 'OUTPUT'
  );
}

/**
 * Analyze structural/syntactic issues and live schema references within a single SQL statement.
 */
function analyzeStatementTokens(
  stmtTokens: ScannedToken[],
  schemaLookup: ReturnType<typeof buildSchemaLookup>,
  scriptLocalObjects: Set<string>,
  diags: SqlDiagnostic[],
  seen: Set<string>
): boolean {
  if (stmtTokens.length === 0) return false;
  let foundStaticError = false;
  const firstUpper = stmtTokens[0].upper;

  // 1. Typo on first keyword or clause-level keyword typos
  if (KNOWN_KEYWORD_TYPOS[firstUpper] && stmtTokens[0].raw === stmtTokens[0].value) {
    foundStaticError = true;
    pushDiagnostic(diags, seen, {
      line: stmtTokens[0].line,
      col: stmtTokens[0].col,
      from: stmtTokens[0].from,
      to: stmtTokens[0].to,
      severity: 'error',
      source: 'T-SQL',
      message: `Lỗi chính tả từ khóa '${stmtTokens[0].value}' — ý bạn là '${KNOWN_KEYWORD_TYPOS[firstUpper]}'?`,
    });
  }

  // Check clause keyword typos like FORM inside SELECT ... FORM tbl
  const hasFromKeyword = stmtTokens.some((t) => t.upper === 'FROM');
  if (firstUpper === 'SELECT' && !hasFromKeyword) {
    for (let i = 1; i < stmtTokens.length - 1; i++) {
      const tok = stmtTokens[i];
      if (
        tok.upper === 'FORM' &&
        tok.raw === tok.value &&
        (stmtTokens[i + 1]?.type === 'word' || stmtTokens[i + 1]?.type === 'temp')
      ) {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: tok.line,
          col: tok.col,
          from: tok.from,
          to: tok.to,
          severity: 'error',
          source: 'T-SQL',
          message: "Lỗi chính tả từ khóa 'FORM' — ý bạn là 'FROM'?",
        });
      }
    }
  }

  // Check general non-initial typos like WHER / HAIVNG / VAULES / ORDR / GROP
  for (let i = 1; i < stmtTokens.length; i++) {
    const tok = stmtTokens[i];
    if (tok.raw !== tok.value) continue; // ignore [quoted]
    if (tok.upper === 'FORM') continue; // handled contextually above
    const typoSuggestion = KNOWN_KEYWORD_TYPOS[tok.upper];
    if (typoSuggestion) {
      // Only flag when not preceded by '.' or AS (don't flag if user intentionally aliases column)
      const prev = stmtTokens[i - 1];
      if (prev.value !== '.' && prev.upper !== 'AS') {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: tok.line,
          col: tok.col,
          from: tok.from,
          to: tok.to,
          severity: 'error',
          source: 'T-SQL',
          message: `Lỗi chính tả từ khóa '${tok.value}' — ý bạn là '${typoSuggestion}'?`,
        });
      }
    }
  }

  // 2. Trailing comma or double comma
  for (let i = 0; i < stmtTokens.length; i++) {
    const tok = stmtTokens[i];
    if (tok.value === ',') {
      const prev = stmtTokens[i - 1];
      const next = stmtTokens[i + 1];
      if (!next || next.value === ')' || TRAILING_COMMA_STOP_WORDS.has(next.upper)) {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: tok.line,
          col: tok.col,
          from: tok.from,
          to: tok.to,
          severity: 'error',
          source: 'T-SQL',
          message: next
            ? `Dư dấu phẩy ',' trước '${next.value}'`
            : "Dư dấu phẩy ',' ở cuối câu lệnh",
        });
      } else if (next.value === ',') {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: next.line,
          col: next.col,
          from: next.from,
          to: next.to,
          severity: 'error',
          source: 'T-SQL',
          message: "Dư dấu phẩy ',' liên tiếp",
        });
      } else if (prev && (prev.upper === 'SELECT' || prev.value === '(')) {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: tok.line,
          col: tok.col,
          from: tok.from,
          to: tok.to,
          severity: 'error',
          source: 'T-SQL',
          message: "Dư dấu phẩy ',' ngay sau '" + prev.value + "'",
        });
      }
    }
  }

  // 3. Clause structure checks (SELECT FROM, missing FROM target, GROUP/ORDER without BY, empty WHERE/HAVING/JOIN)
  for (let i = 0; i < stmtTokens.length; i++) {
    const tok = stmtTokens[i];
    const prev = i > 0 ? stmtTokens[i - 1] : null;
    const next = stmtTokens[i + 1];

    if (tok.upper === 'SELECT' && (!next || next.upper === 'FROM')) {
      foundStaticError = true;
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: tok.to,
        severity: 'error',
        source: 'T-SQL',
        message: next
          ? "Thiếu danh sách cột hoặc '*' sau SELECT"
          : 'Câu lệnh SELECT chưa có nội dung',
      });
    }

    if (
      tok.upper === 'FROM' &&
      (!next ||
        (TRAILING_COMMA_STOP_WORDS.has(next.upper) &&
          next.upper !== 'VALUES'))
    ) {
      foundStaticError = true;
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: tok.to,
        severity: 'error',
        source: 'T-SQL',
        message: 'Thiếu tên bảng sau FROM',
      });
    }

    if (tok.upper === 'WHERE' && (!next || next.upper === 'GROUP' || next.upper === 'HAVING' || next.upper === 'ORDER' || next.upper === 'UNION')) {
      foundStaticError = true;
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: tok.to,
        severity: 'error',
        source: 'T-SQL',
        message: 'Thiếu điều kiện lọc sau WHERE',
      });
    }

    if (tok.upper === 'HAVING' && (!next || next.upper === 'ORDER' || next.upper === 'UNION')) {
      foundStaticError = true;
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: tok.to,
        severity: 'error',
        source: 'T-SQL',
        message: 'Thiếu điều kiện sau HAVING',
      });
    }

    if (tok.upper === 'JOIN' && (!next || next.upper === 'ON' || next.upper === 'WHERE' || next.upper === 'GROUP' || next.upper === 'ORDER')) {
      foundStaticError = true;
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: tok.to,
        severity: 'error',
        source: 'T-SQL',
        message: 'Thiếu tên bảng sau JOIN',
      });
    }

    if ((tok.upper === 'GROUP' || tok.upper === 'ORDER') && prev?.value !== '.') {
      if (!next || next.upper !== 'BY') {
        foundStaticError = true;
        pushDiagnostic(diags, seen, {
          line: tok.line,
          col: tok.col,
          from: tok.from,
          to: tok.to,
          severity: 'error',
          source: 'T-SQL',
          message: `Cú pháp đúng là '${tok.upper} BY <cột>'`,
        });
      } else {
        const afterBy = stmtTokens[i + 2];
        if (!afterBy || TRAILING_COMMA_STOP_WORDS.has(afterBy.upper) || afterBy.value === ')') {
          foundStaticError = true;
          pushDiagnostic(diags, seen, {
            line: next.line,
            col: next.col,
            from: tok.from,
            to: next.to,
            severity: 'error',
            source: 'T-SQL',
            message: `Thiếu cột sắp xếp/nhóm sau '${tok.upper} BY'`,
          });
        }
      }
    }
  }

  // 4. Warn on `= NULL`, `<> NULL`, `!= NULL` in WHERE / HAVING / ON / WHEN
  let inFilterPredicate = false;
  for (let i = 0; i < stmtTokens.length; i++) {
    const tok = stmtTokens[i];
    if (tok.upper === 'WHERE' || tok.upper === 'HAVING' || tok.upper === 'ON' || tok.upper === 'WHEN') {
      inFilterPredicate = true;
    } else if (
      tok.upper === 'SELECT' ||
      tok.upper === 'SET' ||
      tok.upper === 'VALUES' ||
      tok.upper === 'GROUP' ||
      tok.upper === 'ORDER' ||
      tok.upper === 'THEN'
    ) {
      inFilterPredicate = false;
    }

    if (
      inFilterPredicate &&
      (tok.value === '=' || tok.value === '<>' || tok.value === '!=') &&
      stmtTokens[i + 1]?.upper === 'NULL'
    ) {
      const next = stmtTokens[i + 1];
      pushDiagnostic(diags, seen, {
        line: tok.line,
        col: tok.col,
        from: tok.from,
        to: next.to,
        severity: 'warning',
        source: 'T-SQL',
        message:
          tok.value === '='
            ? "Không nên dùng '= NULL' (luôn trả về UNKNOWN) — hãy dùng 'IS NULL'"
            : `Không nên dùng '${tok.value} NULL' — hãy dùng 'IS NOT NULL'`,
      });
    }
  }

  // 5. Live Schema validation: table names + alias.column qualification
  if (schemaLookup.tableMap.size > 0) {
    // Map alias -> resolved lowercase table names within this statement
    const aliasToTables = new Map<string, Set<string>>();
    const registerAlias = (alias: string, tbl: string) => {
      const existing = aliasToTables.get(alias);
      if (existing) {
        existing.add(tbl);
      } else {
        aliasToTables.set(alias, new Set([tbl]));
      }
    };
    const hasUpdateSetFrom =
      firstUpper === 'UPDATE' &&
      stmtTokens.some((t) => t.upper === 'SET') &&
      stmtTokens.some((t) => t.upper === 'FROM');

    const skipTableCheckThisStmt =
      firstUpper === 'CREATE' ||
      firstUpper === 'DROP' ||
      firstUpper === 'DECLARE' ||
      firstUpper === 'FETCH' ||
      firstUpper === 'OPEN' ||
      firstUpper === 'CLOSE' ||
      firstUpper === 'DEALLOCATE';

    if (!skipTableCheckThisStmt) {
      for (let i = 0; i < stmtTokens.length; i++) {
        const tok = stmtTokens[i];
        const next = stmtTokens[i + 1];
        if (!next) continue;

        const isCursorFetchFrom =
          tok.upper === 'FROM' &&
          (['FETCH', 'NEXT', 'PRIOR', 'FIRST', 'LAST'].includes(stmtTokens[i - 1]?.upper || '') ||
            ['ABSOLUTE', 'RELATIVE'].includes(stmtTokens[i - 2]?.upper || ''));

        const isTableSite =
          (tok.upper === 'FROM' && !isCursorFetchFrom) ||
          tok.upper === 'JOIN' ||
          (tok.upper === 'INTO' && stmtTokens[i - 1]?.upper === 'INSERT') ||
          (tok.upper === 'UPDATE' && !hasUpdateSetFrom && stmtTokens[i - 1]?.upper !== 'ON') ||
          (tok.upper === 'TABLE' && (stmtTokens[i - 1]?.upper === 'TRUNCATE' || stmtTokens[i - 1]?.upper === 'ALTER'));

        if (!isTableSite) continue;

        // Walk comma-separated tables after FROM (`FROM A a, B b`), or single table after JOIN/INTO/UPDATE
        let cursor = i + 1;
        while (cursor < stmtTokens.length) {
          let nameTok = stmtTokens[cursor];
          if (!nameTok) break;
          if (nameTok.value === '(' || nameTok.type === 'temp' || nameTok.type === 'var') break;

          // Handle schema prefix `dbo.Table`
          if (
            nameTok.type === 'word' &&
            stmtTokens[cursor + 1]?.value === '.' &&
            stmtTokens[cursor + 2]
          ) {
            const schemaName = unquoteIdentifier(nameTok).toLowerCase();
            nameTok = stmtTokens[cursor + 2];
            cursor += 2;
            if (schemaName === 'sys' || schemaName === 'information_schema') {
              break;
            }
          }

          if (nameTok.type !== 'word') break;
          if (isKeywordAfterTableName(nameTok.upper)) break;

          const tableNameRaw = unquoteIdentifier(nameTok);
          const tableLower = tableNameRaw.toLowerCase();

          // Ignore table-valued function calls e.g. STRING_SPLIT(...)
          const afterTable = stmtTokens[cursor + 1];
          if (afterTable?.value === '(') break;

          const isScriptLocal = scriptLocalObjects.has(tableLower);
          const isRealSchemaTable = schemaLookup.tableMap.has(tableLower);

          // Check existence in liveSchema or scriptLocalObjects (CTEs, CREATE TABLE, INTO)
          if (
            !isScriptLocal &&
            !tableLower.startsWith('sqlite_') &&
            !isRealSchemaTable
          ) {
            const suggestion = findClosestName(tableNameRaw, schemaLookup.allTableNames);
            foundStaticError = true;
            pushDiagnostic(diags, seen, {
              line: nameTok.line,
              col: nameTok.col,
              from: nameTok.from,
              to: nameTok.to,
              severity: 'error',
              source: 'Schema',
              message: suggestion
                ? `Bảng '${tableNameRaw}' không tồn tại (ý bạn là '${suggestion}'?)`
                : `Bảng '${tableNameRaw}' không tồn tại trong CSDL hiện tại`,
            });
          } else if (!isScriptLocal && isRealSchemaTable) {
            // Register table name itself as valid qualifier (`SinhVien.MaSV`)
            registerAlias(tableLower, tableLower);
          }

          cursor++;
          // Check optional alias `[AS] alias`
          if (stmtTokens[cursor]?.upper === 'AS' && stmtTokens[cursor + 1]?.type === 'word') {
            if (!isScriptLocal && isRealSchemaTable) {
              const aliasTok = stmtTokens[cursor + 1];
              registerAlias(unquoteIdentifier(aliasTok).toLowerCase(), tableLower);
            }
            cursor += 2;
          } else if (
            stmtTokens[cursor]?.type === 'word' &&
            !isKeywordAfterTableName(stmtTokens[cursor].upper) &&
            stmtTokens[cursor].upper !== 'AS' &&
            stmtTokens[cursor].upper !== 'ON'
          ) {
            if (!isScriptLocal && isRealSchemaTable) {
              const aliasTok = stmtTokens[cursor];
              registerAlias(unquoteIdentifier(aliasTok).toLowerCase(), tableLower);
            }
            cursor++;
          }

          // Optional table hints e.g. WITH (NOLOCK)
          if (stmtTokens[cursor]?.upper === 'WITH' && stmtTokens[cursor + 1]?.value === '(') {
            let d = 1;
            cursor += 2;
            while (cursor < stmtTokens.length && d > 0) {
              if (stmtTokens[cursor].value === '(') d++;
              else if (stmtTokens[cursor].value === ')') d--;
              cursor++;
            }
          }

          if (tok.upper === 'FROM' && stmtTokens[cursor]?.value === ',') {
            cursor++;
            continue;
          }
          break;
        }
      }

      // Check alias.Column against resolved live schema columns
      if (aliasToTables.size > 0) {
        for (let i = 0; i < stmtTokens.length - 2; i++) {
          const qualTok = stmtTokens[i];
          const dotTok = stmtTokens[i + 1];
          const colTok = stmtTokens[i + 2];
          if (dotTok.value !== '.' || qualTok.type !== 'word') continue;
          if (colTok.value === '*') continue;
          if (colTok.type !== 'word') continue;

          // Skip `FROM dbo.Table` or `Table` after `FROM`/`JOIN`
          const prev = stmtTokens[i - 1];
          if (prev?.upper === 'FROM' || prev?.upper === 'JOIN' || prev?.upper === 'INTO' || prev?.upper === 'UPDATE') {
            continue;
          }

          const qualLower = unquoteIdentifier(qualTok).toLowerCase();
          if (qualLower === 'dbo' || qualLower === 'sys' || qualLower === 'inserted' || qualLower === 'deleted') {
            continue;
          }

          const resolvedTables = aliasToTables.get(qualLower);
          if (!resolvedTables || resolvedTables.size === 0) continue;

          const colNameRaw = unquoteIdentifier(colTok);
          const colLower = colNameRaw.toLowerCase();
          const candidateSchemaTables = Array.from(resolvedTables)
            .map((t) => schemaLookup.tableMap.get(t))
            .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
          if (candidateSchemaTables.length === 0) continue;

          const hasInAny = candidateSchemaTables.some((tbl) => tbl.columns.has(colLower));
          if (!hasInAny) {
            const primaryTbl = candidateSchemaTables[0];
            const suggestion = findClosestName(
              colNameRaw,
              Array.from(primaryTbl.columns.values())
            );
            foundStaticError = true;
            pushDiagnostic(diags, seen, {
              line: colTok.line,
              col: colTok.col,
              from: colTok.from,
              to: colTok.to,
              severity: 'error',
              source: 'Schema',
              message: suggestion
                ? `Cột '${colNameRaw}' không có trong bảng '${primaryTbl.displayName}' (ý bạn là '${suggestion}'?)`
                : `Cột '${colNameRaw}' không tồn tại trong bảng '${primaryTbl.displayName}'`,
            });
          }
        }
      }
    }
  }

  return foundStaticError;
}

/**
 * Find the best matching token inside a statement slice for a SQLite `near "foo": syntax error` message.
 */
function locateSqliteNearToken(
  stmtTokens: ScannedToken[],
  rawSqliteErr: string
): ScannedToken | null {
  const nearMatch = rawSqliteErr.match(/near\s+"([^"]+)"/i);
  if (!nearMatch) return null;
  const target = nearMatch[1];
  const targetUpper = target.toUpperCase();
  const match =
    stmtTokens.find((t) => t.raw === target || t.value === target || t.upper === targetUpper) ||
    null;
  return match;
}

/**
 * Split sqlText on standalone `GO` batch lines while preserving exact 0-based slice offsets
 * and 1-based starting line numbers so every token offset maps 1:1 to `sqlText`.
 */
function splitRawBatchesWithOffsets(sqlText: string): { text: string; offset: number; startLine: number }[] {
  const batches: { text: string; offset: number; startLine: number }[] = [];
  const lineStarts: number[] = [0];
  for (let i = 0; i < sqlText.length; i++) {
    if (sqlText[i] === '\n') lineStarts.push(i + 1);
  }

  let batchStartOffset = 0;
  let batchStartLine = 1;

  for (let lineIdx = 0; lineIdx < lineStarts.length; lineIdx++) {
    const start = lineStarts[lineIdx];
    const end =
      lineIdx + 1 < lineStarts.length ? lineStarts[lineIdx + 1] - 1 : sqlText.length;
    const rawLine = sqlText.slice(start, end);
    if (/^\s*GO(?:\s+\d+)?\s*(?:--.*)?$/i.test(rawLine)) {
      if (start > batchStartOffset) {
        batches.push({
          text: sqlText.slice(batchStartOffset, start),
          offset: batchStartOffset,
          startLine: batchStartLine,
        });
      }
      batchStartOffset =
        lineIdx + 1 < lineStarts.length ? lineStarts[lineIdx + 1] : sqlText.length;
      batchStartLine = lineIdx + 2;
    }
  }

  if (batchStartOffset < sqlText.length) {
    batches.push({
      text: sqlText.slice(batchStartOffset),
      offset: batchStartOffset,
      startLine: batchStartLine,
    });
  }

  return batches;
}

/**
 * Real-time T-SQL syntax, lexical, live schema, and non-mutating sql.js prepare() diagnostics.
 */
export function analyzeTSqlSyntax(
  sqlText: string,
  liveSchema: LiveTableInfo[],
  db?: Database | null,
  dbId: DatabaseId = 'QL_SinhVien'
): SqlDiagnostic[] {
  const diags: SqlDiagnostic[] = [];
  const seen = new Set<string>();

  if (!sqlText || !sqlText.trim()) return diags;

  const batches = splitRawBatchesWithOffsets(sqlText);
  const schemaLookup = buildSchemaLookup(liveSchema);

  // Scan every batch with exact 0-based offsets against sqlText
  const allScriptTokens: ScannedToken[] = [];
  const batchTokenSets: { tokens: ScannedToken[]; batchText: string; startLine: number }[] = [];

  for (const batch of batches) {
    const batchTokens = scanTSqlWithOffsets(
      batch.text,
      batch.offset,
      batch.startLine,
      diags,
      seen
    );
    allScriptTokens.push(...batchTokens);
    batchTokenSets.push({
      tokens: batchTokens,
      batchText: batch.text,
      startLine: batch.startLine,
    });
  }

  // Unbalanced parentheses check across each batch
  for (const batch of batchTokenSets) {
    const parenStack: ScannedToken[] = [];
    for (const tok of batch.tokens) {
      if (tok.value === '(') {
        parenStack.push(tok);
      } else if (tok.value === ')') {
        if (parenStack.length === 0) {
          pushDiagnostic(diags, seen, {
            line: tok.line,
            col: tok.col,
            from: tok.from,
            to: tok.to,
            severity: 'error',
            source: 'T-SQL',
            message: "Dư dấu đóng ngoặc ')' không có '(' tương ứng",
          });
        } else {
          parenStack.pop();
        }
      }
    }
    for (const unclosed of parenStack) {
      pushDiagnostic(diags, seen, {
        line: unclosed.line,
        col: unclosed.col,
        from: unclosed.from,
        to: unclosed.to,
        severity: 'error',
        source: 'T-SQL',
        message: "Thiếu dấu đóng ngoặc ')' tương ứng",
      });
    }
  }

  const scriptLocalObjects = collectScriptDefinedObjects(allScriptTokens);
  const hasLexicalOrParenError = diags.some((d) => d.severity === 'error');

  for (const batch of batchTokenSets) {
    const stmts = splitTokensIntoStatements(batch.tokens);
    let batchUsesVariablesOrLocalObjects = false;

    for (const stmtTokens of stmts) {
      if (stmtTokens.length === 0) continue;
      if (
        stmtTokens.some((t) => t.type === 'var' || t.type === 'temp') ||
        stmtTokens[0].upper === 'DECLARE' ||
        stmtTokens[0].upper === 'SET'
      ) {
        batchUsesVariablesOrLocalObjects = true;
      }

      const stmtStaticError = analyzeStatementTokens(
        stmtTokens,
        schemaLookup,
        scriptLocalObjects,
        diags,
        seen
      );

      // Dry-run non-mutating db.prepare() check only when no static errors already flagged on this statement
      if (
        db &&
        !hasLexicalOrParenError &&
        !stmtStaticError &&
        !batchUsesVariablesOrLocalObjects &&
        scriptLocalObjects.size === 0
      ) {
        const firstTok = stmtTokens[0];
        const lastTok = stmtTokens[stmtTokens.length - 1];
        const rawStmt = sqlText.slice(firstTok.from, lastTok.to);
        const isTSqlProcedural =
          /^(CREATE\s+(OR\s+ALTER\s+)?(PROC(EDURE)?|FUNCTION|TRIGGER)|EXEC(UTE)?)\b/i.test(
            rawStmt.trim()
          );
        if (rawStmt.trim() && !isTSqlProcedural) {
          const pre = preprocessTSqlStatement(rawStmt, dbId);
          if (pre.kind === 'sql' && pre.statements.length === 1) {
            try {
              const prepared = db.prepare(pre.statements[0]);
              prepared.free();
            } catch (err) {
              const rawMsg = err instanceof Error ? err.message : String(err);
              // Skip benign runtime-only conditions or disposed sql.js handles
              if (/already exists|out of memory|closed/i.test(rawMsg)) continue;
              const nearTok = locateSqliteNearToken(stmtTokens, rawMsg);
              const errTok = nearTok || firstTok;
              const friendly = formatSqlServerError(rawMsg, errTok.line);
              const cleanMsg = friendly.replace(/^Msg\s+\d+,\s+Level\s+\d+,\s+State\s+\d+,\s+Line\s+\d+\s*\n?/i, '').trim();
              pushDiagnostic(diags, seen, {
                line: errTok.line,
                col: errTok.col,
                from: errTok.from,
                to: errTok.to,
                severity: 'error',
                source: 'SQL Engine',
                message: cleanMsg || rawMsg,
              });
            }
          }
        }
      }
    }
  }

  return diags;
}

/**
 * Extract line-pinned diagnostics from SQL Server runtime execution console messages
 * (e.g. `Msg 102, Level 15, State 1, Line 4\n...`).
 */
export function extractRuntimeDiagnosticsFromMessages(
  messages: ConsoleMessage[],
  docText: string
): SqlDiagnostic[] {
  const diags: SqlDiagnostic[] = [];
  const seen = new Set<string>();
  const lineIndex = buildLineIndex(docText);

  for (const msg of messages) {
    if (msg.type !== 'error' && msg.type !== 'warning') continue;
    const lineMatch = msg.text.match(/(?:\bLine|Dòng)\s+(\d+)/i);
    if (!lineMatch) continue;
    const line = Math.max(1, parseInt(lineMatch[1], 10));
    const { from, to } = getOffsetForLine(lineIndex, line, 1, docText.length);
    const cleaned = msg.text
      .replace(/^Msg\s+\d+,\s+Level\s+\d+,\s+State\s+\d+,\s+Line\s+\d+\s*\n?/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) continue;

    pushDiagnostic(diags, seen, {
      line,
      col: 1,
      from,
      to,
      severity: msg.type === 'warning' ? 'warning' : 'error',
      source: 'Runtime',
      message: cleaned,
    });
  }

  return diags;
}
