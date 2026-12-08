import assert from 'node:assert/strict';
import { practiceExercises } from '../src/data/exercises';
import {
  evaluateExerciseSubmission,
  initDatabaseFromSeed,
  inspectLiveSchema,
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
    const res = await evaluateExerciseSubmission(ex.solution, ex);
    if (res.isCorrect) {
      passed++;
    } else {
      failures.push(`${ex.id}: ${res.message} (${res.diagnosticDetails || 'no details'})`);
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

async function main(): Promise<void> {
  await verifyExercises();
  await verifyLiveDiagnostics();
  verifyNormalizationEngine();
  verifyCurriculumAndMath();
}

main().catch((err) => {
  console.error('[FAIL] Workbench verification failed:', err);
  process.exit(1);
});
