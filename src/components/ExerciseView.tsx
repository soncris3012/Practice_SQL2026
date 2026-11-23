'use client';

import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { sql } from '@codemirror/lang-sql';
import {
  Code2,
  CheckCircle2,
  XCircle,
  Play,
  Lightbulb,
  BookOpen,
  ArrowRight,
  Database,
  HelpCircle,
  Award,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Exercise } from '@/types';
import { sampleDatabases } from '@/data/sampleDatabases';
import {
  executeQuery,
  evaluateSqlSubmission,
  ValidationResult,
  QueryResult,
} from '@/lib/sqliteEngine';
import { recordExerciseSubmission } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface ExerciseViewProps {
  exercise: Exercise;
  isSolved: boolean;
  onSolveExercise: (exerciseId: string) => void;
  onSelectNextExercise?: () => void;
  darkMode?: boolean;
}

export const ExerciseView: React.FC<ExerciseViewProps> = ({
  exercise,
  isSolved,
  onSolveExercise,
  onSelectNextExercise,
  darkMode = false,
}) => {
  const [userSql, setUserSql] = useState<string>('');
  const [testRunResult, setTestRunResult] = useState<QueryResult | null>(null);
  const [testRunError, setTestRunError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [openedHints, setOpenedHints] = useState<number[]>([]);

  // Reset editor when exercise changes
  useEffect(() => {
    setUserSql(`-- Viết câu lệnh SQL cho bài tập ${exercise.id} tại đây:\n`);
    setTestRunResult(null);
    setTestRunError(null);
    setValidationResult(null);
    setShowHints(false);
    setShowSolution(false);
    setOpenedHints([]);
  }, [exercise.id]);

  // Run Test Query directly
  const handleRunTest = async () => {
    setTestRunError(null);
    setTestRunResult(null);
    const res = await executeQuery(userSql, exercise.database);
    if (!res.success) {
      setTestRunError(res.error || 'Đã xảy ra lỗi thực thi SQL');
    } else if (res.results[0]) {
      setTestRunResult(res.results[0]);
    } else {
      setTestRunError('Câu truy vấn không trả về dòng kết quả nào (0 rows).');
    }
  };

  // Evaluate Submission
  const handleCheckSubmission = async () => {
    setIsEvaluating(true);
    setTestRunError(null);
    const result = await evaluateSqlSubmission(userSql, exercise.validationQuery, exercise.database);
    setValidationResult(result);
    setIsEvaluating(false);

    // Save to Supabase and LocalStorage
    await recordExerciseSubmission(
      exercise.id,
      userSql,
      result.isCorrect,
      undefined,
      result.isCorrect ? undefined : result.diagnosticDetails
    );

    if (result.isCorrect) {
      onSolveExercise(exercise.id);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const dbConfig = sampleDatabases[exercise.database];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Exercise Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 px-2.5 py-0.5 rounded-full">
              {exercise.id.toUpperCase()}
            </span>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                exercise.level === 'Cơ bản'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                  : exercise.level === 'Trung bình'
                  ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400'
                  : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400'
              }`}
            >
              Mức độ: {exercise.level}
            </span>
            <span className="text-xs text-slate-400">• Chủ đề: {exercise.topic}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {exercise.title}
          </h1>
        </div>

        {isSolved && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Đã vượt qua</span>
          </div>
        )}
      </div>

      {/* Grid: 2 Columns - Task info & Target Database */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Requirements & Code Editor */}
        <div className="lg:col-span-2 space-y-4">
          {/* Problem Statement Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Đề bài & Yêu cầu thực hiện
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {exercise.description}
            </p>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Yêu cầu cụ thể:
              </span>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {exercise.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SQL Editor Area */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-0">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                SQL Editor (SQLite WASM)
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunTest}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  Chạy thử
                </button>
                <button
                  onClick={handleCheckSubmission}
                  disabled={isEvaluating}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  {isEvaluating ? 'Đang chấm...' : 'Kiểm tra đáp án'}
                </button>
              </div>
            </div>

            <CodeMirror
              value={userSql}
              height="200px"
              extensions={[sql()]}
              theme={darkMode ? 'dark' : 'light'}
              onChange={(val) => setUserSql(val)}
              className="text-sm font-mono"
            />
          </div>

          {/* Validation & Test Results Banner */}
          {validationResult && (
            <div
              className={`p-4 rounded-2xl border text-sm space-y-2 transition-all ${
                validationResult.isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold">
                  {validationResult.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600" />
                  )}
                  <span>{validationResult.message}</span>
                </div>
                {validationResult.isCorrect && onSelectNextExercise && (
                  <button
                    onClick={onSelectNextExercise}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
                  >
                    Bài tiếp theo <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {validationResult.diagnosticDetails && (
                <p className="text-xs opacity-90 pl-7">
                  {validationResult.diagnosticDetails}
                </p>
              )}
            </div>
          )}

          {/* Test Run Output Table */}
          {testRunError && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs font-mono">
              {testRunError}
            </div>
          )}

          {testRunResult && (
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Kết quả chạy thử của bạn ({testRunResult.values.length} dòng):
              </span>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 max-h-48 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300 sticky top-0">
                    <tr>
                      {testRunResult.columns.map((c, i) => (
                        <th key={i} className="p-2 border-b border-slate-200 dark:border-slate-700">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {testRunResult.values.map((row, ri) => (
                      <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        {row.map((val, vi) => (
                          <td key={vi} className="p-2 whitespace-nowrap text-slate-800 dark:text-slate-200">
                            {val === null ? <span className="text-slate-400 italic">null</span> : String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Hints & Solution Section */}
          <div className="space-y-3 pt-2">
            {/* Step-by-step Hints */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              <button
                onClick={() => setShowHints(!showHints)}
                className="w-full p-3.5 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                  <Lightbulb className="w-4 h-4" />
                  Gợi ý từng bước ({exercise.hints.length} gợi ý)
                </span>
                {showHints ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>

              {showHints && (
                <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50/50 dark:bg-slate-900/50">
                  {exercise.hints.map((hint, idx) => {
                    const isOpen = openedHints.includes(idx);
                    return (
                      <div key={idx} className="space-y-1">
                        {!isOpen ? (
                          <button
                            onClick={() => setOpenedHints((prev) => [...prev, idx])}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-medium"
                          >
                            + Mở gợi ý {idx + 1}
                          </button>
                        ) : (
                          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs border border-amber-200 dark:border-amber-900">
                            <strong>Gợi ý {idx + 1}:</strong> {hint}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Reference Solution Unlocked */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="w-full p-3.5 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                  <HelpCircle className="w-4 h-4" />
                  Đáp án tham khảo & Phân tích chuyên sâu
                </span>
                {showSolution ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>

              {showSolution && (
                <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3 bg-purple-50/20 dark:bg-purple-950/10">
                  <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto shadow-inner">
                    <pre>{exercise.solution}</pre>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Phân tích:</strong> {exercise.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Database & Schema Reference Card */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <Database className="w-4 h-4 text-blue-600" />
              <span>Cơ sở dữ liệu: {dbConfig.name}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {dbConfig.description}
            </p>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Các bảng liên quan:
              </span>
              <div className="space-y-2">
                {dbConfig.tables.map((t) => (
                  <div
                    key={t.name}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1"
                  >
                    <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                      <span>{t.name}</span>
                      <span className="font-normal text-[10px] text-slate-400">
                        {t.columns.length} cột
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                      ({t.columns.map((c) => (c.pk ? `*${c.name}` : c.name)).join(', ')})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
