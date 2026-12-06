'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Table2,
  HelpCircle,
  Code2,
  BookOpen,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Eye,
} from 'lucide-react';
import { Exercise, QueryResult, ValidationResult } from '@/types';
import { MathText } from './MathText';

interface ExercisePromptBarProps {
  exercise: Exercise | null;
  isPassed: boolean;
  validationResult: ValidationResult | null;
  expectedPreview: QueryResult | null;
  onLoadSolutionToEditor: (sql: string) => void;
  onOpenSyntaxReference: (chapterId: string) => void;
  onNextExercise?: () => void;
}

export const ExercisePromptBar: React.FC<ExercisePromptBarProps> = ({
  exercise,
  isPassed,
  validationResult,
  expectedPreview,
  onLoadSolutionToEditor,
  onOpenSyntaxReference,
  onNextExercise,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showExpected, setShowExpected] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  if (!exercise) {
    return null;
  }

  return (
    <div className="shrink-0 bg-[#F9F9F9] dark:bg-[#252526] border-b border-[#CCCCCC] dark:border-[#3C3C3C] text-[12px] text-[#1E1E1E] dark:text-[#D4D4D4]">
      {/* Compact Title Strip */}
      <div className="px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#E0E0E0] dark:border-[#3C3C3C]">
        <div
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-1.5 cursor-pointer min-w-0 flex-1 basis-[240px]"
        >
          {collapsed ? (
            <ChevronRight className="w-[14px] h-[14px] shrink-0 text-[#5A5A5A]" />
          ) : (
            <ChevronDown className="w-[14px] h-[14px] shrink-0 text-[#5A5A5A]" />
          )}
          <span className="font-sql text-[11px] font-bold px-1.5 py-0.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] shrink-0">
            {exercise.id}
          </span>
          <span className="font-semibold truncate">
            <MathText text={exercise.title} />
          </span>
          <span className="font-sql text-[10px] px-1.5 py-0.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] text-[#5A5A5A] dark:text-[#9D9D9D] shrink-0 hidden sm:inline">
            {exercise.level}
          </span>
          {isPassed && (
            <span className="inline-flex items-center gap-1 font-sql text-[10px] px-1.5 py-0.5 bg-[#E8F5E9] dark:bg-[#1E3320] text-[#2E7D32] dark:text-[#6A9955] border border-[#A5D6A7] dark:border-[#2E7D32] rounded-[2px] shrink-0">
              <CheckCircle2 className="w-[11px] h-[11px]" />
              PASSED
            </span>
          )}
        </div>

        {/* Action toggles */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setShowExpected(!showExpected)}
            className={`px-2 py-0.5 rounded-[3px] border text-[11px] inline-flex items-center gap-1 transition-colors ${
              showExpected
                ? 'bg-[#0078D4] border-[#0078D4] text-white'
                : 'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5]'
            }`}
          >
            <Eye className="w-[11px] h-[11px]" />
            <span>Kết quả mẫu</span>
          </button>

          <button
            onClick={() => setShowHints(!showHints)}
            className={`px-2 py-0.5 rounded-[3px] border text-[11px] inline-flex items-center gap-1 transition-colors ${
              showHints
                ? 'bg-[#0078D4] border-[#0078D4] text-white'
                : 'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5]'
            }`}
          >
            <HelpCircle className="w-[11px] h-[11px]" />
            <span>Gợi ý ({exercise.hints.length})</span>
          </button>

          <button
            onClick={() => setShowSolution(!showSolution)}
            className={`px-2 py-0.5 rounded-[3px] border text-[11px] inline-flex items-center gap-1 transition-colors ${
              showSolution
                ? 'bg-[#0078D4] border-[#0078D4] text-white'
                : 'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5]'
            }`}
          >
            <Code2 className="w-[11px] h-[11px]" />
            <span>Đáp án</span>
          </button>

          <button
            onClick={() => onOpenSyntaxReference(exercise.chapterId)}
            title="Xem cú pháp cô đọng trong Tài liệu tra cứu"
            className="px-2 py-0.5 rounded-[3px] border border-[#CCCCCC] dark:border-[#3C3C3C] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5E5E5] text-[11px] inline-flex items-center gap-1"
          >
            <BookOpen className="w-[11px] h-[11px] text-[#0078D4]" />
            <span className="hidden md:inline">Cú pháp</span>
          </button>
        </div>
      </div>

      {/* Body when expanded */}
      {!collapsed && (
        <div className="px-3.5 py-2.5 space-y-2.5 max-h-[250px] overflow-y-auto">
          {/* Requirement Description */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div className="space-y-1.5 flex-1">
              <p className="text-[12.5px] text-[#1E1E1E] dark:text-[#E5E5E5] leading-[1.6]">
                <MathText text={exercise.description} />
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-sql text-[#5A5A5A] dark:text-[#A0A0A0]">
                <span>Bảng:</span>
                {exercise.relatedTables.map((tbl) => (
                  <span
                    key={tbl}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] text-[#0078D4] dark:text-[#4FC1FF]"
                  >
                    <Table2 className="w-[10px] h-[10px]" />
                    {tbl}
                  </span>
                ))}
                {exercise.requirements.map((req, idx) => (
                  <span key={idx} className="font-sans text-[11.5px] text-[#555555] dark:text-[#B0B0B0]">
                    • <MathText text={req} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Inline Grading Result Diagnostic */}
          {validationResult && (
            <div
              className={`px-2.5 py-1.5 rounded-[2px] border text-[12px] flex items-center justify-between gap-2 ${
                validationResult.isCorrect
                  ? 'bg-[#E8F5E9] dark:bg-[#1E3320] border-[#2E7D32] text-[#1B5E20] dark:text-[#A5D6A7]'
                  : 'bg-[#FDECEA] dark:bg-[#3F2323] border-[#D32F2F] text-[#B71C1C] dark:text-[#F48771]'
              }`}
            >
              <div className="flex items-start gap-2 min-w-0">
                {validationResult.isCorrect ? (
                  <CheckCircle2 className="w-[15px] h-[15px] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-[15px] h-[15px] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <div className="font-semibold">{validationResult.message}</div>
                  {validationResult.diagnosticDetails && (
                    <div className="font-sql text-[11px] opacity-90 mt-0.5 whitespace-pre-wrap">
                      {validationResult.diagnosticDetails}
                    </div>
                  )}
                </div>
              </div>

              {validationResult.isCorrect && onNextExercise && (
                <button
                  onClick={onNextExercise}
                  className="px-2.5 py-1 rounded-[3px] bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-[11px] font-medium inline-flex items-center gap-1 shrink-0"
                >
                  <span>Bài tiếp theo</span>
                  <ArrowRight className="w-[12px] h-[12px]" />
                </button>
              )}
            </div>
          )}

          {/* Expected Output Sample Grid Preview */}
          {showExpected && expectedPreview && (
            <div className="border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-white dark:bg-[#1E1E1E] overflow-hidden">
              <div className="px-2 py-1 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] font-sql text-[11px] font-semibold">
                Kết quả mong đợi (hiển thị tối đa 5 dòng đầu / tổng {expectedPreview.values.length} dòng)
              </div>
              <div className="overflow-x-auto max-h-[120px]">
                <table className="w-full border-collapse text-left font-sql text-[11px] tabular-nums">
                  <thead className="bg-[#F9F9F9] dark:bg-[#252526]">
                    <tr>
                      {expectedPreview.columns.map((c, idx) => (
                        <th
                          key={idx}
                          className="px-2 py-1 border-r border-b border-[#D4D4D4] dark:border-[#3C3C3C] font-semibold whitespace-nowrap"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {expectedPreview.values.slice(0, 5).map((row, ri) => (
                      <tr key={ri}>
                        {row.map((val, vi) => (
                          <td
                            key={vi}
                            className={`px-2 py-0.5 border-r border-b border-[#E5E5E5] dark:border-[#3C3C3C] whitespace-nowrap ${
                              val === null || val === undefined
                                ? 'bg-[#FFF9C4] dark:bg-[#2D2A1B] italic'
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

          {/* Hints List */}
          {showHints && (
            <div className="p-2.5 rounded-[2px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] space-y-1.5 font-sql text-[12px] leading-[1.55]">
              <div className="font-semibold text-[#0078D4] dark:text-[#4FC1FF]">
                Tóm tắt cú pháp & Gợi ý từng bước:
              </div>
              {exercise.syntaxSummary.map((line, i) => (
                <div key={`syn-${i}`} className="text-[#555555] dark:text-[#A0A0A0]">
                  # <MathText text={line} />
                </div>
              ))}
              {exercise.hints.map((h, i) => (
                <div key={`h-${i}`} className="text-[#1E1E1E] dark:text-[#DCDCDC]">
                  [{i + 1}] <MathText text={h} />
                </div>
              ))}
            </div>
          )}

          {/* Reference Solution */}
          {showSolution && (
            <div className="p-2.5 rounded-[2px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-sql text-[11.5px] font-semibold">Đáp án tham khảo:</span>
                <button
                  onClick={() => onLoadSolutionToEditor(exercise.solution)}
                  className="px-2 py-0.5 rounded-[3px] bg-[#0078D4] hover:bg-[#106EBE] text-white text-[11px]"
                >
                  Chép vào Editor
                </button>
              </div>
              <pre className="p-2 bg-[#F3F3F3] dark:bg-[#252526] border border-[#DCDCDC] dark:border-[#3C3C3C] font-sql text-[12px] leading-[1.5] overflow-x-auto whitespace-pre-wrap">
                {exercise.solution}
              </pre>
              <div className="text-[12px] leading-[1.55] text-[#444444] dark:text-[#BBBBBB]">
                <MathText text={exercise.explanation} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
