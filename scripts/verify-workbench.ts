import assert from 'node:assert/strict';
import { practiceExercises } from '../src/data/exercises';
import { evaluateExerciseSubmission } from '../src/engine/sqlEngine';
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

async function main(): Promise<void> {
  await verifyExercises();
  verifyNormalizationEngine();
  verifyCurriculumAndMath();
}

main().catch((err) => {
  console.error('[FAIL] Workbench verification failed:', err);
  process.exit(1);
});
