import assert from 'node:assert/strict';
import { practiceExercises } from '../src/data/exercises';
import { practiceExamSets } from '../src/data/practiceExams';
import {
  evaluateExerciseSubmission,
  exportActiveDatabaseBinary,
  initDatabaseFromSeed,
  inspectLiveSchema,
  loadDatabaseFromBinary,
  runTSqlOnDbInstance,
} from '../src/engine/sqlEngine';
import {
  analyzeTSqlSyntax,
  extractRuntimeDiagnosticsFromMessages,
} from '../src/engine/sqlLiveDiagnostics';
import type { DatabaseId, LiveTableInfo } from '../src/types';
import { courseChapters } from '../src/data/courseData';
import { mockFinalExam } from '../src/data/mockExamData';
import {
  parseFDs,
  computeClosure,
  findAllKeys,
  analyzeNormalForms,
} from '../src/lib/normalizationEngine';
import { normalizeMathSymbols } from '../src/components/workbench/MathText';

async function verifyExercises(): Promise<void> {
  let passed = 0;
  const failures: string[] = [];

  for (const ex of practiceExercises) {
    assert.ok(
      ex.businessPrompt && ex.businessPrompt.trim().length > 0,
      `Expected businessPrompt on exercise ${ex.id}`
    );
    const res = await evaluateExerciseSubmission(ex.solution, ex);
    if (res.isCorrect) {
      passed++;
    } else {
      failures.push(`${ex.id}: ${res.message} (${res.diagnosticDetails || 'no details'})`);
    }
  }

  // Also verify every PracticeExamSet question solution passes auto-grading
  for (const exam of practiceExamSets) {
    for (const q of exam.questions) {
      const res = await evaluateExerciseSubmission(q.exercise.solution, q.exercise);
      if (!res.isCorrect) {
        failures.push(`${exam.id} Q${q.number} (${q.exercise.id}): ${res.message} (${res.diagnosticDetails || ''})`);
      }
    }
  }

  assert.equal(
    failures.length,
    0,
    `Expected all ${practiceExercises.length} SQL exercises to pass, failed:\n${failures.join('\n')}`
  );
  console.log(`[PASS] T-SQL Exercise Suite: ${passed}/${practiceExercises.length} exercises passed.`);
}

function verifyNormalizationEngine(): void {
  // Case 1: Unique key via K0 = L U O
  const attrs1 = ['A', 'B', 'C', 'D'];
  const fds1 = parseFDs('A -> B\nB -> C');
  const keys1 = findAllKeys(attrs1, fds1);
  assert.deepEqual(keys1.keys, [['A', 'D']], 'Expected unique key {A, D}');

  // Case 2: Multi-key 3NF schema (6 candidate keys, violates BCNF)
  const attrs2 = ['A', 'B', 'C', 'D', 'E', 'G'];
  const fds2 = parseFDs('AB -> C\nC -> A\nBC -> D\nACD -> B\nD -> EG\nBE -> C\nCG -> BD');
  const closureAB = computeClosure(['A', 'B'], fds2, true);
  assert.deepEqual(closureAB.closure, ['A', 'B', 'C', 'D', 'E', 'G']);
  const nf2 = analyzeNormalForms(attrs2, fds2);
  assert.equal(nf2.highestNormalForm, '3NF');
  assert.equal(nf2.is3NF, true);
  assert.equal(nf2.isBCNF, false);

  // Case 3: Partial dependency violating 2NF
  const attrs3 = ['MaSV', 'MaMH', 'Diem', 'TenMH'];
  const fds3 = parseFDs('MaSV, MaMH -> Diem\nMaMH -> TenMH');
  const nf3 = analyzeNormalForms(attrs3, fds3);
  assert.equal(nf3.highestNormalForm, '1NF');
  assert.equal(nf3.is2NF, false);
  assert.ok(nf3.violations2NF.length > 0);

  console.log('[PASS] Normalization Engine Suite: closure, candidate keys, and 1NF-BCNF checks passed.');
}

function verifyCurriculumAndMath(): void {
  // Math symbol normalization invariants
  assert.equal(normalizeMathSymbols('R |><| S'), 'R ⋈ S');
  assert.equal(normalizeMathSymbols('X -> Y <=> Y \\subseteq X+'), 'X → Y ⇔ Y ⊆ X^{+}');
  assert.equal(normalizeMathSymbols('Internal !=> Conceptual'), 'Internal ⇏ Conceptual');

  // Zero quiz answer mismatches across 13 chapters + 40-question mock final exam
  let quizQuestionsChecked = 0;
  for (const ch of courseChapters) {
    for (const lesson of ch.lessons) {
      for (const q of lesson.selfCheckQuestions || []) {
        quizQuestionsChecked++;
        if (q.options) {
          assert.ok(
            q.options.includes(q.answer),
            `Lesson ${lesson.id} answer mismatch: "${q.answer}" not in options`
          );
        }
      }
    }
    for (const q of ch.quiz?.questions || []) {
      quizQuestionsChecked++;
      if (q.options && typeof q.correctAnswer === 'string') {
        assert.ok(
          q.options.includes(q.correctAnswer),
          `Chapter quiz ${ch.id}/${q.id} answer mismatch: "${q.correctAnswer}"`
        );
      }
    }
  }

  for (const q of mockFinalExam.questions) {
    quizQuestionsChecked++;
    if (q.options && typeof q.correctAnswer === 'string') {
      assert.ok(
        q.options.includes(q.correctAnswer),
        `Mock exam ${q.id} answer mismatch: "${q.correctAnswer}"`
      );
    }
  }

  console.log(`[PASS] Curriculum & Math Integrity: ${quizQuestionsChecked} quiz items and symbol transforms verified.`);
}

async function verifyLiveDiagnostics(): Promise<void> {
  const dbIds: DatabaseId[] = ['QL_SinhVien', 'QL_BanHang', 'QL_NhanSu', 'QL_ThuVien'];
  let svSchema: LiveTableInfo[] = [];

  // Process one active database at a time because sqlEngine owns a single activeDb singleton
  for (const dbId of dbIds) {
    const db = await initDatabaseFromSeed(dbId);
    const schema = await inspectLiveSchema(dbId);
    if (dbId === 'QL_SinhVien') svSchema = schema;

    for (const ex of practiceExercises) {
      if (ex.database !== dbId) continue;
      const diags = analyzeTSqlSyntax(ex.solution, schema, db, ex.database);
      const errors = diags.filter((d) => d.severity === 'error');
      assert.equal(
        errors.length,
        0,
        `False positive error on exercise ${ex.id} (${ex.database}): ${JSON.stringify(errors)}`
      );
    }
  }

  // Leave QL_SinhVien active for targeted positive assertions
  const svDb = await initDatabaseFromSeed('QL_SinhVien');
  svSchema = await inspectLiveSchema('QL_SinhVien');
  const svEntry = { db: svDb, schema: svSchema };

  // Keyword typo on line 2
  const formTypo = analyzeTSqlSyntax('SELECT MaSV\nFORM SinhVien', svEntry.schema, svEntry.db, 'QL_SinhVien');
  assert.ok(
    formTypo.some((d) => d.severity === 'error' && d.line === 2 && d.message.includes('FROM')),
    `Expected FORM typo error on line 2, got ${JSON.stringify(formTypo)}`
  );

  // Trailing comma before FROM on line 2
  const trailingComma = analyzeTSqlSyntax(
    'SELECT MaSV,\n  HoTen,\nFROM SinhVien',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    trailingComma.some((d) => d.severity === 'error' && d.line === 2 && d.message.includes("','")),
    `Expected trailing comma error on line 2, got ${JSON.stringify(trailingComma)}`
  );

  // Unknown table against live schema
  const unknownTbl = analyzeTSqlSyntax(
    'SELECT * FROM SinhVienn',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    unknownTbl.some(
      (d) =>
        d.severity === 'error' &&
        d.line === 1 &&
        d.message.includes('SinhVienn') &&
        d.message.includes('SinhVien')
    ),
    `Expected unknown table suggestion, got ${JSON.stringify(unknownTbl)}`
  );

  // Unknown alias.column against live schema
  const unknownCol = analyzeTSqlSyntax(
    'SELECT s.CotKhongTonTai\nFROM SinhVien s',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    unknownCol.some(
      (d) => d.severity === 'error' && d.line === 1 && d.message.includes('CotKhongTonTai')
    ),
    `Expected unknown column error on line 1, got ${JSON.stringify(unknownCol)}`
  );

  // Unbalanced paren & unclosed string literal
  const unbalParen = analyzeTSqlSyntax(
    'SELECT COUNT(*))\nFROM SinhVien',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    unbalParen.some((d) => d.severity === 'error' && d.line === 1),
    `Expected unbalanced paren error on line 1, got ${JSON.stringify(unbalParen)}`
  );

  const unclosedStr = analyzeTSqlSyntax(
    "SELECT * FROM SinhVien WHERE MaSV = 'SV01\nORDER BY MaSV",
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    unclosedStr.some((d) => d.severity === 'error' && d.line === 1),
    `Expected unclosed string error on line 1, got ${JSON.stringify(unclosedStr)}`
  );

  // SQLite prepare() syntax catch
  const incompleteWhere = analyzeTSqlSyntax(
    'SELECT MaSV\nFROM SinhVien\nWHERE MaSV =',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    incompleteWhere.some((d) => d.severity === 'error'),
    `Expected syntax error on incomplete WHERE, got ${JSON.stringify(incompleteWhere)}`
  );

  // Warning on `= NULL` in WHERE filter
  const nullEq = analyzeTSqlSyntax(
    'SELECT * FROM SinhVien WHERE HoTen = NULL',
    svEntry.schema,
    svEntry.db,
    'QL_SinhVien'
  );
  assert.ok(
    nullEq.some((d) => d.severity === 'warning' && d.line === 1 && d.message.includes('IS NULL')),
    `Expected IS NULL warning, got ${JSON.stringify(nullEq)}`
  );

  // Runtime console message line extraction
  const runtimeDiags = extractRuntimeDiagnosticsFromMessages(
    [{ type: 'error', text: 'Msg 207, Level 16, State 1, Line 3\nInvalid column name X.' }],
    'SELECT 1\nSELECT 2\nSELECT X FROM SinhVien'
  );
  assert.equal(runtimeDiags.length, 1);
  assert.equal(runtimeDiags[0].line, 3);
  assert.equal(runtimeDiags[0].source, 'Runtime');

  console.log(
    `[PASS] T-SQL Live Diagnostics Suite: 0 false positives across ${practiceExercises.length} solutions + syntax/schema/runtime checks passed.`
  );
}

async function verifyProceduralFeatures(): Promise<void> {
  const db = await initDatabaseFromSeed('QL_SinhVien');

  // 1. WHILE loop with BREAK / CONTINUE
  const whileRes = runTSqlOnDbInstance(
    db,
    `
      DECLARE @i INT = 0, @sum INT = 0;
      WHILE @i < 10
      BEGIN
        SET @i += 1;
        IF @i % 2 = 0 CONTINUE;
        IF @i > 7 BREAK;
        SET @sum += @i;
      END;
      SELECT @i AS LastI, @sum AS OddSum;
    `,
    'QL_SinhVien'
  );
  assert.equal(whileRes.success, true, 'Expected WHILE loop to succeed');
  assert.deepEqual(whileRes.results[0]?.values, [[9, 16]]);

  // 2. CURSOR + WHERE CURRENT OF
  const cursorRes = runTSqlOnDbInstance(
    db,
    `
      DECLARE @ma VARCHAR(10), @hb INT;
      DECLARE cur_sv CURSOR FOR SELECT MaSV, HocBong FROM SinhVien WHERE MaLop = 'CNTT01';
      OPEN cur_sv;
      FETCH NEXT FROM cur_sv INTO @ma, @hb;
      WHILE @@FETCH_STATUS = 0
      BEGIN
        UPDATE SinhVien SET HocBong = ISNULL(@hb, 0) + 100000 WHERE CURRENT OF cur_sv;
        FETCH NEXT FROM cur_sv INTO @ma, @hb;
      END;
      CLOSE cur_sv;
      DEALLOCATE cur_sv;
      SELECT COUNT(*) FROM SinhVien WHERE MaLop = 'CNTT01' AND HocBong >= 100000;
    `,
    'QL_SinhVien'
  );
  assert.equal(cursorRes.success, true, 'Expected CURSOR batch to succeed');
  assert.equal(cursorRes.results[0]?.values?.[0]?.[0], 5);

  // 3. @Table TABLE(...) variable & Multi-statement TVF
  const tvfRes = runTSqlOnDbInstance(
    db,
    `
      CREATE FUNCTION fn_TopSV_Test(@MaLop VARCHAR(10), @MinDiem DECIMAL(4,2))
      RETURNS @KQ TABLE (MaSV VARCHAR(10), HoTen NVARCHAR(100), DiemTB DECIMAL(4,2))
      AS
      BEGIN
        INSERT INTO @KQ
        SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2)
        FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV
        WHERE sv.MaLop = @MaLop
        GROUP BY sv.MaSV, sv.HoTen
        HAVING AVG(kq.DiemThi) >= @MinDiem;
        RETURN;
      END;
      SELECT * FROM dbo.fn_TopSV_Test('CNTT01', 7.0) ORDER BY MaSV;
    `,
    'QL_SinhVien'
  );
  assert.equal(tvfRes.success, true, 'Expected multi-statement TVF to succeed');
  assert.ok((tvfRes.results[0]?.values?.length || 0) >= 3);

  // 4. Complex multi-branch Trigger + TRY/CATCH + Binary Snapshot Rehydration
  const trgDef = runTSqlOnDbInstance(
    db,
    `
      CREATE TRIGGER trg_ComplexSV ON KetQua
      AFTER INSERT, UPDATE
      AS
      BEGIN
        IF EXISTS (SELECT 1 FROM inserted WHERE DiemThi < 0 OR DiemThi > 10)
        BEGIN
          RAISERROR(N'Diem khong hop le', 16, 1);
          ROLLBACK TRANSACTION;
        END
        ELSE IF UPDATE(DiemThi)
        BEGIN
          UPDATE SinhVien SET HocBong = 5000000 WHERE MaSV IN (SELECT MaSV FROM inserted WHERE DiemThi >= 9.5);
        END
      END;
    `,
    'QL_SinhVien'
  );
  assert.equal(trgDef.success, true, 'Expected complex trigger compile to succeed');

  const bin = exportActiveDatabaseBinary();
  assert.ok(bin && bin.length > 0, 'Expected binary snapshot export');
  const reloaded = await loadDatabaseFromBinary('QL_SinhVien', bin);
  const schemaAfterReload = await inspectLiveSchema('QL_SinhVien');
  assert.ok(
    !schemaAfterReload.some((t) => t.name === '__tsql_objects'),
    'Internal __tsql_objects table must stay hidden from Object Explorer'
  );

  const trgExecGood = runTSqlOnDbInstance(
    reloaded,
    `
      INSERT INTO KetQua(MaSV, MaMH, DiemThi, LanThi) VALUES ('SV002', 'CSDL', 9.8, 2);
      SELECT HocBong FROM SinhVien WHERE MaSV = 'SV002';
    `,
    'QL_SinhVien'
  );
  assert.equal(trgExecGood.success, true, 'Expected rehydrated trigger INSERT to succeed');
  assert.equal(trgExecGood.results[0]?.values?.[0]?.[0], 5000000);

  // 5. Stored Procedure OUTPUT parameter + GETDATE()
  const outRes = runTSqlOnDbInstance(
    reloaded,
    `
      CREATE TABLE TestLog (Id INT IDENTITY(1,1) PRIMARY KEY, CreatedAt DATE DEFAULT GETDATE());
      INSERT INTO TestLog DEFAULT VALUES;
      CREATE PROC sp_DemSVLop_Test @MaLop VARCHAR(10), @Tong INT OUTPUT
      AS
      BEGIN
        SELECT @Tong = COUNT(*) FROM SinhVien WHERE MaLop = @MaLop;
      END;
      DECLARE @kq INT;
      EXEC sp_DemSVLop_Test 'CNTT01', @kq OUTPUT;
      SELECT @kq AS TongSV, (SELECT COUNT(*) FROM TestLog) AS LogCount;
    `,
    'QL_SinhVien'
  );
  assert.equal(outRes.success, true, 'Expected OUTPUT param & DEFAULT GETDATE() to succeed');
  assert.deepEqual(outRes.results[0]?.values, [[5, 1]]);

  // 6. Production DDL: IDENTITY + named constraints, ALTER TABLE ADD CONSTRAINT / ALTER COLUMN, INDEX INCLUDE, sp_rename
  const prodDdlRes = runTSqlOnDbInstance(
    reloaded,
    `
      CREATE TABLE dbo.LichDinhKy_Test (
        MaLich INT IDENTITY(1,1) CONSTRAINT PK_LichTest PRIMARY KEY,
        MaSV VARCHAR(10) NOT NULL,
        ThuTrongTuan TINYINT NOT NULL,
        HoatDong BIT NOT NULL CONSTRAINT DF_LichTest_HD DEFAULT (1),
        CONSTRAINT FK_LichTest_SV FOREIGN KEY (MaSV) REFERENCES dbo.SinhVien(MaSV),
        CONSTRAINT UQ_LichTest_Ca UNIQUE (MaSV, ThuTrongTuan),
        CONSTRAINT CK_LichTest_Thu CHECK (ThuTrongTuan BETWEEN 1 AND 7)
      );
      INSERT INTO dbo.LichDinhKy_Test(MaSV, ThuTrongTuan) VALUES ('SV001', 2);
      ALTER TABLE dbo.LichDinhKy_Test ADD GhiChu NVARCHAR(50) NULL;
      UPDATE dbo.LichDinhKy_Test SET GhiChu = N'Ok';
      ALTER TABLE dbo.LichDinhKy_Test ALTER COLUMN GhiChu NVARCHAR(50) NOT NULL;
      ALTER TABLE dbo.LichDinhKy_Test ADD CONSTRAINT UQ_LichTest_GhiChu UNIQUE (GhiChu);
      CREATE NONCLUSTERED INDEX IX_LichTest_HD ON dbo.LichDinhKy_Test (HoatDong) INCLUDE (ThuTrongTuan);
      EXEC sp_rename 'dbo.LichDinhKy_Test.GhiChu', 'MoTa', 'COLUMN';
      SELECT MaLich, MaSV, ThuTrongTuan, HoatDong, MoTa FROM dbo.LichDinhKy_Test;
    `,
    'QL_SinhVien'
  );
  assert.equal(prodDdlRes.success, true, `Expected production DDL & ALTER TABLE to succeed: ${prodDdlRes.messages.map((m) => m.text).join(' | ')}`);
  assert.deepEqual(prodDdlRes.results[0]?.values, [[1, 'SV001', 2, 1, 'Ok']]);

  const badCheckRes = runTSqlOnDbInstance(
    reloaded,
    "INSERT INTO dbo.LichDinhKy_Test(MaSV, ThuTrongTuan, MoTa) VALUES ('SV002', 9, N'Fail');",
    'QL_SinhVien'
  );
  assert.equal(badCheckRes.success, false, 'Expected CK_LichTest_Thu to reject ThuTrongTuan = 9');

  // 7. Live Diagnostics 0 false positives on WHILE / CURSOR / @Table / TRY...CATCH / Multi-TVF / Complex Trigger
  const diagScripts = [
    "DECLARE @i INT = 0;\nWHILE @i < 5\nBEGIN\n  SET @i += 1;\nEND;\nSELECT @i;",
    "DECLARE @ma VARCHAR(10);\nDECLARE c CURSOR FOR SELECT MaSV FROM SinhVien;\nOPEN c;\nFETCH NEXT FROM c INTO @ma;\nWHILE @@FETCH_STATUS = 0\nBEGIN\n  FETCH NEXT FROM c INTO @ma;\nEND;\nCLOSE c;\nDEALLOCATE c;",
    "DECLARE @T TABLE (MaSV VARCHAR(10), Diem DECIMAL(4,2));\nINSERT INTO @T SELECT MaSV, DiemThi FROM KetQua WHERE LanThi = 1;\nSELECT * FROM @T;",
    "BEGIN TRY\n  INSERT INTO SinhVien(MaSV, HoTen, GioiTinh, MaLop) VALUES ('SV001', N'A', N'Nam', 'CNTT01');\nEND TRY\nBEGIN CATCH\n  SELECT ERROR_MESSAGE();\nEND CATCH;",
  ];
  for (const script of diagScripts) {
    const diags = analyzeTSqlSyntax(script, schemaAfterReload, reloaded, 'QL_SinhVien').filter(
      (d) => d.severity === 'error'
    );
    assert.equal(
      diags.length,
      0,
      `Expected 0 false-positive diagnostics on procedural script, got ${JSON.stringify(diags)}`
    );
  }

  // 7. Bracketed identifiers ([Table].[Col]) execute & lint cleanly
  const bracketSql = 'SELECT TOP 10 [sv].[MaSV], [sv].[HoTen] FROM [SinhVien] [sv] WHERE [sv].[HocBong] > 0;';
  const bracketExec = runTSqlOnDbInstance(reloaded, bracketSql, 'QL_SinhVien');
  assert.equal(bracketExec.success, true, 'Expected bracketed identifier query to succeed');
  const bracketDiags = analyzeTSqlSyntax(
    bracketSql,
    schemaAfterReload,
    reloaded,
    'QL_SinhVien'
  ).filter((d) => d.severity === 'error');
  assert.equal(bracketDiags.length, 0, 'Expected 0 diagnostics on bracketed identifiers');

  console.log(
    '[PASS] T-SQL Procedural Engine Suite: WHILE, CURSOR, @Table, Multi-TVF, Trigger+Persistence, TRY/CATCH, OUTPUT & GETDATE() passed.'
  );
}

async function main(): Promise<void> {
  await verifyExercises();
  await verifyLiveDiagnostics();
  await verifyProceduralFeatures();
  verifyNormalizationEngine();
  verifyCurriculumAndMath();
}

main().catch((err) => {
  console.error('[FAIL] Workbench verification failed:', err);
  process.exit(1);
});
