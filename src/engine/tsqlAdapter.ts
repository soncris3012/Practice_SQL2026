import { DatabaseId } from '@/types';
import { getTextColumnsForDb } from '@/data/databases';

export interface Token {
  type:
    | 'ws'
    | 'comment'
    | 'nstring'
    | 'string'
    | 'bracket'
    | 'dquote'
    | 'var'
    | 'number'
    | 'word'
    | 'op'
    | 'punct';
  value: string;
  line: number;
}

export interface BatchChunk {
  sql: string;
  startLine: number;
}

export interface StatementChunk {
  sql: string;
  startLine: number;
}

/**
 * Tokenize T-SQL text while accurately tracking line numbers, comments,
 * Unicode N'...' literals, standard strings, and [bracketed] identifiers.
 */
export function tokenizeTSql(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  const len = input.length;

  while (i < len) {
    const ch = input[i];

    // Whitespace
    if (/\s/.test(ch)) {
      let j = i;
      while (j < len && /\s/.test(input[j])) {
        if (input[j] === '\n') line++;
        j++;
      }
      tokens.push({ type: 'ws', value: input.slice(i, j), line });
      i = j;
      continue;
    }

    // Single line comment --
    if (ch === '-' && input[i + 1] === '-') {
      const startLine = line;
      let j = i + 2;
      while (j < len && input[j] !== '\n') j++;
      tokens.push({ type: 'comment', value: input.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Multi-line comment /* ... */
    if (ch === '/' && input[i + 1] === '*') {
      const startLine = line;
      let j = i + 2;
      while (j < len && !(input[j] === '*' && input[j + 1] === '/')) {
        if (input[j] === '\n') line++;
        j++;
      }
      if (j < len) j += 2;
      tokens.push({ type: 'comment', value: input.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Unicode N'...' string literal
    if ((ch === 'N' || ch === 'n') && input[i + 1] === "'") {
      const startLine = line;
      let j = i + 2;
      while (j < len) {
        if (input[j] === '\n') line++;
        if (input[j] === "'" && input[j + 1] === "'") {
          j += 2;
          continue;
        }
        if (input[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ type: 'nstring', value: input.slice(i + 1, j), line: startLine });
      i = j;
      continue;
    }

    // Standard '...' string literal
    if (ch === "'") {
      const startLine = line;
      let j = i + 1;
      while (j < len) {
        if (input[j] === '\n') line++;
        if (input[j] === "'" && input[j + 1] === "'") {
          j += 2;
          continue;
        }
        if (input[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ type: 'string', value: input.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Bracket identifier [...]
    if (ch === '[') {
      const startLine = line;
      let j = i + 1;
      while (j < len && input[j] !== ']') {
        if (input[j] === '\n') line++;
        j++;
      }
      if (j < len) j++;
      tokens.push({ type: 'bracket', value: input.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Double quoted identifier "..."
    if (ch === '"') {
      const startLine = line;
      let j = i + 1;
      while (j < len && input[j] !== '"') {
        if (input[j] === '\n') line++;
        j++;
      }
      if (j < len) j++;
      tokens.push({ type: 'dquote', value: input.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Variable @var or @@var
    if (ch === '@') {
      let j = i + 1;
      if (input[j] === '@') j++;
      while (j < len && /[A-Za-z0-9_$]/.test(input[j])) j++;
      tokens.push({ type: 'var', value: input.slice(i, j), line });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[0-9.]/.test(input[j])) j++;
      tokens.push({ type: 'number', value: input.slice(i, j), line });
      i = j;
      continue;
    }

    // Identifier / Keyword
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[A-Za-z0-9_$]/.test(input[j])) j++;
      tokens.push({ type: 'word', value: input.slice(i, j), line });
      i = j;
      continue;
    }

    // Multi-char operators
    const two = input.slice(i, i + 2);
    if (['>=', '<=', '<>', '!=', '||', '+=', '-=', '*='].includes(two)) {
      tokens.push({ type: 'op', value: two, line });
      i += 2;
      continue;
    }

    // Single-char operators & punctuation
    if (['+', '-', '*', '/', '%', '=', '<', '>'].includes(ch)) {
      tokens.push({ type: 'op', value: ch, line });
      i++;
      continue;
    }

    tokens.push({ type: 'punct', value: ch, line });
    i++;
  }

  return tokens;
}

/**
 * Split T-SQL script by GO batch separators outside comments/strings.
 */
export function splitGoBatches(sqlText: string): BatchChunk[] {
  const lines = sqlText.split(/\r?\n/);
  const batches: BatchChunk[] = [];
  let currentLines: string[] = [];
  let batchStartLine = 1;
  let inBlockComment = false;

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    const trimmed = rawLine.trim();

    if (!inBlockComment && trimmed.startsWith('/*')) {
      if (!trimmed.includes('*/')) inBlockComment = true;
    } else if (inBlockComment && trimmed.includes('*/')) {
      inBlockComment = false;
    }

    const withoutInlineComment = trimmed.replace(/--.*$/, '').trim();
    if (!inBlockComment && /^GO\s*;?$/i.test(withoutInlineComment)) {
      const joined = currentLines.join('\n').trim();
      if (joined) {
        batches.push({ sql: joined, startLine: batchStartLine });
      }
      currentLines = [];
      batchStartLine = idx + 2;
      continue;
    }

    currentLines.push(rawLine);
  }

  const tail = currentLines.join('\n').trim();
  if (tail) {
    batches.push({ sql: tail, startLine: batchStartLine });
  }

  return batches;
}

/**
 * Split a batch into top-level executable statements respecting triggers/blocks,
 * strings, brackets, and parentheses.
 */
export function splitSqlStatements(batchSql: string, baseStartLine = 1): StatementChunk[] {
  const tokens = tokenizeTSql(batchSql);
  const statements: StatementChunk[] = [];
  let current: Token[] = [];
  let parenDepth = 0;
  let blockDepth = 0;

  const isNonBlank = (t: Token) => t.type !== 'ws' && t.type !== 'comment';

  const getNextNonBlank = (startIdx: number): Token | null => {
    for (let k = startIdx; k < tokens.length; k++) {
      if (isNonBlank(tokens[k])) return tokens[k];
    }
    return null;
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === 'punct' && t.value === '(') parenDepth++;
    if (t.type === 'punct' && t.value === ')') parenDepth = Math.max(0, parenDepth - 1);

    if (t.type === 'word' && parenDepth === 0) {
      const upper = t.value.toUpperCase();
      if (upper === 'BEGIN') {
        const nextTok = getNextNonBlank(i + 1);
        const nextUpper = nextTok?.value.toUpperCase();
        // BEGIN TRAN / BEGIN TRANSACTION / BEGIN; are NOT BEGIN...END blocks
        const isTxnStart =
          !nextTok ||
          nextUpper === 'TRAN' ||
          nextUpper === 'TRANSACTION' ||
          nextTok.value === ';';
        if (!isTxnStart) {
          blockDepth++;
        }
      } else if (upper === 'CASE') {
        blockDepth++;
      } else if (upper === 'END') {
        blockDepth = Math.max(0, blockDepth - 1);
      }
    }

    if (t.type === 'punct' && t.value === ';' && parenDepth === 0 && blockDepth === 0) {
      const stmtText = rawTokensToString(current).trim();
      const firstMeaningful = current.find(isNonBlank);
      if (stmtText && firstMeaningful) {
        statements.push({
          sql: stmtText,
          startLine: baseStartLine + firstMeaningful.line - 1,
        });
      }
      current = [];
      continue;
    }

    current.push(t);
  }

  const remaining = rawTokensToString(current).trim();
  const firstRemaining = current.find(isNonBlank);
  if (remaining && firstRemaining) {
    statements.push({
      sql: remaining,
      startLine: baseStartLine + firstRemaining.line - 1,
    });
  }

  return statements;
}

function rawTokensToString(tokens: Token[]): string {
  return tokens
    .map((t) => (t.type === 'nstring' ? `N${t.value}` : t.value))
    .join('');
}

function tokensToString(tokens: Token[]): string {
  return tokens
    .map((t) => {
      if (t.type === 'nstring') return t.value;
      if (t.type === 'bracket') return `"${t.value.slice(1, -1)}"`;
      return t.value;
    })
    .join('');
}

function nextSignificantIndex(tokens: Token[], fromIdx: number): number {
  for (let i = fromIdx; i < tokens.length; i++) {
    if (tokens[i].type !== 'ws' && tokens[i].type !== 'comment') return i;
  }
  return -1;
}

function prevSignificantIndex(tokens: Token[], fromIdx: number): number {
  for (let i = fromIdx; i >= 0; i--) {
    if (tokens[i].type !== 'ws' && tokens[i].type !== 'comment') return i;
  }
  return -1;
}

const STRING_RETURNING_FUNCTIONS = new Set([
  'CONCAT',
  'LEFT',
  'RIGHT',
  'SUBSTRING',
  'SUBSTR',
  'UPPER',
  'LOWER',
  'TRIM',
  'LTRIM',
  'RTRIM',
  'REVERSE',
  'REPLICATE',
  'SPACE',
  'DATENAME',
  'REPLACE',
  'FORMAT',
  'STR',
]);

/**
 * Splits a function call's inner tokens by top-level commas.
 */
function splitCallArgs(innerTokens: Token[]): Token[][] {
  const args: Token[][] = [];
  let cur: Token[] = [];
  let depth = 0;

  for (const t of innerTokens) {
    if (t.type === 'punct' && t.value === '(') depth++;
    if (t.type === 'punct' && t.value === ')') depth = Math.max(0, depth - 1);
    if (t.type === 'punct' && t.value === ',' && depth === 0) {
      args.push(cur);
      cur = [];
      continue;
    }
    cur.push(t);
  }
  if (cur.length > 0) args.push(cur);
  return args;
}

/**
 * Find matching closing paren index starting from '(' index.
 */
function findMatchingParen(tokens: Token[], openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < tokens.length; i++) {
    if (tokens[i].type === 'punct' && tokens[i].value === '(') depth++;
    else if (tokens[i].type === 'punct' && tokens[i].value === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Rewrite T-SQL functions (ISNULL, CONCAT, DATEDIFF, DATEADD, DATEPART, DATENAME,
 * CHARINDEX, CONVERT, TRY_CAST, TRY_CONVERT) at token level recursively.
 */
function rewriteFunctions(tokens: Token[]): Token[] {
  const out: Token[] = [];
  let i = 0;

  while (i < tokens.length) {
    const t = tokens[i];

    // Convert [dbo].[Table] or dbo.Table -> "Table" / Table
    if (
      (t.type === 'word' && t.value.toLowerCase() === 'dbo') ||
      (t.type === 'bracket' && t.value.toLowerCase() === '[dbo]') ||
      (t.type === 'dquote' && t.value.toLowerCase() === '"dbo"')
    ) {
      const dotIdx = nextSignificantIndex(tokens, i + 1);
      if (dotIdx !== -1 && tokens[dotIdx].type === 'punct' && tokens[dotIdx].value === '.') {
        i = dotIdx + 1;
        continue;
      }
    }

    if (t.type === 'word') {
      const upper = t.value.toUpperCase();
      const openIdx = nextSignificantIndex(tokens, i + 1);

      if (openIdx !== -1 && tokens[openIdx].type === 'punct' && tokens[openIdx].value === '(') {
        const closeIdx = findMatchingParen(tokens, openIdx);
        if (closeIdx !== -1) {
          const inner = rewriteFunctions(tokens.slice(openIdx + 1, closeIdx));
          const args = splitCallArgs(inner);

          if (upper === 'ISNULL') {
            out.push({ ...t, value: 'IFNULL' });
            out.push({ type: 'punct', value: '(', line: t.line });
            out.push(...inner);
            out.push({ type: 'punct', value: ')', line: t.line });
            i = closeIdx + 1;
            continue;
          }

          if (upper === 'CONCAT') {
            out.push({ type: 'punct', value: '(', line: t.line });
            args.forEach((arg, idx) => {
              if (idx > 0) out.push({ type: 'op', value: '||', line: t.line });
              const exprStr = tokensToString(arg).trim();
              out.push({
                type: 'word',
                value: `COALESCE(CAST(${exprStr} AS TEXT), '')`,
                line: t.line,
              });
            });
            out.push({ type: 'punct', value: ')', line: t.line });
            i = closeIdx + 1;
            continue;
          }

          if (
            (upper === 'DATEDIFF' ||
              upper === 'DATEADD' ||
              upper === 'DATEPART' ||
              upper === 'DATENAME') &&
            args.length >= 2
          ) {
            const firstArgClean = tokensToString(args[0]).trim().replace(/^["'\[]|["'\]]$/g, '');
            const fnName = `TSQL_${upper}`;
            out.push({ type: 'word', value: fnName, line: t.line });
            out.push({ type: 'punct', value: '(', line: t.line });
            out.push({ type: 'string', value: `'${firstArgClean.toLowerCase()}'`, line: t.line });
            for (let a = 1; a < args.length; a++) {
              out.push({ type: 'punct', value: ',', line: t.line });
              out.push(...args[a]);
            }
            out.push({ type: 'punct', value: ')', line: t.line });
            i = closeIdx + 1;
            continue;
          }

          if (upper === 'CHARINDEX' && args.length >= 3) {
            out.push({ type: 'word', value: 'TSQL_CHARINDEX3', line: t.line });
            out.push({ type: 'punct', value: '(', line: t.line });
            out.push(...inner);
            out.push({ type: 'punct', value: ')', line: t.line });
            i = closeIdx + 1;
            continue;
          }

          if ((upper === 'CONVERT' || upper === 'TRY_CONVERT') && args.length >= 2) {
            const targetType = normalizeTypeString(tokensToString(args[0]).trim());
            const exprTokens = args[1];
            const styleStr = args[2] ? tokensToString(args[2]).trim() : '';

            if (styleStr && /varchar|text|char/i.test(targetType)) {
              out.push({ type: 'word', value: 'TSQL_CONVERT_DATE', line: t.line });
              out.push({ type: 'punct', value: '(', line: t.line });
              out.push(...exprTokens);
              out.push({ type: 'punct', value: ',', line: t.line });
              out.push({ type: 'number', value: styleStr, line: t.line });
              out.push({ type: 'punct', value: ')', line: t.line });
            } else {
              out.push({ type: 'word', value: 'CAST', line: t.line });
              out.push({ type: 'punct', value: '(', line: t.line });
              out.push(...exprTokens);
              out.push({ type: 'ws', value: ' ', line: t.line });
              out.push({ type: 'word', value: 'AS', line: t.line });
              out.push({ type: 'ws', value: ' ', line: t.line });
              out.push({ type: 'word', value: targetType, line: t.line });
              out.push({ type: 'punct', value: ')', line: t.line });
            }
            i = closeIdx + 1;
            continue;
          }

          if (upper === 'TRY_CAST') {
            out.push({ ...t, value: 'CAST' });
            out.push({ type: 'punct', value: '(', line: t.line });
            out.push(...inner);
            out.push({ type: 'punct', value: ')', line: t.line });
            i = closeIdx + 1;
            continue;
          }
        }
      }
    }

    out.push(t);
    i++;
  }

  return out;
}

function normalizeTypeString(typeRaw: string): string {
  const upper = typeRaw.trim().toUpperCase();
  if (/^NVARCHAR\s*\(\s*MAX\s*\)$/.test(upper) || /^VARCHAR\s*\(\s*MAX\s*\)$/.test(upper) || upper === 'NTEXT') {
    return 'TEXT';
  }
  if (/^NVARCHAR/.test(upper)) return upper.replace(/^NVARCHAR/, 'VARCHAR');
  if (/^NCHAR/.test(upper)) return upper.replace(/^NCHAR/, 'CHAR');
  if (upper === 'BIT' || upper === 'TINYINT' || upper === 'SMALLINT' || upper === 'BIGINT') return 'INTEGER';
  if (upper === 'DATETIME2' || upper === 'SMALLDATETIME') return 'DATETIME';
  if (upper === 'MONEY' || upper === 'SMALLMONEY') return 'DECIMAL(18,2)';
  if (upper === 'UNIQUEIDENTIFIER') return 'TEXT';
  return typeRaw.trim();
}

/**
 * Rewrite SELECT [DISTINCT|ALL] TOP (N) ... into SELECT [DISTINCT|ALL] ... LIMIT N
 * for each SELECT block (including subqueries inside parens).
 */
function rewriteSelectTop(tokens: Token[]): Token[] {
  const res: Token[] = [];
  let i = 0;

  while (i < tokens.length) {
    const t = tokens[i];

    // Check nested parenthesized expressions recursively
    if (t.type === 'punct' && t.value === '(') {
      const closeIdx = findMatchingParen(tokens, i);
      if (closeIdx !== -1) {
        res.push(t);
        res.push(...rewriteSelectTop(tokens.slice(i + 1, closeIdx)));
        res.push(tokens[closeIdx]);
        i = closeIdx + 1;
        continue;
      }
    }

    if (t.type === 'word' && t.value.toUpperCase() === 'SELECT') {
      let cursor = nextSignificantIndex(tokens, i + 1);
      let pushedEnd = i; // index of last token pushed into res so far if TOP applies

      // Optional DISTINCT / ALL
      if (
        cursor !== -1 &&
        tokens[cursor].type === 'word' &&
        (tokens[cursor].value.toUpperCase() === 'DISTINCT' ||
          tokens[cursor].value.toUpperCase() === 'ALL')
      ) {
        pushedEnd = cursor;
        cursor = nextSignificantIndex(tokens, cursor + 1);
      }

      if (cursor !== -1 && tokens[cursor].type === 'word' && tokens[cursor].value.toUpperCase() === 'TOP') {
        for (let k = i; k <= pushedEnd; k++) res.push(tokens[k]);
        let countStart = nextSignificantIndex(tokens, cursor + 1);
        let topLimitValue = '';
        let afterTopIdx = countStart;

        if (countStart !== -1 && tokens[countStart].type === 'punct' && tokens[countStart].value === '(') {
          const closeTop = findMatchingParen(tokens, countStart);
          if (closeTop !== -1) {
            topLimitValue = tokensToString(tokens.slice(countStart + 1, closeTop)).trim();
            afterTopIdx = closeTop + 1;
          }
        } else if (countStart !== -1 && tokens[countStart].type === 'number') {
          topLimitValue = tokens[countStart].value;
          afterTopIdx = countStart + 1;
        }

        // Skip optional PERCENT if present
        const maybePercent = nextSignificantIndex(tokens, afterTopIdx);
        if (
          maybePercent !== -1 &&
          tokens[maybePercent].type === 'word' &&
          tokens[maybePercent].value.toUpperCase() === 'PERCENT'
        ) {
          afterTopIdx = maybePercent + 1;
        }

        if (topLimitValue) {
          // Scan rest of this SELECT clause at depth 0 until end of tokens or UNION/EXCEPT/INTERSECT
          let j = afterTopIdx;
          let depth = 0;
          let hasLimitAlready = false;
          while (j < tokens.length) {
            const curTok = tokens[j];
            if (curTok.type === 'punct' && curTok.value === '(') depth++;
            else if (curTok.type === 'punct' && curTok.value === ')') depth = Math.max(0, depth - 1);
            else if (depth === 0 && curTok.type === 'punct' && curTok.value === ';') break;
            else if (depth === 0 && curTok.type === 'word') {
              const up = curTok.value.toUpperCase();
              if (up === 'UNION' || up === 'EXCEPT' || up === 'INTERSECT') break;
              if (up === 'LIMIT') hasLimitAlready = true;
            }
            j++;
          }

          const bodyTokens = rewriteSelectTop(tokens.slice(afterTopIdx, j));
          res.push(...bodyTokens);
          if (!hasLimitAlready) {
            res.push({ type: 'ws', value: ' ', line: t.line });
            res.push({ type: 'word', value: 'LIMIT', line: t.line });
            res.push({ type: 'ws', value: ' ', line: t.line });
            res.push({ type: 'number', value: topLimitValue, line: t.line });
          }
          i = j;
          continue;
        }
      }
    }

    res.push(t);
    i++;
  }

  return res;
}

/**
 * Rewrite '+' string concatenation to '||' when adjacent operands are string literals,
 * string functions, or known text columns from the active DB.
 */
function rewriteStringConcatPlus(tokens: Token[], textColumns: Set<string>): Token[] {
  const out = [...tokens];

  const isStringTermAtLeft = (plusIdx: number): boolean => {
    const prev = prevSignificantIndex(out, plusIdx - 1);
    if (prev === -1) return false;
    const tok = out[prev];

    if (tok.type === 'string' || tok.type === 'nstring') return true;
    if (tok.type === 'word' || tok.type === 'bracket' || tok.type === 'dquote') {
      const clean = tok.value.replace(/^["\[]|["\]]$/g, '').toLowerCase();
      if (textColumns.has(clean)) return true;
    }
    if (tok.type === 'punct' && tok.value === ')') {
      // Trace backwards to opening paren and check function name
      let depth = 0;
      let k = prev;
      while (k >= 0) {
        if (out[k].type === 'punct' && out[k].value === ')') depth++;
        else if (out[k].type === 'punct' && out[k].value === '(') {
          depth--;
          if (depth === 0) break;
        }
        k--;
      }
      if (k > 0) {
        const fnIdx = prevSignificantIndex(out, k - 1);
        if (fnIdx !== -1 && out[fnIdx].type === 'word') {
          const fnUpper = out[fnIdx].value.toUpperCase();
          if (STRING_RETURNING_FUNCTIONS.has(fnUpper)) return true;
          if (fnUpper === 'CAST' || fnUpper === 'CONVERT') {
            const inside = tokensToString(out.slice(k + 1, prev)).toUpperCase();
            if (/VARCHAR|CHAR|TEXT/.test(inside)) return true;
          }
        }
        // Recurse inside paren if it had || or string
        const inner = out.slice(k + 1, prev);
        if (inner.some((x) => x.type === 'op' && x.value === '||')) return true;
      }
    }
    return false;
  };

  const isStringTermAtRight = (plusIdx: number): boolean => {
    const next = nextSignificantIndex(out, plusIdx + 1);
    if (next === -1) return false;
    const tok = out[next];
    if (tok.type === 'string' || tok.type === 'nstring') return true;
    if (tok.type === 'word' || tok.type === 'bracket' || tok.type === 'dquote') {
      const clean = tok.value.replace(/^["\[]|["\]]$/g, '').toLowerCase();
      // check if function call
      const afterWord = nextSignificantIndex(out, next + 1);
      if (afterWord !== -1 && out[afterWord].type === 'punct' && out[afterWord].value === '(') {
        const fnUpper = tok.value.toUpperCase();
        if (STRING_RETURNING_FUNCTIONS.has(fnUpper)) return true;
        if (fnUpper === 'CAST') {
          const closeIdx = findMatchingParen(out, afterWord);
          if (closeIdx !== -1) {
            const inside = tokensToString(out.slice(afterWord + 1, closeIdx)).toUpperCase();
            if (/VARCHAR|CHAR|TEXT/.test(inside)) return true;
          }
        }
        return false;
      }
      if (textColumns.has(clean)) return true;
    }
    // check dotted qualifier alias.ColumnName
    const dotIdx = nextSignificantIndex(out, next + 1);
    if (dotIdx !== -1 && out[dotIdx].type === 'punct' && out[dotIdx].value === '.') {
      const colIdx = nextSignificantIndex(out, dotIdx + 1);
      if (colIdx !== -1) {
        const colName = out[colIdx].value.replace(/^["\[]|["\]]$/g, '').toLowerCase();
        if (textColumns.has(colName)) return true;
      }
    }
    return false;
  };

  // Multi-pass so chains like (MaSV + ' - ' + HoTen) propagate across all '+'
  let changed = true;
  let guard = 0;
  while (changed && guard < 10) {
    changed = false;
    guard++;
    for (let i = 0; i < out.length; i++) {
      if (out[i].type === 'op' && out[i].value === '+') {
        const leftPrev = prevSignificantIndex(out, i - 1);
        const rightNext = nextSignificantIndex(out, i + 1);
        const prevIsConcatOp = leftPrev !== -1 && out[leftPrev].type === 'op';
        // Avoid unary '+'
        if (leftPrev === -1 || (prevIsConcatOp && out[leftPrev].value !== ')')) continue;
        if (rightNext === -1) continue;

        if (isStringTermAtLeft(i) || isStringTermAtRight(i)) {
          out[i] = { ...out[i], value: '||' };
          changed = true;
        }
      }
    }
  }

  return out;
}

/**
 * Rewrite T-SQL DDL column types, IDENTITY, DEFAULT GETDATE(), SELECT...INTO,
 * TRUNCATE TABLE, CREATE OR ALTER VIEW, and transactions.
 */
export function preprocessTSqlStatement(
  rawSql: string,
  dbId: DatabaseId
): {
  kind: 'sql' | 'print' | 'use' | 'declare' | 'set' | 'unsupported';
  statements: string[];
  targetDb?: DatabaseId;
  unsupportedReason?: string;
} {
  const trimmed = rawSql.trim();
  const textColumns = getTextColumnsForDb(dbId);

  // USE <Database>
  const useMatch = trimmed.match(/^USE\s+\[?([A-Za-z0-9_]+)\]?;?$/i);
  if (useMatch) {
    const dbRaw = useMatch[1].toLowerCase();
    let targetDb: DatabaseId | undefined;
    if (dbRaw === 'ql_sinhvien' || dbRaw === 'qlsv') targetDb = 'QL_SinhVien';
    else if (dbRaw === 'ql_banhang' || dbRaw === 'qlbh') targetDb = 'QL_BanHang';
    else if (dbRaw === 'ql_nhansu' || dbRaw === 'qlda') targetDb = 'QL_NhanSu';
    else if (dbRaw === 'ql_thuvien' || dbRaw === 'qltv') targetDb = 'QL_ThuVien';
    return { kind: 'use', statements: [], targetDb };
  }

  // PRINT <expr>
  if (/^PRINT\b/i.test(trimmed)) {
    const expr = trimmed.replace(/^PRINT\b/i, '').trim();
    const tokExpr = rewriteStringConcatPlus(rewriteFunctions(tokenizeTSql(expr)), textColumns);
    return {
      kind: 'print',
      statements: [`SELECT (${tokensToString(tokExpr)}) AS __TSQL_PRINT__`],
    };
  }

  // DECLARE @var ...
  if (/^DECLARE\b/i.test(trimmed)) {
    return { kind: 'declare', statements: [trimmed] };
  }

  // SET NOCOUNT / SET @var = ...
  if (/^SET\s+NOCOUNT\b/i.test(trimmed)) {
    return { kind: 'sql', statements: [] };
  }
  if (/^SET\s+@/i.test(trimmed)) {
    return { kind: 'set', statements: [trimmed] };
  }

  // Token pipeline (CREATE PROC / FUNCTION / TRIGGER are handled in tsqlProcedural before this)
  let tokens = tokenizeTSql(trimmed);
  tokens = rewriteFunctions(tokens);
  tokens = rewriteSelectTop(tokens);
  tokens = rewriteStringConcatPlus(tokens, textColumns);

  let sqlStr = tokensToString(tokens).trim();

  // Transaction shorthands
  sqlStr = sqlStr
    .replace(/\bBEGIN\s+TRAN(SACTION)?\b/gi, 'BEGIN TRANSACTION')
    .replace(/\bCOMMIT\s+TRAN(SACTION)?\b/gi, 'COMMIT')
    .replace(/\bROLLBACK\s+TRAN(SACTION)?\b/gi, 'ROLLBACK')
    .replace(/\bSAVE\s+TRAN(SACTION)?\b/gi, 'SAVEPOINT');

  // TRUNCATE TABLE X -> DELETE FROM X
  sqlStr = sqlStr.replace(/^\s*TRUNCATE\s+TABLE\s+(.+)$/i, 'DELETE FROM $1');

  // CREATE OR ALTER VIEW V AS ... -> DROP VIEW IF EXISTS V; CREATE VIEW V AS ...
  const viewMatch = sqlStr.match(/^\s*CREATE\s+OR\s+ALTER\s+VIEW\s+("?[A-Za-z0-9_]+"?)\s+AS\s+([\s\S]+)$/i);
  if (viewMatch) {
    return {
      kind: 'sql',
      statements: [
        `DROP VIEW IF EXISTS ${viewMatch[1]}`,
        `CREATE VIEW ${viewMatch[1]} AS ${viewMatch[2]}`,
      ],
    };
  }

  // SELECT ... INTO NewTable FROM ... -> CREATE TABLE NewTable AS SELECT ... FROM ...
  if (/^\s*SELECT\b/i.test(sqlStr)) {
    const intoMatch = sqlStr.match(
      /^\s*(SELECT[\s\S]+?)\s+INTO\s+("?[A-Za-z0-9_]+"?)\s+(FROM\b[\s\S]+)$/i
    );
    if (intoMatch && !/\bINSERT\b/i.test(intoMatch[1])) {
      sqlStr = `CREATE TABLE ${intoMatch[2]} AS ${intoMatch[1]} ${intoMatch[3]}`;
    }
  }

  // DDL column normalizations (CREATE TABLE / ALTER TABLE)
  if (/^\s*(CREATE|ALTER)\s+TABLE\b/i.test(sqlStr)) {
    sqlStr = sqlStr
      // INT IDENTITY(1,1) [CONSTRAINT PK_x] PRIMARY KEY -> INTEGER [CONSTRAINT PK_x] PRIMARY KEY AUTOINCREMENT
      .replace(
        /\b(?:INT|INTEGER|BIGINT|SMALLINT|TINYINT)\s+IDENTITY\s*(?:\(\s*\d+\s*,\s*\d+\s*\))?\s+((?:CONSTRAINT\s+[A-Za-z0-9_"\[\]]+\s+)?)PRIMARY\s+KEY\b/gi,
        'INTEGER $1PRIMARY KEY AUTOINCREMENT'
      )
      // INT [CONSTRAINT PK_x] PRIMARY KEY IDENTITY(1,1) -> INTEGER [CONSTRAINT PK_x] PRIMARY KEY AUTOINCREMENT
      .replace(
        /\b(?:INT|INTEGER|BIGINT|SMALLINT|TINYINT)\s+((?:CONSTRAINT\s+[A-Za-z0-9_"\[\]]+\s+)?)PRIMARY\s+KEY\s+IDENTITY\s*(?:\(\s*\d+\s*,\s*\d+\s*\))?/gi,
        'INTEGER $1PRIMARY KEY AUTOINCREMENT'
      )
      // Remaining standalone IDENTITY(1,1)
      .replace(/\bIDENTITY\s*(?:\(\s*\d+\s*,\s*\d+\s*\))?/gi, 'AUTOINCREMENT')
      // Types
      .replace(/\bNVARCHAR\s*\(\s*MAX\s*\)/gi, 'TEXT')
      .replace(/\bVARCHAR\s*\(\s*MAX\s*\)/gi, 'TEXT')
      .replace(/\bNVARCHAR\b/gi, 'VARCHAR')
      .replace(/\bNCHAR\b/gi, 'CHAR')
      .replace(/\bNTEXT\b/gi, 'TEXT')
      .replace(/\bBIT\b/gi, 'INTEGER')
      .replace(/\bDATETIME2?\b/gi, 'DATETIME')
      .replace(/\bSMALLDATETIME\b/gi, 'DATETIME')
      .replace(/\bMONEY\b/gi, 'DECIMAL(18,2)')
      .replace(/\bUNIQUEIDENTIFIER\b/gi, 'TEXT')
      // DEFAULT (GETDATE()) / DEFAULT GETDATE()
      .replace(/\bDEFAULT\s*\(\s*GETDATE\s*\(\s*\)\s*\)/gi, 'DEFAULT CURRENT_TIMESTAMP')
      .replace(/\bDEFAULT\s+GETDATE\s*\(\s*\)/gi, 'DEFAULT CURRENT_TIMESTAMP');
  }

  // CREATE [UNIQUE] [CLUSTERED | NONCLUSTERED] INDEX ... [INCLUDE (...)] [WITH (...)] [ON [PRIMARY]]
  if (/^\s*CREATE\s+(UNIQUE\s+)?((NON)?CLUSTERED\s+)?INDEX\b/i.test(sqlStr)) {
    sqlStr = sqlStr
      .replace(/\b(?:NON)?CLUSTERED\s+/i, '')
      .replace(/\s+INCLUDE\s*\([^)]*\)/i, '')
      .replace(/\s+WITH\s*\([^)]*\)/i, '')
      .replace(/\s+ON\s+["\[]?PRIMARY["\]]?\s*;?\s*$/i, '');
  }

  // ALTER TABLE X ADD Col Type (strip unnecessary CONSTRAINT? No, SQLite supports ADD COLUMN)
  sqlStr = sqlStr.replace(
    /^(\s*ALTER\s+TABLE\s+\S+\s+ADD)\s+(?!COLUMN\b|CONSTRAINT\b)([A-Za-z0-9_"]+)/i,
    '$1 COLUMN $2'
  );

  return { kind: 'sql', statements: [sqlStr] };
}

/**
 * Register SQL Server built-in scalar functions on a sql.js Database instance.
 */
export function registerTSqlFunctions(db: any): void {
  const pad = (n: number) => String(n).padStart(2, '0');

  const nowStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };

  db.create_function('GETDATE', () => nowStr());
  db.create_function('SYSDATETIME', () => nowStr());

  db.create_function('LEN', (v: any) => (v === null || v === undefined ? null : String(v).length));

  const parseDate = (v: any): Date | null => {
    if (v === null || v === undefined) return null;
    const str = String(v).trim();
    const d = new Date(str.includes('T') ? str : str.replace(' ', 'T'));
    return isNaN(d.getTime()) ? null : d;
  };

  db.create_function('YEAR', (v: any) => {
    const d = parseDate(v);
    return d ? d.getFullYear() : null;
  });

  db.create_function('MONTH', (v: any) => {
    const d = parseDate(v);
    return d ? d.getMonth() + 1 : null;
  });

  db.create_function('DAY', (v: any) => {
    const d = parseDate(v);
    return d ? d.getDate() : null;
  });

  db.create_function('TSQL_DATEDIFF', (part: any, start: any, end: any) => {
    const d1 = parseDate(start);
    const d2 = parseDate(end);
    if (!d1 || !d2 || !part) return null;
    const p = String(part).toLowerCase();
    if (p === 'year' || p === 'yy' || p === 'yyyy') {
      return d2.getFullYear() - d1.getFullYear();
    }
    if (p === 'quarter' || p === 'qq' || p === 'q') {
      return (
        (d2.getFullYear() - d1.getFullYear()) * 4 +
        (Math.floor(d2.getMonth() / 3) - Math.floor(d1.getMonth() / 3))
      );
    }
    if (p === 'month' || p === 'mm' || p === 'm') {
      return (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
    }
    if (p === 'day' || p === 'dd' || p === 'd' || p === 'dayofyear' || p === 'dy') {
      const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
      const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
      return Math.floor((utc2 - utc1) / 86400000);
    }
    if (p === 'week' || p === 'wk' || p === 'ww') {
      const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
      const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
      return Math.floor((utc2 - utc1) / (86400000 * 7));
    }
    if (p === 'hour' || p === 'hh') {
      return Math.floor((d2.getTime() - d1.getTime()) / 3600000);
    }
    if (p === 'minute' || p === 'mi' || p === 'n') {
      return Math.floor((d2.getTime() - d1.getTime()) / 60000);
    }
    if (p === 'second' || p === 'ss' || p === 's') {
      return Math.floor((d2.getTime() - d1.getTime()) / 1000);
    }
    return null;
  });

  db.create_function('TSQL_DATEADD', (part: any, num: any, dt: any) => {
    const d = parseDate(dt);
    const delta = Number(num);
    if (!d || isNaN(delta) || !part) return null;
    const p = String(part).toLowerCase();
    const out = new Date(d.getTime());
    if (p === 'year' || p === 'yy' || p === 'yyyy') out.setFullYear(out.getFullYear() + delta);
    else if (p === 'month' || p === 'mm' || p === 'm') out.setMonth(out.getMonth() + delta);
    else if (p === 'day' || p === 'dd' || p === 'd') out.setDate(out.getDate() + delta);
    else if (p === 'week' || p === 'wk' || p === 'ww') out.setDate(out.getDate() + delta * 7);
    else if (p === 'hour' || p === 'hh') out.setHours(out.getHours() + delta);
    else if (p === 'minute' || p === 'mi' || p === 'n') out.setMinutes(out.getMinutes() + delta);
    else if (p === 'second' || p === 'ss' || p === 's') out.setSeconds(out.getSeconds() + delta);

    const hasTime = String(dt).includes(':');
    const datePart = `${out.getFullYear()}-${pad(out.getMonth() + 1)}-${pad(out.getDate())}`;
    if (!hasTime && ['year', 'yy', 'yyyy', 'month', 'mm', 'm', 'day', 'dd', 'd', 'week', 'wk', 'ww'].includes(p)) {
      return datePart;
    }
    return `${datePart} ${pad(out.getHours())}:${pad(out.getMinutes())}:${pad(out.getSeconds())}`;
  });

  db.create_function('TSQL_DATEPART', (part: any, dt: any) => {
    const d = parseDate(dt);
    if (!d || !part) return null;
    const p = String(part).toLowerCase();
    if (p === 'year' || p === 'yy' || p === 'yyyy') return d.getFullYear();
    if (p === 'quarter' || p === 'qq' || p === 'q') return Math.floor(d.getMonth() / 3) + 1;
    if (p === 'month' || p === 'mm' || p === 'm') return d.getMonth() + 1;
    if (p === 'day' || p === 'dd' || p === 'd') return d.getDate();
    if (p === 'weekday' || p === 'dw') return d.getDay() + 1;
    if (p === 'hour' || p === 'hh') return d.getHours();
    if (p === 'minute' || p === 'mi' || p === 'n') return d.getMinutes();
    if (p === 'second' || p === 'ss' || p === 's') return d.getSeconds();
    return null;
  });

  db.create_function('TSQL_DATENAME', (part: any, dt: any) => {
    const d = parseDate(dt);
    if (!d || !part) return null;
    const p = String(part).toLowerCase();
    if (p === 'year' || p === 'yy' || p === 'yyyy') return String(d.getFullYear());
    if (p === 'month' || p === 'mm' || p === 'm') {
      return `Tháng ${d.getMonth() + 1}`;
    }
    if (p === 'weekday' || p === 'dw') {
      const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
      return days[d.getDay()];
    }
    return String(d.getDate());
  });

  db.create_function('TSQL_CONVERT_DATE', (dt: any, style: any) => {
    const d = parseDate(dt);
    if (!d) return dt === null ? null : String(dt);
    const st = Number(style);
    if (st === 103) return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    if (st === 101) return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}`;
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });

  db.create_function('CHARINDEX', (sub: any, str: any) => {
    if (sub === null || str === null) return null;
    const pos = String(str).toLowerCase().indexOf(String(sub).toLowerCase());
    return pos === -1 ? 0 : pos + 1;
  });

  db.create_function('TSQL_CHARINDEX3', (sub: any, str: any, start: any) => {
    if (sub === null || str === null || start === null) return null;
    const from = Math.max(0, Number(start) - 1);
    const pos = String(str).toLowerCase().indexOf(String(sub).toLowerCase(), from);
    return pos === -1 ? 0 : pos + 1;
  });

  db.create_function('LEFT', (str: any, n: any) => {
    if (str === null || n === null) return null;
    return String(str).slice(0, Math.max(0, Number(n)));
  });

  db.create_function('RIGHT', (str: any, n: any) => {
    if (str === null || n === null) return null;
    const s = String(str);
    const len = Math.max(0, Number(n));
    return len === 0 ? '' : s.slice(-len);
  });

  db.create_function('SUBSTRING', (str: any, start: any, length: any) => {
    if (str === null || start === null || length === null) return null;
    const s = String(str);
    const idx = Math.max(0, Number(start) - 1);
    return s.slice(idx, idx + Math.max(0, Number(length)));
  });

  db.create_function('REPLICATE', (str: any, count: any) => {
    if (str === null || count === null) return null;
    return String(str).repeat(Math.max(0, Math.min(1000, Number(count))));
  });

  db.create_function('SPACE', (count: any) => {
    if (count === null) return null;
    return ' '.repeat(Math.max(0, Math.min(1000, Number(count))));
  });

  db.create_function('REVERSE', (str: any) => {
    if (str === null) return null;
    return String(str).split('').reverse().join('');
  });

  db.create_function('CEILING', (x: any) => (x === null ? null : Math.ceil(Number(x))));
  db.create_function('FLOOR', (x: any) => (x === null ? null : Math.floor(Number(x))));
  db.create_function('POWER', (x: any, y: any) => (x === null || y === null ? null : Math.pow(Number(x), Number(y))));
  db.create_function('SQRT', (x: any) => (x === null ? null : Math.sqrt(Number(x))));
  db.create_function('SQUARE', (x: any) => (x === null ? null : Number(x) * Number(x)));
  db.create_function('PI', () => Math.PI);
  db.create_function('ISNUMERIC', (x: any) => (x !== null && x !== '' && !isNaN(Number(x)) ? 1 : 0));
  db.create_function('NEWID', () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID().toUpperCase();
    return 'XXXXXXXX-XXXX-4XXX-YXXX-XXXXXXXXXXXX'.replace(/[XY]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'X' ? r : (r & 0x3) | 0x8;
      return v.toString(16).toUpperCase();
    });
  });
}

/**
 * Format SQLite execution error messages into structured Microsoft SQL Server messages.
 */
export function formatSqlServerError(sqliteErr: string, line = 1): string {
  const msg = sqliteErr || 'Unknown SQL error';

  const noTable = msg.match(/no such table:\s*([^\s;]+)/i);
  if (noTable) {
    return `Msg 208, Level 16, State 1, Line ${line}\nInvalid object name '${noTable[1]}'.`;
  }

  const noCol = msg.match(/no such column:\s*([^\s;]+)/i);
  if (noCol) {
    return `Msg 207, Level 16, State 1, Line ${line}\nInvalid column name '${noCol[1]}'.`;
  }

  const syntaxErr = msg.match(/near\s+"([^"]+)":\s*syntax error/i);
  if (syntaxErr) {
    return `Msg 102, Level 15, State 1, Line ${line}\nIncorrect syntax near '${syntaxErr[1]}'.`;
  }

  const uniqueErr = msg.match(/UNIQUE constraint failed:\s*(.+)/i);
  if (uniqueErr) {
    return `Msg 2627, Level 14, State 1, Line ${line}\nViolation of PRIMARY KEY / UNIQUE constraint (${uniqueErr[1]}). Cannot insert duplicate key.`;
  }

  if (/FOREIGN KEY constraint failed/i.test(msg)) {
    return `Msg 547, Level 16, State 0, Line ${line}\nThe statement conflicted with the FOREIGN KEY constraint.`;
  }

  const checkErr = msg.match(/CHECK constraint failed:\s*(.+)/i);
  if (checkErr) {
    return `Msg 547, Level 16, State 0, Line ${line}\nThe statement conflicted with the CHECK constraint (${checkErr[1]}).`;
  }

  const notNullErr = msg.match(/NOT NULL constraint failed:\s*(.+)/i);
  if (notNullErr) {
    return `Msg 515, Level 16, State 2, Line ${line}\nCannot insert the value NULL into column '${notNullErr[1]}'.`;
  }

  return `Msg 50000, Level 16, State 1, Line ${line}\n${msg}`;
}
