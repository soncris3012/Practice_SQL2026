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
import { MathText } from './MathText';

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
    <div className="fixed inset-y-0 right-0 top-[38px] bottom-[24px] w-full sm:w-[660px] max-w-[92vw] z-40 bg-white dark:bg-[#1E1E1E] border-l border-[#CCCCCC] dark:border-[#3C3C3C] flex flex-col text-[12.5px] text-[#1E1E1E] dark:text-[#D4D4D4]">
      {/* Drawer Top Header */}
      <div className="h-[34px] shrink-0 px-3.5 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-[12.5px]">
          <BookOpen className="w-[15px] h-[15px] text-[#0078D4]" />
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
      <div className="h-[32px] shrink-0 bg-[#EAEAEA] dark:bg-[#252526] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-stretch text-[11.5px] font-medium">
        <button
          onClick={() => setActiveTab('syntax')}
          className={`flex-1 px-2 flex items-center justify-center gap-1.5 border-b-2 ${
            activeTab === 'syntax'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-[#D4D4D4]'
          }`}
        >
          <Code2 className="w-[13px] h-[13px]" />
          <span>Cú pháp & Bài giảng</span>
        </button>
        <button
          onClick={() => setActiveTab('comparisons')}
          className={`flex-1 px-2 flex items-center justify-center gap-1.5 border-b-2 ${
            activeTab === 'comparisons'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-[#D4D4D4]'
          }`}
        >
          <Table2 className="w-[13px] h-[13px]" />
          <span>So sánh & Bẫy thi</span>
        </button>
        <button
          onClick={() => setActiveTab('norm')}
          className={`flex-1 px-2 flex items-center justify-center gap-1.5 border-b-2 ${
            activeTab === 'norm'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-[#D4D4D4]'
          }`}
        >
          <Calculator className="w-[13px] h-[13px]" />
          <span>Chuẩn hóa</span>
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 px-2 flex items-center justify-center gap-1.5 border-b-2 ${
            activeTab === 'quiz'
              ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-[#D4D4D4]'
          }`}
        >
          <GraduationCap className="w-[13px] h-[13px]" />
          <span>Trắc nghiệm</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* TAB 1: SYNTAX CHEAT SHEET + SOURCE CHAPTER NOTES */}
        {activeTab === 'syntax' && (
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="font-semibold text-[11.5px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Tóm tắt cú pháp & Quy tắc cốt lõi (Cheat-Sheet)
              </div>
              {tsqlCheatSheets.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526]"
                >
                  <div className="px-3 py-2 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#DCDCDC] dark:border-[#3C3C3C] flex items-center justify-between gap-2">
                    <span className="font-semibold text-[12.5px]">
                      <MathText text={item.title} />
                    </span>
                    <span className="font-sql text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] shrink-0">
                      {item.chapterRange}
                    </span>
                  </div>
                  <div className="p-3 space-y-2.5">
                    <ul className="space-y-1.5 font-sql text-[12px] text-[#1E1E1E] dark:text-[#E0E0E0]">
                      {item.syntaxLines.map((ln, idx) => (
                        <li key={idx} className="leading-[1.6]">
                          • <MathText text={ln} />
                        </li>
                      ))}
                    </ul>
                    <div className="border border-[#DCDCDC] dark:border-[#3C3C3C] bg-white dark:bg-[#1E1E1E] rounded-[2px]">
                      <div className="px-2.5 py-1.5 border-b border-[#E5E5E5] dark:border-[#3C3C3C] flex items-center justify-between text-[11px] font-sql text-[#5A5A5A] dark:text-[#9D9D9D]">
                        <span>{item.sourceRef}</span>
                        <button
                          onClick={() => onInsertSqlExample(item.codeExample, item.targetDb)}
                          className="px-2 py-0.5 rounded-[3px] bg-[#0078D4] text-white text-[11px] hover:bg-[#106EBE]"
                        >
                          Chạy thử trong Editor
                        </button>
                      </div>
                      <pre className="p-2.5 font-sql text-[12px] leading-[1.55] overflow-x-auto whitespace-pre-wrap">
                        {item.codeExample}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable Full Lecture Archive (13 Chapters from BaiGiang1-13.pdf) */}
            <div className="space-y-2.5 pt-3 border-t border-[#CCCCCC] dark:border-[#3C3C3C]">
              <div className="font-semibold text-[11.5px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Kho tóm tắt 13 Chương Bài Giảng Gốc (Slide Reference)
              </div>
              <div className="border border-[#CCCCCC] dark:border-[#3C3C3C] divide-y divide-[#E0E0E0] dark:divide-[#3C3C3C] rounded-[2px]">
                {courseChapters.map((ch) => {
                  const isOpen = expandedLectureCh === ch.id;
                  return (
                    <div key={ch.id}>
                      <button
                        onClick={() => setExpandedLectureCh(isOpen ? null : ch.id)}
                        className="w-full px-3 py-2 bg-[#F3F3F3] dark:bg-[#252526] hover:bg-[#E8E8E8] dark:hover:bg-[#2D2D30] flex items-center justify-between text-left text-[12px] font-medium"
                      >
                        <span className="flex items-center gap-2 min-w-0 truncate">
                          {isOpen ? (
                            <ChevronDown className="w-[14px] h-[14px] shrink-0" />
                          ) : (
                            <ChevronRight className="w-[14px] h-[14px] shrink-0" />
                          )}
                          <span className="truncate">
                            <MathText text={ch.title} />
                          </span>
                        </span>
                        <span className="font-sql text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] ml-2 shrink-0">
                          {ch.pdfFilename}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="p-3 bg-white dark:bg-[#1E1E1E] space-y-3.5 text-[12.5px]">
                          {ch.lessons.map((les) => (
                            <div
                              key={les.id}
                              className="p-3 border border-[#DCDCDC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FCFCFC] dark:bg-[#222224] space-y-2.5"
                            >
                              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#EAEAEA] dark:border-[#333336]">
                                <span className="font-semibold text-[13px] text-[#111111] dark:text-[#F0F0F0]">
                                  <MathText text={les.title} />
                                </span>
                                <span className="font-sql text-[11px] text-[#0078D4] dark:text-[#4FC1FF] shrink-0 flex items-center gap-1">
                                  <FileText className="w-[11px] h-[11px]" />
                                  {les.source.slides}
                                </span>
                              </div>

                              {les.definitions.length > 0 && (
                                <div className="space-y-1.5">
                                  {les.definitions.map((d, di) => (
                                    <div
                                      key={di}
                                      className="text-[12.5px] leading-[1.65] text-[#2C2C2C] dark:text-[#D8D8D8]"
                                    >
                                      <strong className="font-semibold text-[#111111] dark:text-[#F2F2F2]">
                                        <MathText text={d.term} />:
                                      </strong>{' '}
                                      <MathText text={d.definition} />
                                      {d.note && (
                                        <span className="ml-1.5 font-sql text-[11.5px] text-[#5A5A5A] dark:text-[#9D9D9D]">
                                          (<MathText text={d.note} />)
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {les.formulasAndRules.map((f, fi) => (
                                <div
                                  key={fi}
                                  className="p-2.5 bg-[#F4F8FC] dark:bg-[#1B2632] border border-[#DCE6F2] dark:border-[#2A3F54] border-l-[3px] border-l-[#0078D4] rounded-[2px] space-y-1"
                                >
                                  <div className="text-[11.5px] font-semibold text-[#005A9E] dark:text-[#75BEFF]">
                                    <MathText text={f.name} />
                                  </div>
                                  <div className="font-sql text-[12.5px] leading-[1.6] font-semibold text-[#1E1E1E] dark:text-[#FFFFFF]">
                                    <MathText text={f.formula} />
                                  </div>
                                  {f.explanation && (
                                    <div className="text-[12px] leading-[1.6] text-[#444444] dark:text-[#C8C8C8]">
                                      <MathText text={f.explanation} />
                                    </div>
                                  )}
                                </div>
                              ))}

                              {les.examples && les.examples.length > 0 && (
                                <details className="border border-[#DCDCDC] dark:border-[#3C3C3C] rounded-[2px] bg-white dark:bg-[#1E1E1E]">
                                  <summary className="px-2.5 py-1.5 cursor-pointer text-[11.5px] font-semibold text-[#0078D4] dark:text-[#4FC1FF] bg-[#F5F5F5] dark:bg-[#2A2A2D] select-none">
                                    Ví dụ minh họa: <MathText text={les.examples[0].title} />
                                  </summary>
                                  <div className="p-2.5 space-y-1.5 text-[12px] leading-[1.6]">
                                    <div className="text-[#2C2C2C] dark:text-[#DCDCDC]">
                                      <span className="font-semibold">Đề: </span>
                                      <MathText text={les.examples[0].problem} />
                                    </div>
                                    <pre className="p-2 bg-[#F8F8F8] dark:bg-[#252526] border border-[#E5E5E5] dark:border-[#3C3C3C] font-sql text-[11.5px] leading-[1.6] whitespace-pre-wrap overflow-x-auto text-[#1E1E1E] dark:text-[#E5E5E5]">
                                      <MathText text={les.examples[0].solution} />
                                    </pre>
                                    {les.examples[0].explanation && (
                                      <div className="text-[#555555] dark:text-[#B0B0B0]">
                                        <MathText text={les.examples[0].explanation} />
                                      </div>
                                    )}
                                  </div>
                                </details>
                              )}

                              <ul className="space-y-1 pt-1 border-t border-[#EEEEEE] dark:border-[#333336] text-[12px] leading-[1.6] text-[#4A4A4A] dark:text-[#B8B8B8]">
                                {les.summary.map((s, si) => (
                                  <li key={si}>
                                    • <MathText text={s} />
                                  </li>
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
          <div className="space-y-5">
            <div className="space-y-2.5">
              <div className="font-semibold text-[11.5px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Các lỗi sai và bẫy đề thi thường gặp
              </div>
              {examTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] space-y-1.5 text-[12.5px] leading-[1.6]"
                >
                  <div className="font-semibold text-[13px] text-[#111111] dark:text-[#F0F0F0]">
                    {idx + 1}. <MathText text={tip.title} />
                  </div>
                  <div className="font-sql text-[12px] text-[#005A9E] dark:text-[#4FC1FF]">
                    <strong>Quy tắc:</strong> <MathText text={tip.rule} />
                  </div>
                  <div className="text-[#B71C1C] dark:text-[#F48771]">
                    <strong>Lỗi hay gặp:</strong> <MathText text={tip.trap} />
                  </div>
                  <div className="text-[#1B5E20] dark:text-[#81C784]">
                    <strong>Khắc phục:</strong> <MathText text={tip.howToAvoid} />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-3 border-t border-[#CCCCCC] dark:border-[#3C3C3C]">
              <div className="font-semibold text-[11.5px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#9D9D9D]">
                Bảng đối chiếu khái niệm
              </div>
              {comparisonTables.map((tbl, idx) => (
                <div
                  key={idx}
                  className="border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] overflow-hidden"
                >
                  <div className="px-3 py-2 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] font-semibold text-[12.5px]">
                    <MathText text={tbl.title} />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[12px] leading-[1.55]">
                      <thead className="bg-[#FAFAFA] dark:bg-[#252526]">
                        <tr>
                          {tbl.columns.map((c, ci) => (
                            <th
                              key={ci}
                              className="px-2.5 py-1.5 border-r border-b border-[#DCDCDC] dark:border-[#3C3C3C] font-semibold"
                            >
                              <MathText text={c} />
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
                                className="px-2.5 py-1.5 border-r border-b border-[#E5E5E5] dark:border-[#3C3C3C]"
                              >
                                <MathText text={cell} />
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
          <div className="space-y-3.5">
            <div className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] space-y-3">
              <div>
                <label className="block text-[12px] font-sql font-semibold mb-1">
                  Tập thuộc tính R:
                </label>
                <input
                  type="text"
                  value={attributesInput}
                  onChange={(e) => setAttributesInput(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[12px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-sql font-semibold mb-1">
                  Tập phụ thuộc hàm F (mỗi dòng 1 PTH):
                </label>
                <textarea
                  rows={5}
                  value={fdsInput}
                  onChange={(e) => setFdsInput(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[12px] leading-[1.5]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-sql font-semibold mb-1">
                  <MathText text="Tập X cần tính bao đóng (X^{+}):" />
                </label>
                <input
                  type="text"
                  value={targetClosureInput}
                  onChange={(e) => setTargetClosureInput(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] font-sql text-[12px]"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleRunNorm('closure')}
                  className="py-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] font-medium text-[12px]"
                >
                  <MathText text="Tính X^{+}" />
                </button>
                <button
                  onClick={() => handleRunNorm('keys')}
                  className="py-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] font-medium text-[12px]"
                >
                  Tìm khóa
                </button>
                <button
                  onClick={() => handleRunNorm('nf')}
                  className="py-1.5 rounded-[3px] bg-[#0078D4] text-white hover:bg-[#106EBE] font-medium text-[12px]"
                >
                  Kiểm tra NF
                </button>
              </div>
            </div>

            {closureResult && (
              <div className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] border-l-[3px] border-l-[#0078D4] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] font-sql text-[12px] space-y-1.5 leading-[1.6]">
                <div className="font-bold text-[#005A9E] dark:text-[#4FC1FF]">
                  <MathText
                    text={`(${targetClosureInput})^{+} = { ${closureResult.closure.join(', ')} }`}
                  />
                </div>
                {closureResult.steps.map((st, idx) => (
                  <div key={idx} className="text-[#444444] dark:text-[#C8C8C8] whitespace-pre-line">
                    <MathText text={st} />
                  </div>
                ))}
              </div>
            )}

            {keysResult && (
              <div className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] border-l-[3px] border-l-[#B26A00] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] font-sql text-[12px] space-y-1.5 leading-[1.6]">
                <div className="font-bold flex items-center gap-1.5 text-[#111111] dark:text-[#F0F0F0]">
                  <Key className="w-[13px] h-[13px] text-[#B26A00]" />
                  <span>
                    Khóa ({keysResult.keys.length}):{' '}
                    {keysResult.keys.map((k: string[]) => `(${k.join('')})`).join(', ')}
                  </span>
                </div>
                {keysResult.steps.map((st: string, idx: number) => (
                  <div key={idx} className="text-[#444444] dark:text-[#C8C8C8] whitespace-pre-line">
                    <MathText text={st} />
                  </div>
                ))}
              </div>
            )}

            {nfResult && (
              <div className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] bg-[#FAFAFA] dark:bg-[#252526] font-sql text-[12px] space-y-2 leading-[1.55]">
                <div className="flex items-center justify-between font-bold pb-1.5 border-b border-[#E5E5E5] dark:border-[#3C3C3C]">
                  <span>Dạng chuẩn cao nhất:</span>
                  <span className="px-2 py-0.5 bg-[#0078D4] text-white rounded-[2px]">
                    {nfResult.highestNormalForm}
                  </span>
                </div>
                {[
                  { label: '1NF', ok: nfResult.is1NF, violations: [] as string[] },
                  { label: '2NF', ok: nfResult.is2NF, violations: nfResult.violations2NF || [] },
                  { label: '3NF', ok: nfResult.is3NF, violations: nfResult.violations3NF || [] },
                  { label: 'BCNF', ok: nfResult.isBCNF, violations: nfResult.violationsBCNF || [] },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center gap-2 font-medium">
                      {row.ok ? (
                        <CheckCircle2 className="w-[13px] h-[13px] text-[#2E7D32]" />
                      ) : (
                        <XCircle className="w-[13px] h-[13px] text-[#D32F2F]" />
                      )}
                      <span>
                        {row.label}: {row.ok ? 'Thỏa mãn' : 'Vi phạm'}
                      </span>
                    </div>
                    {!row.ok &&
                      row.violations.slice(0, 3).map((v: string, vi: number) => (
                        <div
                          key={vi}
                          className="pl-5 text-[11.5px] text-[#B71C1C] dark:text-[#F48771] font-sans"
                        >
                          • <MathText text={v} />
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: QUICK QUIZ */}
        {activeTab === 'quiz' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <select
                value={selectedQuizId}
                onChange={(e) => {
                  setSelectedQuizId(e.target.value);
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="flex-1 px-2.5 py-1.5 bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] text-[12px]"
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
                className="px-2.5 py-1.5 rounded-[3px] border border-[#CCCCCC] dark:border-[#3C3C3C] text-[12px] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-[12px] h-[12px]" />
                <span>Làm lại</span>
              </button>
            </div>

            {quizSubmitted && (
              <div className="p-2.5 border border-[#0078D4] bg-[#E5F1FB] dark:bg-[#094771] rounded-[2px] font-sql text-[12.5px] font-semibold">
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
                    className="p-3 border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] space-y-2.5 bg-[#FAFAFA] dark:bg-[#252526]"
                  >
                    <div className="font-medium text-[12.5px] leading-[1.6]">
                      <span className="font-sql text-[#0078D4] mr-1.5">Câu {qi + 1}:</span>
                      <MathText text={q.question} />
                    </div>
                    {q.codeSnippet && (
                      <pre className="p-2.5 bg-white dark:bg-[#1E1E1E] border border-[#DCDCDC] dark:border-[#3C3C3C] font-sql text-[12px] leading-[1.5] overflow-x-auto">
                        {q.codeSnippet}
                      </pre>
                    )}
                    <div className="space-y-1.5">
                      {q.options?.map((opt, oi) => {
                        const isSel = chosen === opt;
                        const isRight = opt === q.correctAnswer;
                        let style =
                          'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5] dark:hover:bg-[#2D2D30]';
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
                            className={`w-full px-2.5 py-1.5 text-left border rounded-[2px] text-[12px] leading-[1.55] flex items-start gap-2 ${style}`}
                          >
                            <span className="font-sql font-bold shrink-0">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            <span>
                              <MathText text={opt} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-[12px] leading-[1.6] text-[#444444] dark:text-[#C0C0C0] pt-2 border-t border-[#E0E0E0] dark:border-[#3C3C3C]">
                        <strong>Giải thích:</strong> <MathText text={q.explanation} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted && (
              <button
                onClick={() => setQuizSubmitted(true)}
                className="w-full py-2 rounded-[3px] bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold text-[12.5px]"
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
