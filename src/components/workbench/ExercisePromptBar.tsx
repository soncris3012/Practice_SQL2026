'use client';

import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Code2,
  BookOpen,
  ArrowRight,
  Eye,
  Lock,
} from 'lucide-react';
import { Exercise, QueryResult, ValidationResult } from '@/types';
import { MathText } from './MathText';

interface ExercisePromptBarProps {
  exercise: Exercise | null;
  isPassed: boolean;
  validationResult: ValidationResult | null;
  expectedPreview: QueryResult | null;
  examMode?: boolean;
  onToggleExamMode?: () => void;
  onLoadSolutionToEditor: (sql: string) => void;
  onOpenChapterLesson: (chapterId: string) => void;
  onNextExercise?: () => void;
}

export const ExercisePromptBar: React.FC<ExercisePromptBarProps> = ({
  exercise,
  isPassed,
  validationResult,
  expectedPreview,
  examMode: controlledExamMode,
  onToggleExamMode,
  onLoadSolutionToEditor,
  onOpenChapterLesson,
  onNextExercise,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [localExamMode, setLocalExamMode] = useState(false);
  const examMode = controlledExamMode ?? localExamMode;
  const [showExpected, setShowExpected] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState(1);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setShowExpected(false);
    setShowHints(false);
    setRevealedHints(1);
    setShowSolution(false);
  }, [exercise?.id]);

  if (!exercise) {
    return null;
  }

  const isLockedInExam = examMode && !validationResult?.isCorrect;

  const toggleExamMode = () => {
    const next = !examMode;
    if (onToggleExamMode) onToggleExamMode();
    else setLocalExamMode(next);
    if (next) {
      setShowExpected(false);
      setShowHints(false);
      setShowSolution(false);
    }
  };

  return (
    <div className="shrink-0 bg-[#FFFFFF] dark:bg-[#0B0D10] border-b border-[#E5E7EB] dark:border-[#242933] text-[13px] text-[#111827] dark:text-[#F3F4F6]">
      {/* Compact Header Strip */}
      <div className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
        <div
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-2 cursor-pointer min-w-0 flex-1 basis-[240px]"
        >
          {collapsed ? (
            <ChevronRight className="w-[14px] h-[14px] shrink-0 text-[#6B7280]" />
          ) : (
            <ChevronDown className="w-[14px] h-[14px] shrink-0 text-[#6B7280]" />
          )}
          <span className="font-mono text-[12px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
            {exercise.id}
          </span>
          <span className="font-semibold truncate">
            <MathText text={exercise.title} />
          </span>
          <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF] shrink-0 hidden sm:inline">
            · {exercise.level}
          </span>
          {isPassed && (
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#16A34A] dark:text-[#4ADE80] shrink-0 ml-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]" />
              <span>Đã hoàn thành</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            onClick={toggleExamMode}
            title="Ẩn bảng liên quan, ẩn điều kiện chi tiết và khóa Gợi ý / Đáp án để tự làm như đi thi"
            className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors ${
              examMode
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
            }`}
          >
            <Lock className="w-[12px] h-[12px]" />
            <span>Chế độ Thi</span>
          </button>

          <button
            onClick={() => !isLockedInExam && setShowExpected(!showExpected)}
            disabled={isLockedInExam}
            className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
              showExpected
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
            }`}
          >
            <Eye className="w-[12px] h-[12px]" />
            <span>Kết quả mẫu</span>
          </button>

          <button
            onClick={() => !isLockedInExam && setShowHints(!showHints)}
            disabled={isLockedInExam}
            className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
              showHints
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
            }`}
          >
            <HelpCircle className="w-[12px] h-[12px]" />
            <span className="tabular-nums">Gợi ý ({exercise.hints.length})</span>
          </button>

          <button
            onClick={() => !isLockedInExam && setShowSolution(!showSolution)}
            disabled={isLockedInExam}
            className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
              showSolution
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
            }`}
          >
            <Code2 className="w-[12px] h-[12px]" />
            <span>Đáp án</span>
          </button>

          <button
            onClick={() => onOpenChapterLesson(exercise.chapterId)}
            title="Mở bài học lý thuyết của chương này"
            className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] text-[12px] font-medium inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-[12px] h-[12px] text-[#6B7280]" />
            <span className="hidden md:inline">Bài học</span>
          </button>
        </div>
      </div>

      {/* Body when expanded */}
      {!collapsed && (
        <div className="px-3.5 py-2.5 space-y-2.5 max-h-[240px] overflow-y-auto">
          <div className="space-y-1.5">
            <p className="text-[13px] text-[#111827] dark:text-[#F3F4F6] leading-[1.6]">
              <MathText
                text={
                  examMode && exercise.businessPrompt
                    ? exercise.businessPrompt
                    : exercise.description
                }
              />
            </p>
            {examMode ? (
              <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Đang bật Chế độ Thi: tự tra cứu bảng/cột ở Object Explorer bên trái.
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                <span>Bảng liên quan:</span>
                {exercise.relatedTables.map((tbl) => (
                  <code
                    key={tbl}
                    className="font-mono text-[12px] text-[#111827] dark:text-[#F3F4F6] bg-[#F8F9FA] dark:bg-[#14171D] px-1.5 py-0.5 border border-[#E5E7EB] dark:border-[#242933] rounded-[6px]"
                  >
                    {tbl}
                  </code>
                ))}
                {exercise.requirements.map((req, idx) => (
                  <span key={idx}>
                    · <MathText text={req} />
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Grading Diagnostic */}
          {validationResult && (
            <div
              className={`px-3 py-2 rounded-[8px] border text-[12.5px] flex items-center justify-between gap-3 bg-[#F8F9FA] dark:bg-[#14171D] ${
                validationResult.isCorrect
                  ? 'border-[#16A34A] dark:border-[#4ADE80]'
                  : 'border-[#DC2626] dark:border-[#F87171]'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                    validationResult.isCorrect
                      ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                      : 'bg-[#DC2626] dark:bg-[#F87171]'
                  }`}
                />
                <div className="min-w-0">
                  <div className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                    {validationResult.message}
                  </div>
                  {validationResult.diagnosticDetails && (
                    <div className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] mt-0.5 whitespace-pre-wrap">
                      {validationResult.diagnosticDetails}
                    </div>
                  )}
                </div>
              </div>

              {validationResult.isCorrect && onNextExercise && (
                <button
                  onClick={onNextExercise}
                  className="h-[28px] px-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium inline-flex items-center gap-1.5 shrink-0"
                >
                  <span>Bài tiếp theo</span>
                  <ArrowRight className="w-[12px] h-[12px]" />
                </button>
              )}
            </div>
          )}

          {/* Expected Output Sample Grid (Single flat container, zero nested cards) */}
          {showExpected && expectedPreview && (
            <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-hidden">
              <div className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] font-mono text-[11.5px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                Kết quả mẫu (tối đa 5 / {expectedPreview.values.length} dòng)
              </div>
              <div className="overflow-x-auto max-h-[130px]">
                <table className="w-full border-collapse text-left font-mono text-[12px] tabular-nums">
                  <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                    <tr>
                      {expectedPreview.columns.map((c, idx) => (
                        <th
                          key={idx}
                          className="px-2.5 py-1.5 border-r last:border-r-0 border-[#E5E7EB] dark:border-[#242933] font-semibold whitespace-nowrap"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                    {expectedPreview.values.slice(0, 5).map((row, ri) => (
                      <tr key={ri}>
                        {row.map((val, vi) => (
                          <td
                            key={vi}
                            className={`px-2.5 py-1 border-r last:border-r-0 border-[#E5E7EB] dark:border-[#242933] whitespace-nowrap ${
                              val === null || val === undefined
                                ? 'text-[#6B7280] dark:text-[#9CA3AF] italic'
                                : ''
                            }`}
                          >
                            {val === null || val === undefined ? 'NULL' : String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Progressive Hints */}
          {showHints && (
            <div className="p-3 rounded-[8px] bg-[#F8F9FA] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] space-y-2 text-[12.5px] leading-[1.6]">
              {exercise.hints.slice(0, revealedHints).map((h, i) => (
                <div key={`h-${i}`} className="text-[#111827] dark:text-[#E5E7EB]">
                  Gợi ý {i + 1}: <MathText text={h} />
                </div>
              ))}
              {revealedHints >= exercise.hints.length &&
                exercise.syntaxSummary.map((line, i) => (
                  <div
                    key={`syn-${i}`}
                    className="font-mono text-[12px] text-[#6B7280] dark:text-[#9CA3AF]"
                  >
                    <MathText text={line} />
                  </div>
                ))}
              {revealedHints < exercise.hints.length && (
                <button
                  onClick={() => setRevealedHints((c) => c + 1)}
                  className="h-[26px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:border-[#2563EB] text-[11.5px] font-medium text-[#2563EB]"
                >
                  Mở gợi ý tiếp theo ({revealedHints}/{exercise.hints.length})
                </button>
              )}
            </div>
          )}

          {/* Reference Solution (Single flat divided block, zero nested inner bordered pre) */}
          {showSolution && (
            <div className="rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] divide-y divide-[#E5E7EB] dark:divide-[#242933] overflow-hidden">
              <div className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#14171D] flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                  Đáp án tham khảo
                </span>
                <button
                  onClick={() => onLoadSolutionToEditor(exercise.solution)}
                  className="h-[26px] px-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] font-medium"
                >
                  Chép vào Editor
                </button>
              </div>
              <pre className="p-3 bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[12.5px] leading-[1.55] overflow-x-auto whitespace-pre-wrap">
                {exercise.solution}
              </pre>
              {exercise.explanation && (
                <div className="px-3 py-2 bg-[#F8F9FA] dark:bg-[#14171D] text-[12.5px] leading-[1.55] text-[#4B5563] dark:text-[#9CA3AF]">
                  <MathText text={exercise.explanation} />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
