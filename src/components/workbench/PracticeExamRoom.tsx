'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  KeyRound,
  Play,
  RotateCcw,
  Send,
  Table as TableIcon,
  XCircle,
} from 'lucide-react';
import { practiceExamSets, PracticeExamSet } from '@/data/practiceExams';
import { databasesMap } from '@/data/databases';
import {
  evaluateExerciseSubmission,
  getSqlInstance,
  runTSqlOnDbInstance,
} from '@/engine/sqlEngine';
import { registerTSqlFunctions } from '@/engine/tsqlAdapter';
import { ConsoleMessage, QueryResult, ValidationResult } from '@/types';

const EXAM_DURATION_SEC = 30 * 60;

function formatTimer(sec: number): string {
  const s = Math.max(0, sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export const PracticeExamRoom: React.FC = () => {
  const [selectedExamId, setSelectedExamId] = useState<string>(practiceExamSets[0].id);
  const [examState, setExamState] = useState<'idle' | 'running' | 'submitted'>('idle');
  const [activeQNum, setActiveQNum] = useState<number>(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(EXAM_DURATION_SEC);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Live SQL test runner inside exam
  const [runResults, setRunResults] = useState<QueryResult[]>([]);
  const [runMessages, setRunMessages] = useState<ConsoleMessage[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // Grading results after submit
  const [gradingResults, setGradingResults] = useState<Record<number, ValidationResult>>({});
  const [isGrading, setIsGrading] = useState(false);
  const [expandedSolutions, setExpandedSolutions] = useState<Record<number, boolean>>({});

  const exam: PracticeExamSet = useMemo(
    () => practiceExamSets.find((e) => e.id === selectedExamId) || practiceExamSets[0],
    [selectedExamId]
  );

  const dbSchema = useMemo(() => databasesMap[exam.database]?.tables || [], [exam.database]);
  const activeQuestion = useMemo(
    () => exam.questions.find((q) => q.number === activeQNum) || exam.questions[0],
    [exam, activeQNum]
  );

  const submitRef = useRef<() => Promise<void>>(async () => {});

  const handleSubmitExam = useCallback(async () => {
    if (isGrading || examState === 'submitted') return;
    setIsGrading(true);
    try {
      const graded: Record<number, ValidationResult> = {};
      for (const q of exam.questions) {
        const sql = answers[q.number] || '';
        graded[q.number] = await evaluateExerciseSubmission(sql, q.exercise);
      }
      setGradingResults(graded);
      setExamState('submitted');
    } finally {
      setIsGrading(false);
    }
  }, [answers, exam.questions, examState, isGrading]);

  useEffect(() => {
    submitRef.current = handleSubmitExam;
  }, [handleSubmitExam]);

  useEffect(() => {
    if (examState !== 'running') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examState]);

  const handleStartExam = () => {
    setAnswers({});
    setGradingResults({});
    setRunResults([]);
    setRunMessages([]);
    setExpandedSolutions({});
    setActiveQNum(1);
    setSecondsLeft(EXAM_DURATION_SEC);
    setExamState('running');
  };

  const handleRunTestSql = async () => {
    const code = (answers[activeQNum] || '').trim();
    if (!code) {
      setRunResults([]);
      setRunMessages([{ type: 'warning', text: 'Chưa có câu lệnh SQL để chạy thử.' }]);
      return;
    }

    setIsRunning(true);
    try {
      const SQL = await getSqlInstance();
      const cfg = databasesMap[exam.database];
      const clone = new SQL.Database();
      registerTSqlFunctions(clone);
      clone.run(cfg.initSql);
      clone.run('PRAGMA foreign_keys = ON;');
      const res = runTSqlOnDbInstance(clone, code, exam.database);
      clone.close();
      setRunResults(res.results);
      setRunMessages(res.messages);
    } catch (err: any) {
      setRunResults([]);
      setRunMessages([{ type: 'error', text: err?.message || String(err) }]);
    } finally {
      setIsRunning(false);
    }
  };

  const totalScore = useMemo(() => {
    return exam.questions.reduce(
      (sum, q) => sum + (gradingResults[q.number]?.isCorrect ? q.points : 0),
      0
    );
  }, [exam.questions, gradingResults]);

  const passedCount = useMemo(
    () => exam.questions.filter((q) => gradingResults[q.number]?.isCorrect).length,
    [exam.questions, gradingResults]
  );

  // Idle / Exam Picker Screen
  if (examState === 'idle') {
    return (
      <div className="flex-1 overflow-y-auto bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
        <div className="max-w-[820px] mx-auto px-6 py-8 space-y-6">
          <div className="space-y-1 border-b border-[#E5E7EB] dark:border-[#242933] pb-4">
            <h1 className="text-[18px] font-semibold">
              Phòng Thi Thực hành SQL (5 câu × 2 điểm · 30 phút)
            </h1>
            <p className="text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
              Cấu trúc chuẩn phòng thi: 3 câu đầu truy vấn cơ bản (6 điểm), 2 câu sau viết Thủ tục / Hàm / Trigger (4 điểm). Không có gợi ý hay đáp án trong suốt 30 phút làm bài.
            </p>
          </div>

          <div className="space-y-3">
            {practiceExamSets.map((ex) => {
              const isSelected = ex.id === selectedExamId;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`w-full text-left p-4 rounded-[8px] border transition-colors ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033]'
                      : 'border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold">{ex.title}</span>
                    <span className="font-mono text-[12px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                      CSDL: {ex.database} · 5 câu · 30 phút
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1 text-[12px] text-[#4B5563] dark:text-[#9CA3AF]">
                    {ex.questions.map((q) => (
                      <div key={q.number}>{q.kindLabel} (2đ)</div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={handleStartExam}
              className="h-[36px] px-5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-medium inline-flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              <span>Bắt đầu làm bài (30:00)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Submitted Review Screen
  if (examState === 'submitted') {
    const usedSeconds = EXAM_DURATION_SEC - secondsLeft;
    return (
      <div className="flex-1 overflow-y-auto bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
        <div className="max-w-[920px] mx-auto px-6 py-7 space-y-6">
          <div className="p-4 rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">{exam.title}</div>
              <div className="mt-1 text-[22px] font-mono font-semibold tabular-nums">
                Điểm: {totalScore.toFixed(1)} / 10.0{' '}
                <span className="text-[13px] font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                  ({passedCount}/5 câu đạt · Thời gian: {formatTimer(usedSeconds)})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleStartExam}
                className="h-[32px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[12.5px] font-medium inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Thi lại đề này</span>
              </button>
              <button
                onClick={() => setExamState('idle')}
                className="h-[32px] px-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-medium"
              >
                Chọn đề khác
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {exam.questions.map((q) => {
              const res = gradingResults[q.number];
              const isOk = Boolean(res?.isCorrect);
              const showSol = Boolean(expandedSolutions[q.number]);
              return (
                <div
                  key={q.number}
                  className="rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-semibold">
                      {isOk ? (
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#DC2626]" />
                      )}
                      <span>{q.kindLabel}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[12.5px] font-semibold tabular-nums ${
                          isOk ? 'text-[#16A34A]' : 'text-[#DC2626]'
                        }`}
                      >
                        {isOk ? '2.0' : '0.0'} / 2.0 đ
                      </span>
                      <button
                        onClick={() =>
                          setExpandedSolutions((prev) => ({
                            ...prev,
                            [q.number]: !prev[q.number],
                          }))
                        }
                        className="h-[26px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[11.5px] font-medium"
                      >
                        {showSol ? 'Ẩn đáp án' : 'Xem đáp án'}
                      </button>
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5 text-[12.5px]">
                    <div className="text-[#111827] dark:text-[#F3F4F6]">
                      {q.exercise.businessPrompt || q.exercise.description}
                    </div>
                    {res && (
                      <div
                        className={`p-2.5 rounded-[6px] border font-mono text-[12px] ${
                          isOk
                            ? 'border-[#16A34A]/40 bg-[#F0FDF4] dark:bg-[#0F2417] text-[#15803D] dark:text-[#86EFAC]'
                            : 'border-[#DC2626]/40 bg-[#FEF2F2] dark:bg-[#2A1215] text-[#DC2626] dark:text-[#FCA5A5]'
                        }`}
                      >
                        <div>{res.message}</div>
                        {res.diagnosticDetails && (
                          <div className="mt-1 whitespace-pre-wrap">{res.diagnosticDetails}</div>
                        )}
                      </div>
                    )}

                    <div>
                      <div className="text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                        Bài làm của bạn:
                      </div>
                      <pre className="p-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] font-mono text-[12px] whitespace-pre-wrap">
                        {(answers[q.number] || '').trim() || '(Chưa làm)'}
                      </pre>
                    </div>

                    {showSol && (
                      <div>
                        <div className="text-[11.5px] text-[#2563EB] mb-1">Đáp án chuẩn:</div>
                        <pre className="p-2.5 rounded-[6px] border border-[#2563EB]/40 bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[12px] whitespace-pre-wrap">
                          {q.exercise.solution}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Running Exam Screen
  const isTimeLow = secondsLeft <= 5 * 60;

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      {/* Top Exam Bar */}
      <div className="h-[44px] px-4 border-b border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[13px] font-semibold truncate">{exam.title}</span>
          <div className="flex items-center gap-1">
            {exam.questions.map((q) => {
              const hasCode = Boolean((answers[q.number] || '').trim());
              const isActive = q.number === activeQNum;
              return (
                <button
                  key={q.number}
                  onClick={() => {
                    setActiveQNum(q.number);
                    setRunResults([]);
                    setRunMessages([]);
                  }}
                  className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      hasCode
                        ? isActive
                          ? 'bg-white'
                          : 'bg-[#16A34A]'
                        : 'bg-[#9CA3AF]'
                    }`}
                  />
                  <span>Câu {q.number}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`h-[28px] px-2.5 rounded-[6px] border font-mono text-[13px] font-semibold tabular-nums inline-flex items-center gap-1.5 ${
              isTimeLow
                ? 'border-[#DC2626] text-[#DC2626] bg-[#FEF2F2] dark:bg-[#2A1215]'
                : 'border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>

          <button
            onClick={handleSubmitExam}
            disabled={isGrading}
            className="h-[30px] px-3 rounded-[6px] bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-60 text-white text-[12.5px] font-medium inline-flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isGrading ? 'Đang chấm...' : 'Nộp bài'}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Schema Left + Question & Editor Right */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Compact Schema Reference */}
        <aside className="w-[260px] shrink-0 border-r border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] overflow-y-auto p-3 space-y-3 hidden md:block">
          <div className="text-[12px] font-semibold text-[#374151] dark:text-[#D1D5DB]">
            Lược đồ {exam.database}
          </div>
          {dbSchema.map((tbl) => (
            <div key={tbl.name} className="space-y-1">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                <TableIcon className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{tbl.name}</span>
              </div>
              <div className="pl-4 space-y-0.5 font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                {tbl.columns.map((c) => (
                  <div key={c.name} className="flex items-center gap-1">
                    {c.pk && <KeyRound className="w-2.5 h-2.5 text-[#D97706] shrink-0" />}
                    <span className={c.pk ? 'font-semibold text-[#111827] dark:text-[#F3F4F6]' : ''}>
                      {c.name}
                    </span>
                    <span className="text-[10.5px] opacity-75">({c.type})</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </aside>

        {/* Active Question Workspace */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          {/* Question Prompt */}
          <div className="p-4 border-b border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] space-y-1 shrink-0">
            <div className="flex items-center justify-between text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
              <span className="font-semibold text-[#2563EB]">{activeQuestion.kindLabel}</span>
              <span className="font-mono tabular-nums">Điểm: 2.0 đ</span>
            </div>
            <p className="text-[13.5px] leading-[1.6] text-[#111827] dark:text-[#F3F4F6]">
              {activeQuestion.exercise.businessPrompt || activeQuestion.exercise.description}
            </p>
          </div>

          {/* SQL Input */}
          <div className="flex-1 flex flex-col min-h-0 p-3 gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                Trình soạn thảo T-SQL (Chế độ Thi — không có gợi ý)
              </span>
              <button
                onClick={handleRunTestSql}
                disabled={isRunning}
                className="h-[28px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12px] font-medium inline-flex items-center gap-1.5"
              >
                <Play className="w-3 h-3 text-[#16A34A]" />
                <span>{isRunning ? 'Đang chạy...' : 'Chạy thử SQL'}</span>
              </button>
            </div>

            <textarea
              value={answers[activeQNum] || ''}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [activeQNum]: e.target.value }))
              }
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleRunTestSql();
                }
              }}
              placeholder="-- Nhập câu lệnh T-SQL cho Câu hỏi này... (Ctrl+Enter để chạy thử)"
              spellCheck={false}
              className="flex-1 min-h-[150px] w-full p-3 rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[13px] leading-[1.55] focus:outline-none focus:border-[#2563EB] resize-none"
            />

            {/* Live Output Preview */}
            {(runMessages.length > 0 || runResults.length > 0) && (
              <div className="h-[170px] shrink-0 rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] overflow-auto bg-[#F8F9FA] dark:bg-[#14171D] p-2.5 space-y-2">
                {runMessages.map((m, i) => (
                  <div
                    key={i}
                    className={`font-mono text-[12px] ${
                      m.type === 'error'
                        ? 'text-[#DC2626] dark:text-[#FCA5A5]'
                        : 'text-[#374151] dark:text-[#D1D5DB]'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
                {runResults.map((res, rIdx) => (
                  <table
                    key={rIdx}
                    className="w-full border-collapse text-left font-mono text-[11.5px] tabular-nums bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933]"
                  >
                    <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                      <tr>
                        {res.columns.map((c, ci) => (
                          <th key={ci} className="px-2 py-1 border-r border-[#E5E7EB] dark:border-[#242933]">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                      {res.values.slice(0, 20).map((row, ri) => (
                        <tr key={ri}>
                          {row.map((val, vi) => (
                            <td key={vi} className="px-2 py-1 border-r border-[#E5E7EB] dark:border-[#242933]">
                              {val === null || val === undefined ? 'NULL' : String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
