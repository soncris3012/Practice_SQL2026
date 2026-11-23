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
  FileCode,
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
    setUserSql(`-- Viết câu lệnh SQL cho ${exercise.id.toUpperCase()}:\n`);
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
      setTestRunError('Câu truy vấn thực thi thành công nhưng không trả về dòng kết quả nào (0 rows).');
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
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const dbConfig = sampleDatabases[exercise.database];

  return (
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Exercise Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
              {exercise.id.toUpperCase()}
            </span>
            <span
              className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded uppercase border ${
                exercise.level === 'Cơ bản'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/80'
                  : exercise.level === 'Trung bình'
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/80'
                  : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/80'
              }`}
            >
              {exercise.level}
            </span>
            <span className="text-xs text-slate-400 font-mono">• {exercise.topic}</span>
          </div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            {exercise.title}
          </h1>
        </div>

        {isSolved && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800/80 text-xs font-mono font-semibold shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>ĐÃ HOÀN THÀNH</span>
          </div>
        )}
      </div>

      {/* Grid: 2 Columns - Task info & Target Database */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 8 Cols: Requirements & Code Editor */}
        <div className="lg:col-span-8 space-y-4">
          {/* Problem Statement Card */}
          <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Yêu cầu bài toán</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {exercise.description}
            </p>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Quy cách đầu ra:
              </span>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono">
                {exercise.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SQL Editor Area */}
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                solution.sql
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunTest}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                >
                  <Play className="w-3 h-3 text-slate-500" />
                  <span>Chạy thử</span>
                </button>
                <button
                  onClick={handleCheckSubmission}
                  disabled={isEvaluating}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{isEvaluating ? 'Đang chấm...' : 'Nộp bài & Kiểm tra'}</span>
                </button>
              </div>
            </div>

            <CodeMirror
              value={userSql}
              height="200px"
              extensions={[sql()]}
              theme={darkMode ? 'dark' : 'light'}
              onChange={(val) => setUserSql(val)}
              className="text-xs font-mono"
            />
          </div>

          {/* Validation & Test Results Banner */}
          {validationResult && (
            <div
              className={`p-3.5 rounded-lg border text-xs font-mono space-y-2 transition-all ${
                validationResult.isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-900 text-rose-900 dark:text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold">
                  {validationResult.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                  <span>{validationResult.message}</span>
                </div>
                {validationResult.isCorrect && onSelectNextExercise && (
                  <button
                    onClick={onSelectNextExercise}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                  >
                    <span>Bài tiếp theo</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {validationResult.diagnosticDetails && (
                <div className="p-2 rounded bg-white/60 dark:bg-slate-900/60 border border-current/20 text-[11px] whitespace-pre-wrap">
                  {validationResult.diagnosticDetails}
                </div>
              )}
            </div>
          )}

          {/* Test Run Output Table */}
          {testRunError && (
            <div className="p-3 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs font-mono">
              {testRunError}
            </div>
          )}

          {testRunResult && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                Kết quả chạy thử ({testRunResult.values.length} dòng):
              </span>
              <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800 max-h-48 text-xs font-mono">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 sticky top-0 text-[10px] uppercase tracking-wider font-semibold">
                    <tr>
                      {testRunResult.columns.map((c, i) => (
                        <th key={i} className="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {testRunResult.values.map((row, ri) => (
                      <tr key={ri} className="even:bg-slate-50/50 dark:even:bg-slate-800/20 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        {row.map((val, vi) => (
                          <td key={vi} className="px-2.5 py-1.5 whitespace-nowrap text-slate-800 dark:text-slate-200">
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
          <div className="space-y-2 pt-2">
            {/* Step-by-step Hints */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden bg-white dark:bg-slate-900">
              <button
                onClick={() => setShowHints(!showHints)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Gợi ý từng bước ({exercise.hints.length})</span>
                </span>
                {showHints ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>

              {showHints && (
                <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50/50 dark:bg-slate-900/50">
                  {exercise.hints.map((hint, idx) => {
                    const isOpen = openedHints.includes(idx);
                    return (
                      <div key={idx} className="space-y-1">
                        {!isOpen ? (
                          <button
                            onClick={() => setOpenedHints((prev) => [...prev, idx])}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-mono"
                          >
                            + Mở gợi ý #{idx + 1}
                          </button>
                        ) : (
                          <div className="p-2.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs border border-amber-200 dark:border-amber-900 font-mono">
                            <strong>Gợi ý #{idx + 1}:</strong> {hint}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Reference Solution Unlocked */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden bg-white dark:bg-slate-900">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Lời giải tham khảo & Phân tích</span>
                </span>
                {showSolution ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>

              {showSolution && (
                <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 space-y-3 bg-purple-50/20 dark:bg-purple-950/10">
                  <div className="p-3 rounded-md bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
                    <pre>{exercise.solution}</pre>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    <strong>Giải thích chi tiết:</strong> {exercise.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Database & Schema Reference Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <Database className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>{dbConfig.name}</span>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Bảng trong CSDL:
              </span>
              <div className="space-y-1.5">
                {dbConfig.tables.map((t) => (
                  <div
                    key={t.name}
                    className="p-2 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1 font-mono"
                  >
                    <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between text-[11px]">
                      <span>{t.name}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {t.columns.length} cột
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      {t.columns.map((c) => (c.pk ? `*${c.name}` : c.name)).join(', ')}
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
