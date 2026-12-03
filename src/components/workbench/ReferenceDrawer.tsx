'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  Code2,
  Calculator,
  CheckCircle2,
  XCircle,
  Key,
  ChevronRight,
  ChevronDown,
  FileText,
  GraduationCap,
  Table2,
  RotateCcw,
} from 'lucide-react';
import { tsqlCheatSheets } from '@/data/cheatSheet';
import { courseChapters } from '@/data/courseData';
import { examTips, comparisonTables } from '@/data/summaryData';
import { mockFinalExam } from '@/data/mockExamData';
import {
  parseFDs,
  computeClosure,
  findAllKeys,
  analyzeNormalForms,
} from '@/lib/normalizationEngine';
import { DatabaseId } from '@/types';

interface ReferenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  focusChapterId?: string | null;
  onInsertSqlExample: (sql: string, dbId?: DatabaseId) => void;
}

export const ReferenceDrawer: React.FC<ReferenceDrawerProps> = ({
  isOpen,
  onClose,
  focusChapterId,
  onInsertSqlExample,
}) => {
  const [activeTab, setActiveTab] = useState<'syntax' | 'comparisons' | 'norm' | 'quiz'>('syntax');
  const [expandedLectureCh, setExpandedLectureCh] = useState<string | null>(null);

  // Normalization tool state
  const [attributesInput, setAttributesInput] = useState('A, B, C, D, E, G');
  const [fdsInput, setFdsInput] = useState('AB -> C\nC -> A\nBC -> D\nACD -> B\nD -> EG\nBE -> C\nCG -> BD');
  const [targetClosureInput, setTargetClosureInput] = useState('A, B');
  const [closureResult, setClosureResult] = useState<{ closure: string[]; steps: string[] } | null>(null);
  const [keysResult, setKeysResult] = useState<any | null>(null);
  const [nfResult, setNfResult] = useState<any | null>(null);

  // Quiz state
  const [selectedQuizId, setSelectedQuizId] = useState('mock-final-exam');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (focusChapterId) {
      setActiveTab('syntax');
      setExpandedLectureCh(focusChapterId);
    }
  }, [focusChapterId]);

  if (!isOpen) return null;

  const availableQuizzes = [
    { id: 'mock-final-exam', title: 'Đề thi thử tổng hợp (40 câu)', quiz: mockFinalExam },
    ...courseChapters
      .filter((c) => c.quiz)
      .map((c) => ({
        id: c.quiz!.id,
        title: `Chương ${c.chapterNumber}: ${c.shortTitle}`,
        quiz: c.quiz!,
      })),
  ];
  const currentQuiz = availableQuizzes.find((q) => q.id === selectedQuizId)?.quiz || mockFinalExam;

  const parseAttrs = (str: string) =>
    str
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

  const handleRunNorm = (mode: 'closure' | 'keys' | 'nf') => {
    const attrs = parseAttrs(attributesInput);
    const fds = parseFDs(fdsInput);
    if (mode === 'closure') {
      setClosureResult(computeClosure(parseAttrs(targetClosureInput), fds, true));
    } else if (mode === 'keys') {
      setKeysResult(findAllKeys(attrs, fds));
    } else {
      setNfResult(analyzeNormalForms(attrs, fds));
    }
  };

  let quizCorrectCount = 0;
  if (quizSubmitted) {
    currentQuiz.questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) quizCorrectCount++;
    });
  }

  return (
    <div className="fixed inset-y-0 right-0 top-[38px] bottom-[24px] w-full sm:w-[560px] z-40 bg-white dark:bg-[#1E1E1E] border-l border-[#CCCCCC] dark:border-[#3C3C3C] flex flex-col text-[12px] text-[#1E1E1E] dark:text-[#D4D4D4]">
      {/* Drawer Top Header */}
      <div className="h-[32px] shrink-0 px-3 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-[12px]">
          <BookOpen className="w-[14px] h-[14px] text-[#0078D4]" />
          <span>Tài liệu tra cứu nhanh (13 Chương PDF)</span>
        </div>
        <button
          onClick={onClose}
          title="Đóng ngăn kéo tra cứu"
          className="p-1 rounded-[2px] hover:bg-[#E0E0E0] dark:hover:bg-[#3E3E42]"
        >
          <X className="w-[14px] h-[14px]" />
        </button>
      </div>

      {/* Drawer Sub-tabs */}
      <div className="h-[28px] shrink-0 bg-[#EAEAEA] dark:bg-[#252526] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-stretch text-[11px] font-medium">
        <button
          onClick={() => setActiveTab('syntax')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 ${
            activeTab === 'syntax'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D]'
          }`}
        >
          <Code2 className="w-[12px] h-[12px]" />
          <span>Cú pháp & Bài giảng</span>
        </button>
        <button
          onClick={() => setActiveTab('comparisons')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 ${
            activeTab === 'comparisons'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D]'
          }`}
        >
          <Table2 className="w-[12px] h-[12px]" />
          <span>So sánh & Bẫy thi</span>
        </button>
        <button
          onClick={() => setActiveTab('norm')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 ${
            activeTab === 'norm'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D]'
          }`}
        >
          <Calculator className="w-[12px] h-[12px]" />
          <span>Chuẩn hóa</span>
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 ${
            activeTab === 'quiz'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D]'
          }`}
        >
          <GraduationCap className="w-[12px] h-[12px]" />
          <span>Trắc nghiệm</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* TAB 1: SYNTAX CHEAT SHEET + SOURCE CHAPTER NOTES */}
        {activeTab === 'syntax' && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              <div className="font-semibold text-[11px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Tóm tắt cú pháp & Quy tắc cốt lõi (Cheat-Sheet)
              </div>
              {tsqlCheatSheets.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526]"
                >
                  <div className="px-2.5 py-1.5 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#DCDCDC] dark:border-[#3C3C3C] flex items-center justify-between gap-2">
                    <span className="font-semibold text-[12px]">{item.title}</span>
                    <span className="font-sql text-[10px] text-[#5A5A5A] dark:text-[#9D9D9D] shrink-0">
                      {item.chapterRange}
                    </span>
                  </div>
                  <div className="p-2.5 space-y-2">
                    <ul className="space-y-1 font-sql text-[11px] text-[#1E1E1E] dark:text-[#D4D4D4]">
                      {item.syntaxLines.map((ln, idx) => (
                        <li key={idx} className="leading-snug">
                          • {ln}
                        </li>
                      ))}
                    </ul>
                    <div className="border border-[#DCDCDC] dark:border-[#3C3C3C] bg-white dark:bg-[#1E1E1E] rounded-[2px]">
                      <div className="px-2 py-1 border-b border-[#E5E5E5] dark:border-[#3C3C3C] flex items-center justify-between text-[10px] font-sql text-[#5A5A5A]">
                        <span>{item.sourceRef}</span>
                        <button
                          onClick={() => onInsertSqlExample(item.codeExample, item.targetDb)}
                          className="px-1.5 py-0.5 rounded-[3px] bg-[#0078D4] text-white text-[10px] hover:bg-[#106EBE]"
                        >
                          Chạy thử trong Editor
                        </button>
                      </div>
                      <pre className="p-2 font-sql text-[11px] overflow-x-auto whitespace-pre-wrap">
                        {item.codeExample}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable Full Lecture Archive (13 Chapters from BaiGiang1-13.pdf) */}
            <div className="space-y-2 pt-2 border-t border-[#CCCCCC] dark:border-[#3C3C3C]">
              <div className="font-semibold text-[11px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Kho tóm tắt 13 Chương Bài Giảng Gốc (Slide Reference)
              </div>
              <div className="border border-[#CCCCCC] dark:border-[#3C3C3C] divide-y divide-[#E0E0E0] dark:divide-[#3C3C3C] rounded-[2px]">
                {courseChapters.map((ch) => {
                  const isOpen = expandedLectureCh === ch.id;
                  return (
                    <div key={ch.id}>
                      <button
                        onClick={() => setExpandedLectureCh(isOpen ? null : ch.id)}
                        className="w-full px-2.5 py-1.5 bg-[#F3F3F3] dark:bg-[#252526] hover:bg-[#E8E8E8] dark:hover:bg-[#2D2D30] flex items-center justify-between text-left text-[11px] font-medium"
                      >
                        <span className="flex items-center gap-1.5 min-w-0 truncate">
                          {isOpen ? (
                            <ChevronDown className="w-[12px] h-[12px] shrink-0" />
                          ) : (
                            <ChevronRight className="w-[12px] h-[12px] shrink-0" />
                          )}
                          <span className="truncate">{ch.title}</span>
                        </span>
                        <span className="font-sql text-[10px] text-[#5A5A5A] ml-2 shrink-0">
                          {ch.pdfFilename}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="p-2.5 bg-white dark:bg-[#1E1E1E] space-y-3 text-[11px]">
                          {ch.lessons.map((les) => (
                            <div
                              key={les.id}
                              className="p-2 border border-[#DCDCDC] dark:border-[#3C3C3C] rounded-[2px] space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2 font-semibold">
                                <span>{les.title}</span>
                                <span className="font-sql text-[10px] text-[#0078D4] shrink-0 flex items-center gap-1">
                                  <FileText className="w-[10px] h-[10px]" />
                                  {les.source.slides}
                                </span>
                              </div>
                              {les.definitions.slice(0, 3).map((d, di) => (
                                <div key={di} className="text-[#444444] dark:text-[#CCCCCC]">
                                  <strong className="font-sql">{d.term}:</strong> {d.definition}
                                </div>
                              ))}
                              {les.formulasAndRules.map((f, fi) => (
                                <div
                                  key={fi}
                                  className="p-1.5 bg-[#F3F3F3] dark:bg-[#252526] border-l-2 border-[#0078D4] font-sql text-[10px]"
                                >
                                  <div>{f.name}: {f.formula}</div>
                                </div>
                              ))}
                              <ul className="space-y-0.5 text-[#5A5A5A] dark:text-[#9D9D9D]">
                                {les.summary.map((s, si) => (
                                  <li key={si}>- {s}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPARISONS & EXAM TIPS */}
        {activeTab === 'comparisons' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="font-semibold text-[11px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Các lỗi sai và bẫy đề thi thường gặp
              </div>
              {examTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] space-y-1 text-[11px]"
                >
                  <div className="font-semibold text-[12px]">
                    {idx + 1}. {tip.title}
                  </div>
                  <div className="font-sql text-[#0078D4] dark:text-[#4FC1FF]">
                    Quy tắc: {tip.rule}
                  </div>
                  <div className="text-[#D32F2F] dark:text-[#F48771]">
                    Lỗi hay gặp: {tip.trap}
                  </div>
                  <div className="text-[#2E7D32] dark:text-[#6A9955]">
                    Khắc phục: {tip.howToAvoid}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2 border-t border-[#CCCCCC] dark:border-[#3C3C3C]">
              <div className="font-semibold text-[11px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Bảng đối chiếu khái niệm
              </div>
              {comparisonTables.map((tbl, idx) => (
                <div
                  key={idx}
                  className="border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] overflow-hidden"
                >
                  <div className="px-2.5 py-1.5 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] font-semibold text-[11px]">
                    {tbl.title}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[11px]">
                      <thead className="bg-[#FAFAFA] dark:bg-[#252526]">
                        <tr>
                          {tbl.columns.map((c, ci) => (
                            <th
                              key={ci}
                              className="px-2 py-1 border-r border-b border-[#DCDCDC] dark:border-[#3C3C3C] font-semibold"
                            >
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-2 py-1 border-r border-b border-[#E5E5E5] dark:border-[#3C3C3C]"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: NORMALIZATION TOOL */}
        {activeTab === 'norm' && (
          <div className="space-y-3">
            <div className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] space-y-2.5">
              <div>
                <label className="block text-[11px] font-sql font-semibold mb-1">
                  Tập thuộc tính R:
                </label>
                <input
                  type="text"
                  value={attributesInput}
                  onChange={(e) => setAttributesInput(e.target.value)}
                  className="w-full px-2 py-1 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-sql font-semibold mb-1">
                  Tập phụ thuộc hàm F (mỗi dòng 1 PTH):
                </label>
                <textarea
                  rows={5}
                  value={fdsInput}
                  onChange={(e) => setFdsInput(e.target.value)}
                  className="w-full px-2 py-1 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-sql font-semibold mb-1">
                  Tập X cần tính bao đóng (X+):
                </label>
                <input
                  type="text"
                  value={targetClosureInput}
                  onChange={(e) => setTargetClosureInput(e.target.value)}
                  className="w-full px-2 py-1 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px]"
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => handleRunNorm('closure')}
                  className="py-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] font-medium text-[11px]"
                >
                  Tính X+
                </button>
                <button
                  onClick={() => handleRunNorm('keys')}
                  className="py-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] font-medium text-[11px]"
                >
                  Tìm khóa
                </button>
                <button
                  onClick={() => handleRunNorm('nf')}
                  className="py-1.5 rounded-[3px] bg-[#0078D4] text-white hover:bg-[#106EBE] font-medium text-[11px]"
                >
                  Kiểm tra NF
                </button>
              </div>
            </div>

            {closureResult && (
              <div className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px] space-y-1">
                <div className="font-bold text-[#0078D4]">
                  ({targetClosureInput})+ = &#123; {closureResult.closure.join(', ')} &#125;
                </div>
                {closureResult.steps.map((st, idx) => (
                  <div key={idx} className="text-[#5A5A5A] dark:text-[#9D9D9D]">
                    {st}
                  </div>
                ))}
              </div>
            )}

            {keysResult && (
              <div className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px] space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Key className="w-[12px] h-[12px] text-[#B26A00]" />
                  <span>
                    Khóa ({keysResult.keys.length}):{' '}
                    {keysResult.keys.map((k: string[]) => `(${k.join('')})`).join(', ')}
                  </span>
                </div>
                {keysResult.steps.map((st: string, idx: number) => (
                  <div key={idx} className="text-[#5A5A5A] dark:text-[#9D9D9D]">
                    {st}
                  </div>
                ))}
              </div>
            )}

            {nfResult && (
              <div className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[11px] space-y-1.5">
                <div className="flex items-center justify-between font-bold">
                  <span>Dạng chuẩn cao nhất:</span>
                  <span className="px-1.5 py-0.5 bg-[#0078D4] text-white rounded-[2px]">
                    {nfResult.highestNormalForm}
                  </span>
                </div>
                {[
                  { label: '1NF', ok: nfResult.is1NF },
                  { label: '2NF', ok: nfResult.is2NF },
                  { label: '3NF', ok: nfResult.is3NF },
                  { label: 'BCNF', ok: nfResult.isBCNF },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-1.5">
                    {row.ok ? (
                      <CheckCircle2 className="w-[12px] h-[12px] text-[#2E7D32]" />
                    ) : (
                      <XCircle className="w-[12px] h-[12px] text-[#D32F2F]" />
                    )}
                    <span>{row.label}: {row.ok ? 'Thỏa mãn' : 'Vi phạm'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: QUICK QUIZ */}
        {activeTab === 'quiz' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <select
                value={selectedQuizId}
                onChange={(e) => {
                  setSelectedQuizId(e.target.value);
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="flex-1 px-2 py-1 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] text-[11px]"
              >
                {availableQuizzes.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.title}
                  </option>
                ))}
              </select>
              <button
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="px-2 py-1 rounded-[3px] border border-[#CCCCCC] dark:border-[#3C3C3C] text-[11px] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-[11px] h-[11px]" />
                <span>Làm lại</span>
              </button>
            </div>

            {quizSubmitted && (
              <div className="p-2 border border-[#0078D4] bg-[#E5F1FB] dark:bg-[#094771] rounded-[2px] font-sql text-[12px] font-semibold">
                Kết quả: {quizCorrectCount}/{currentQuiz.questions.length} câu đúng (
                {((quizCorrectCount / currentQuiz.questions.length) * 10).toFixed(1)}/10 điểm)
              </div>
            )}

            <div className="space-y-3">
              {currentQuiz.questions.map((q, qi) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-2.5 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] space-y-2 bg-[#FAFAFA] dark:bg-[#252526]"
                  >
                    <div className="font-medium text-[12px]">
                      <span className="font-sql text-[#0078D4] mr-1">Câu {qi + 1}:</span>
                      {q.question}
                    </div>
                    {q.codeSnippet && (
                      <pre className="p-2 bg-white dark:bg-[#1E1E1E] border border-[#DCDCDC] dark:border-[#3C3C3C] font-sql text-[11px] overflow-x-auto">
                        {q.codeSnippet}
                      </pre>
                    )}
                    <div className="space-y-1">
                      {q.options?.map((opt, oi) => {
                        const isSel = chosen === opt;
                        const isRight = opt === q.correctAnswer;
                        let style =
                          'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5]';
                        if (isSel && !quizSubmitted) {
                          style = 'bg-[#E5F1FB] dark:bg-[#094771] border-[#0078D4] font-semibold';
                        } else if (quizSubmitted) {
                          if (isRight) {
                            style = 'bg-[#E8F5E9] dark:bg-[#1E3320] border-[#2E7D32] font-semibold';
                          } else if (isSel && !isRight) {
                            style = 'bg-[#FDECEA] dark:bg-[#3F2323] border-[#D32F2F]';
                          }
                        }
                        return (
                          <button
                            key={oi}
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                            }
                            className={`w-full px-2 py-1 text-left border rounded-[2px] text-[11px] flex items-center gap-2 ${style}`}
                          >
                            <span className="font-sql font-bold">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] pt-1 border-t border-[#E0E0E0] dark:border-[#3C3C3C]">
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <button
                onClick={() => setQuizSubmitted(true)}
                className="w-full py-1.5 rounded-[3px] bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold text-[12px]"
              >
                Nộp bài trắc nghiệm
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
