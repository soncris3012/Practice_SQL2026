import initSqlJs, { Database, SqlJsStatic } from 'sql.js';
import { sampleDatabases } from '@/data/sampleDatabases';

let SQL: SqlJsStatic | null = null;
let currentDb: Database | null = null;
let currentDbId: 'qlsv' | 'qlda' | 'qlbh' | 'qltv' = 'qlsv';

export interface QueryResult {
  columns: string[];
  values: any[][];
}

export interface ExecutionResult {
  success: boolean;
  results: QueryResult[];
  rowsAffected?: number;
  executionTimeMs: number;
  error?: string;
}

export interface ValidationResult {
  isCorrect: boolean;
  message: string;
  userResult?: QueryResult;
  expectedResult?: QueryResult;
  diagnosticDetails?: string;
}

export async function getSqlInstance(): Promise<SqlJsStatic> {
  if (SQL) return SQL;
  SQL = await initSqlJs({
    locateFile: (file: string) => `/${file}`,
    useOldExtensionFunctions: false,
  } as any);
  return SQL;
}

export async function initDatabase(dbId: 'qlsv' | 'qlda' | 'qlbh' | 'qltv' = 'qlsv'): Promise<Database> {
  const sqlInstance = await getSqlInstance();
  if (currentDb) {
    try {
      currentDb.close();
    } catch (e) {
      // ignore
    }
  }

  currentDb = new sqlInstance.Database();
  currentDbId = dbId;

  const dbConfig = sampleDatabases[dbId];
  if (dbConfig && dbConfig.initSql) {
    currentDb.run(dbConfig.initSql);
  }

  return currentDb;
}

export async function getActiveDatabase(dbId?: 'qlsv' | 'qlda' | 'qlbh' | 'qltv'): Promise<Database> {
  if (!currentDb || (dbId && dbId !== currentDbId)) {
    return await initDatabase(dbId || currentDbId);
  }
  return currentDb;
}

export async function resetDatabase(dbId?: 'qlsv' | 'qlda' | 'qlbh' | 'qltv'): Promise<Database> {
  const targetId = dbId || currentDbId;
  return await initDatabase(targetId);
}

export function getCurrentDbId(): 'qlsv' | 'qlda' | 'qlbh' | 'qltv' {
  return currentDbId;
}

export async function executeQuery(
  sqlQuery: string,
  targetDbId?: 'qlsv' | 'qlda' | 'qlbh' | 'qltv'
): Promise<ExecutionResult> {
  const startTime = performance.now();
  try {
    const db = await getActiveDatabase(targetDbId);
    const cleanSql = sqlQuery.trim();

    if (!cleanSql) {
      return {
        success: true,
        results: [],
        executionTimeMs: 0,
      };
    }

    const res = db.exec(cleanSql);
    const endTime = performance.now();

    const formattedResults: QueryResult[] = res.map((r) => ({
      columns: r.columns,
      values: r.values,
    }));

    return {
      success: true,
      results: formattedResults,
      executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
    };
  } catch (err: any) {
    const endTime = performance.now();
    return {
      success: false,
      results: [],
      executionTimeMs: Math.round((endTime - startTime) * 100) / 100,
      error: err?.message || String(err),
    };
  }
}

// Compare two 2D table results semantically
export function compareResults(
  userRes: QueryResult,
  expectedRes: QueryResult,
  checkOrder: boolean = false
): { match: boolean; details: string } {
  // Check column count
  if (userRes.columns.length !== expectedRes.columns.length) {
    return {
      match: false,
      details: `Số lượng cột không khớp: Truy vấn của bạn trả về ${userRes.columns.length} cột, trong khi kết quả mong đợi có ${expectedRes.columns.length} cột.`,
    };
  }

  // Check row count
  if (userRes.values.length !== expectedRes.values.length) {
    return {
      match: false,
      details: `Số lượng dòng không khớp: Truy vấn của bạn trả về ${userRes.values.length} dòng, nhưng kết quả đúng cần ${expectedRes.values.length} dòng.`,
    };
  }

  // Check column names loosely (case-insensitive)
  const normUserCols = userRes.columns.map((c) => c.toLowerCase().trim());
  const normExpectedCols = expectedRes.columns.map((c) => c.toLowerCase().trim());

  // Stringify row helper
  const normalizeVal = (v: any) => {
    if (v === null || v === undefined) return '__NULL__';
    if (typeof v === 'number') {
      return Math.round(v * 100) / 100;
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
          details: `Dữ liệu tại dòng thứ ${i + 1} không khớp. Hãy kiểm tra lại điều kiện lọc hoặc sắp xếp ORDER BY.`,
        };
      }
    }
  } else {
    // Sort rows for order-independent comparison
    const uRows = userRes.values.map(stringifyRow).sort();
    const eRows = expectedRes.values.map(stringifyRow).sort();
    for (let i = 0; i < eRows.length; i++) {
      if (uRows[i] !== eRows[i]) {
        return {
          match: false,
          details: `Dữ liệu các dòng kết quả chưa khớp với yêu cầu đề bài. Hãy kiểm tra các điều kiện WHERE, JOIN hoặc phép gom nhóm GROUP BY.`,
        };
      }
    }
  }

  return { match: true, details: 'Kết quả chính xác tuyệt đối!' };
}

// Evaluate user's SQL submission against expected validation query
export async function evaluateSqlSubmission(
  userSql: string,
  validationQuery: string,
  dbId: 'qlsv' | 'qlda' | 'qlbh' | 'qltv'
): Promise<ValidationResult> {
  const sqlInstance = await getSqlInstance();
  
  // Create an isolated database clone to avoid corrupting test state
  const testDb = new sqlInstance.Database();
  const dbConfig = sampleDatabases[dbId];
  if (dbConfig && dbConfig.initSql) {
    testDb.run(dbConfig.initSql);
  }

  try {
    // Run validation query first
    const expectedRaw = testDb.exec(validationQuery);
    if (!expectedRaw || expectedRaw.length === 0) {
      testDb.close();
      return {
        isCorrect: false,
        message: 'Lỗi cấu hình bài tập: validation query không sinh kết quả.',
      };
    }
    const expectedResult: QueryResult = {
      columns: expectedRaw[0].columns,
      values: expectedRaw[0].values,
    };

    // Run user query
    let userRaw: any[];
    try {
      userRaw = testDb.exec(userSql);
    } catch (uErr: any) {
      testDb.close();
      return {
        isCorrect: false,
        message: `Lỗi thực thi SQL: ${uErr.message}`,
        diagnosticDetails: 'Câu truy vấn của bạn gặp lỗi cú pháp SQLite hoặc tham chiếu cột/bảng không tồn tại.',
      };
    }

    if (!userRaw || userRaw.length === 0) {
      testDb.close();
      return {
        isCorrect: false,
        message: 'Câu truy vấn không trả về bảng kết quả nào (rỗng).',
        expectedResult,
      };
    }

    const userResult: QueryResult = {
      columns: userRaw[0].columns,
      values: userRaw[0].values,
    };

    const hasOrderBy = /order\s+by/i.test(validationQuery);
    const comparison = compareResults(userResult, expectedResult, hasOrderBy);

    testDb.close();

    return {
      isCorrect: comparison.match,
      message: comparison.match ? 'Chúc mừng! Bạn đã hoàn thành chính xác bài tập này.' : 'Kết quả chưa hoàn toàn chính xác.',
      diagnosticDetails: comparison.details,
      userResult,
      expectedResult,
    };
  } catch (err: any) {
    testDb.close();
    return {
      isCorrect: false,
      message: `Đã xảy ra lỗi khi kiểm tra đáp án: ${err.message}`,
    };
  }
}
