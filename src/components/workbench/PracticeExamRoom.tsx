'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  KeyRound,
  Lock,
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

type ExamPracticeMode = 'handwritten' | 'sandbox';

const PAPER_EXAM_CHECKLIST = [
  'GROUP BY đã liệt kê đủ mọi cột không nằm trong hàm tổng hợp (COUNT/SUM/AVG/MAX/MIN) ở SELECT?',
  'Điều kiện lọc trên hàm tổng hợp đặt ở HAVING (không đặt trong WHERE)?',
  'Kiểm tra giá trị trống dùng IS NULL / IS NOT NULL (tuyệt đối không viết = NULL)?',
  'Thủ tục có AS BEGIN ... END và dấu @ trước tham số; Hàm có RETURNS ... AS ... RETURN?',
  'Trigger SQL Server đặt ON TenBang trước AFTER/INSTEAD OF và đọc bảng ảo inserted / deleted?',
];

function formatTimer(sec: number): string {
  const s = Math.max(0, sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export const PracticeExamRoom: React.FC = () => {
  const [selectedExamId, setSelectedExamId] = useState<string>(practiceExamSets[0].id);
  const [paperMode, setPaperMode] = useState<ExamPracticeMode>('handwritten');
  const [examState, setExamState] = useState<'idle' | 'running' | 'submitted'>('idle');
  const [activeQNum, setActiveQNum] = useState<number>(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(EXAM_DURATION_SEC);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showChecklist, setShowChecklist] = useState<boolean>(false);

  // Sample rows per table (like a printed exam paper)
  const [sampleRowsMap, setSampleRowsMap] = useState<Record<string, QueryResult>>({});
  const [expandedSampleTable, setExpandedSampleTable] = useState<string | null>(null);

  // Live SQL test runner inside exam (only enabled in sandbox mode)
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

  // Load 3 sample rows per table for printed-exam style reference
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const SQL = await getSqlInstance();
        const cfg = databasesMap[exam.database];
        const clone = new SQL.Database();
        registerTSqlFunctions(clone);
        clone.run(cfg.initSql);
        const samples: Record<string, QueryResult> = {};
        for (const tbl of cfg.tables) {
          const res = clone.exec(`SELECT * FROM "${tbl.name}" LIMIT 3;`);
          if (res[0]) {
            samples[tbl.name] = {
              columns: res[0].columns,
              values: res[0].values,
            };
          }
        }
        clone.close();
        if (!cancelled) {
          setSampleRowsMap(samples);
          setExpandedSampleTable(cfg.tables[0]?.name || null);
        }
      } catch {
        // ignore sample preview errors
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [exam.database]);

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
    setShowChecklist(false);
    setActiveQNum(1);
    setSecondsLeft(EXAM_DURATION_SEC);
    setExamState('running');
  };

  const handleRunTestSql = async () => {
    if (paperMode === 'handwritten') return;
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
        <div className="max-w-[840px] mx-auto px-6 py-7 space-y-6">
          <div className="space-y-1 border-b border-[#E5E7EB] dark:border-[#242933] pb-4">
            <h1 className="text-[18px] font-semibold">
              Phòng Thi Thực hành SQL (5 câu × 2 điểm · 30 phút)
            </h1>
            <p className="text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
              Cấu trúc chuẩn phòng thi: 3 câu đầu truy vấn cơ bản (6 điểm), 2 câu sau viết Thủ tục / Hàm / Trigger (4 điểm). Có bảng lược đồ kèm dữ liệu mẫu như đề thi giấy.
            </p>
          </div>

          {/* Exam Mode Selector */}
          <div className="space-y-2">
            <div className="text-[12.5px] font-semibold text-[#374151] dark:text-[#D1D5DB]">
              Chọn chế độ làm bài
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaperMode('handwritten')}
                className={`p-3 rounded-[8px] border text-left transition-colors ${
                  paperMode === 'handwritten'
                    ? 'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033]'
                    : 'border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D]'
                }`}
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Thi Viết Tay (Chuẩn phòng thi)</span>
                </div>
                <div className="mt-1 text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  Khóa chạy thử SQL, tắt gợi ý &amp; báo lỗi. Tự soát code bằng mắt rồi nộp chấm 1 lần.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaperMode('sandbox')}
                className={`p-3 rounded-[8px] border text-left transition-colors ${
                  paperMode === 'sandbox'
                    ? 'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033]'
                    : 'border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D]'
                }`}
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold">
                  <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Luyện trên máy (Cho chạy thử)</span>
                </div>
                <div className="mt-1 text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  Cho phép bấm Chạy thử SQL trên CSDL mẫu trong 30 phút trước khi nộp bài.
                </div>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[12.5px] font-semibold text-[#374151] dark:text-[#D1D5DB]">
              Chọn đề thi (4 bộ đề độc lập)
            </div>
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

          <div className="pt-1">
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
              <div className="text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
                {exam.title} · {paperMode === 'handwritten' ? 'Thi Viết Tay' : 'Luyện trên máy'}
              </div>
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

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowChecklist((p) => !p)}
            className={`h-[28px] px-2.5 rounded-[6px] border text-[12px] font-medium inline-flex items-center gap-1.5 ${
              showChecklist
                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933]'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Soát lỗi</span>
          </button>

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

      {/* Main Split: Printed Schema + Sample Rows Left | Question & Handwritten Editor Right */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Printed-Paper Schema & Sample Rows Reference */}
        <aside className="w-[300px] shrink-0 border-r border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] overflow-y-auto p-3 space-y-3 hidden md:block">
          <div className="text-[12px] font-semibold text-[#374151] dark:text-[#D1D5DB]">
            Đề in sẵn: Lược đồ {exam.database}
          </div>
          {dbSchema.map((tbl) => {
            const sample = sampleRowsMap[tbl.name];
            const isSampleOpen = expandedSampleTable === tbl.name;
            return (
              <div key={tbl.name} className="space-y-1 pb-2 border-b border-[#E5E7EB] dark:border-[#242933] last:border-b-0">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                    <TableIcon className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{tbl.name}</span>
                  </div>
                  {sample && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSampleTable(isSampleOpen ? null : tbl.name)
                      }
                      className="text-[11px] font-mono text-[#2563EB] hover:underline"
                    >
                      {isSampleOpen ? 'Ẩn mẫu' : '3 dòng mẫu'}
                    </button>
                  )}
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

                {isSampleOpen && sample && sample.values.length > 0 && (
                  <div className="mt-1.5 overflow-x-auto rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10]">
                    <table className="w-full border-collapse text-left font-mono text-[10px] tabular-nums">
                      <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                        <tr>
                          {sample.columns.map((col, ci) => (
                            <th key={ci} className="px-1.5 py-0.5 whitespace-nowrap font-semibold">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                        {sample.values.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((val, vi) => (
                              <td key={vi} className="px-1.5 py-0.5 whitespace-nowrap">
                                {val === null || val === undefined ? 'NULL' : String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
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

          {showChecklist && (
            <div className="px-4 py-2.5 border-b border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] text-[12px] space-y-1 shrink-0">
              <div className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Checklist tự soát lỗi bằng mắt trước khi nộp bài:
              </div>
              {PAPER_EXAM_CHECKLIST.map((item, idx) => (
                <div key={idx} className="text-[#4B5563] dark:text-[#9CA3AF]">
                  {idx + 1}. {item}
                </div>
              ))}
            </div>
          )}

          {/* SQL Input */}
          <div className="flex-1 flex flex-col min-h-0 p-3 gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                {paperMode === 'handwritten'
                  ? 'Bài viết tay (Không gợi ý · Khóa chạy thử cho đến khi nộp bài)'
                  : 'Trình soạn thảo T-SQL (Chế độ luyện trên máy)'}
              </span>

              {paperMode === 'handwritten' ? (
                <span className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] inline-flex items-center gap-1.5">
                  <Lock className="w-3 h-3" />
                  <span>Khóa chạy thử</span>
                </span>
              ) : (
                <button
                  onClick={handleRunTestSql}
                  disabled={isRunning}
                  className="h-[28px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12px] font-medium inline-flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-[#16A34A]" />
                  <span>{isRunning ? 'Đang chạy...' : 'Chạy thử SQL'}</span>
                </button>
              )}
            </div>

            <textarea
              value={answers[activeQNum] || ''}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [activeQNum]: e.target.value }))
              }
              onKeyDown={(e) => {
                if (paperMode === 'sandbox' && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleRunTestSql();
                }
              }}
              placeholder={
                paperMode === 'handwritten'
                  ? '-- Viết câu lệnh T-SQL bằng tay như trên giấy (chú ý GROUP BY, HAVING, IS NULL, AS BEGIN...END, inserted/deleted)...'
                  : '-- Nhập câu lệnh T-SQL cho Câu hỏi này... (Ctrl+Enter để chạy thử)'
              }
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              className="flex-1 min-h-[150px] w-full p-3 rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[13px] leading-[1.55] focus:outline-none focus:border-[#2563EB] resize-none"
            />

            {/* Live Output Preview (only shown in sandbox mode) */}
            {paperMode === 'sandbox' && (runMessages.length > 0 || runResults.length > 0) && (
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
