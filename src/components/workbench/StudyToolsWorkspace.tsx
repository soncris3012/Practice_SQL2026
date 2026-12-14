'use client';

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { mockFinalExam } from '@/data/mockExamData';
import { examTips, comparisonTables } from '@/data/summaryData';
import {
  parseFDs,
  computeClosure,
  findAllKeys,
  analyzeNormalForms,
  KeyResult,
  NormalFormAnalysis,
} from '@/lib/normalizationEngine';
import { MathText } from './MathText';
import { PracticeExamRoom } from './PracticeExamRoom';

interface StudyToolsWorkspaceProps {
  mode: 'normalization' | 'quiz';
}

export const StudyToolsWorkspace: React.FC<StudyToolsWorkspaceProps> = ({ mode }) => {
  // Normalization state
  const [attributesInput, setAttributesInput] = useState('A, B, C, D, E, G');
  const [fdsInput, setFdsInput] = useState(
    'AB -> C\nC -> A\nBC -> D\nACD -> B\nD -> EG\nBE -> C\nCG -> BD'
  );
  const [targetClosureInput, setTargetClosureInput] = useState('A, B');
  const [closureResult, setClosureResult] = useState<{
    closure: string[];
    steps: string[];
  } | null>(null);
  const [keysResult, setKeysResult] = useState<KeyResult | null>(null);
  const [nfResult, setNfResult] = useState<NormalFormAnalysis | null>(null);

  // Quiz state
  const [examSubTab, setExamSubTab] = useState<'sql_exam' | 'theory_quiz'>('sql_exam');
  const [selectedQuizId, setSelectedQuizId] = useState('mock-final-exam');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const parseAttrs = (str: string) =>
    str
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

  const handleRunAllNormalization = (action: 'closure' | 'keys' | 'nf') => {
    const attrs = parseAttrs(attributesInput);
    const fds = parseFDs(fdsInput);
    if (action === 'closure') {
      setClosureResult(computeClosure(parseAttrs(targetClosureInput), fds, true));
    } else if (action === 'keys') {
      setKeysResult(findAllKeys(attrs, fds));
    } else {
      setKeysResult(findAllKeys(attrs, fds));
      setNfResult(analyzeNormalForms(attrs, fds));
    }
  };

  const availableQuizzes = [
    { id: 'mock-final-exam', title: 'Đề thi tổng hợp học phần (40 câu)', quiz: mockFinalExam },
    ...courseChapters
      .filter((c) => c.quiz)
      .map((c) => ({
        id: c.quiz!.id,
        title: `Chương ${c.chapterNumber}: ${c.shortTitle}`,
        quiz: c.quiz!,
      })),
  ];

  const currentQuiz =
    availableQuizzes.find((q) => q.id === selectedQuizId)?.quiz || mockFinalExam;

  let quizCorrectCount = 0;
  if (quizSubmitted) {
    currentQuiz.questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) quizCorrectCount++;
    });
  }

  if (mode === 'normalization') {
    return (
      <div className="flex-1 overflow-y-auto bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
        <div className="max-w-[960px] mx-auto px-6 py-7 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Input Column */}
            <div className="lg:col-span-5 space-y-4">
              <h1 className="text-[18px] font-semibold">Công cụ phân tích chuẩn hóa</h1>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB]">
                  Tập thuộc tính R
                </label>
                <input
                  type="text"
                  value={attributesInput}
                  onChange={(e) => setAttributesInput(e.target.value)}
                  className="w-full h-[36px] px-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] font-mono text-[13px] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB]">
                  Tập phụ thuộc hàm F
                </label>
                <textarea
                  rows={6}
                  value={fdsInput}
                  onChange={(e) => setFdsInput(e.target.value)}
                  className="w-full p-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] font-mono text-[13px] leading-[1.55] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#374151] dark:text-[#D1D5DB]">
                  <MathText text="Tập thuộc tính X cần tính bao đóng (X^{+})" />
                </label>
                <input
                  type="text"
                  value={targetClosureInput}
                  onChange={(e) => setTargetClosureInput(e.target.value)}
                  className="w-full h-[36px] px-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] font-mono text-[13px] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  onClick={() => handleRunAllNormalization('closure')}
                  className="h-[34px] px-2 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12.5px] font-medium"
                >
                  <MathText text="Tính X^{+}" />
                </button>
                <button
                  onClick={() => handleRunAllNormalization('keys')}
                  className="h-[34px] px-2 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12.5px] font-medium"
                >
                  Tìm khóa
                </button>
                <button
                  onClick={() => handleRunAllNormalization('nf')}
                  className="h-[34px] px-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-medium"
                >
                  Kiểm tra NF
                </button>
              </div>
            </div>

            {/* Output Column */}
            <div className="lg:col-span-7 space-y-4">
              {!closureResult && !keysResult && !nfResult ? (
                <div className="p-6 border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] bg-[#F8F9FA] dark:bg-[#14171D] text-[13.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                  Nhập lược đồ R và tập phụ thuộc hàm F (ví dụ <code className="font-mono">AB -&gt; C</code> hoặc{' '}
                  <code className="font-mono">(MaSV, MaMH) -&gt; Diem</code>), sau đó chọn phép phân tích.
                </div>
              ) : (
                <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] divide-y divide-[#E5E7EB] dark:divide-[#242933] overflow-hidden">
                  {closureResult && (
                    <div className="p-4 space-y-2 bg-[#FFFFFF] dark:bg-[#0B0D10]">
                      <div className="font-mono text-[14px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        <MathText
                          text={`(${targetClosureInput})^{+} = { ${closureResult.closure.join(', ')} }`}
                        />
                      </div>
                      <div className="space-y-1 font-mono text-[12.5px] leading-[1.65] text-[#374151] dark:text-[#D1D5DB]">
                        {closureResult.steps.map((st, idx) => (
                          <div key={idx} className="whitespace-pre-line">
                            <MathText text={st} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {keysResult && (
                    <div className="p-4 space-y-2 bg-[#FFFFFF] dark:bg-[#0B0D10]">
                      <div className="font-mono text-[13.5px] font-semibold">
                        Khóa ứng viên ({keysResult.keys.length}):{' '}
                        {keysResult.keys.map((k) => `{${k.join(', ')}}`).join(', ')}
                      </div>
                      <div className="space-y-1 font-mono text-[12.5px] leading-[1.65] text-[#374151] dark:text-[#D1D5DB]">
                        {keysResult.steps.map((st, idx) => (
                          <div key={idx} className="whitespace-pre-line">
                            <MathText text={st} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {nfResult && (
                    <div className="p-4 space-y-3 bg-[#F8F9FA] dark:bg-[#14171D]">
                      <div className="flex items-center justify-between text-[14px] font-semibold">
                        <span>Dạng chuẩn cao nhất đạt được</span>
                        <span className="font-mono text-[#2563EB] dark:text-[#60A5FA]">
                          {nfResult.highestNormalForm}
                        </span>
                      </div>
                      <div className="space-y-2 text-[13px]">
                        {[
                          { label: '1NF', ok: nfResult.is1NF, violations: [] as string[] },
                          { label: '2NF', ok: nfResult.is2NF, violations: nfResult.violations2NF },
                          { label: '3NF', ok: nfResult.is3NF, violations: nfResult.violations3NF },
                          { label: 'BCNF', ok: nfResult.isBCNF, violations: nfResult.violationsBCNF },
                        ].map((item) => (
                          <div key={item.label} className="space-y-1">
                            <div className="flex items-center gap-2 font-mono">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  item.ok
                                    ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                                    : 'bg-[#DC2626] dark:bg-[#F87171]'
                                }`}
                              />
                              <span className="font-semibold">{item.label}:</span>
                              <span className="text-[#4B5563] dark:text-[#9CA3AF]">
                                {item.ok ? 'Thỏa mãn' : 'Vi phạm'}
                              </span>
                            </div>
                            {!item.ok &&
                              item.violations.map((v, vi) => (
                                <div
                                  key={vi}
                                  className="pl-4 text-[12.5px] text-[#DC2626] dark:text-[#F87171]"
                                >
                                  • <MathText text={v} />
                                </div>
                              ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Reference Comparison Tables */}
          <section className="space-y-5 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
            <h2 className="text-[16px] font-semibold">Bảng đối chiếu khái niệm trọng tâm</h2>
            <div className="space-y-5">
              {comparisonTables.map((tbl, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-[14px] font-semibold">
                    <MathText text={tbl.title} />
                  </h3>
                  <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[13px] leading-[1.55]">
                      <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                        <tr>
                          {tbl.columns.map((c, ci) => (
                            <th key={ci} className="px-3 py-2 font-semibold">
                              <MathText text={c} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-3 py-2 text-[#374151] dark:text-[#D1D5DB] ${
                                  ci === 0 ? 'font-medium text-[#111827] dark:text-[#F3F4F6]' : ''
                                }`}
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
          </section>

          {/* Exam Tips Table */}
          <section className="space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
            <h2 className="text-[16px] font-semibold">Các lỗi sai thường gặp khi làm bài thi</h2>
            <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13px] leading-[1.6]">
                <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                  <tr>
                    <th className="px-3 py-2 font-semibold w-[190px]">Chủ đề</th>
                    <th className="px-3 py-2 font-semibold">Quy tắc chuẩn</th>
                    <th className="px-3 py-2 font-semibold">Bẫy thường gặp & Cách tránh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                  {examTips.map((tip, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2.5 align-top font-medium text-[#111827] dark:text-[#F3F4F6]">
                        <MathText text={tip.title} />
                      </td>
                      <td className="px-3 py-2.5 align-top font-mono text-[12.5px] text-[#374151] dark:text-[#D1D5DB]">
                        <MathText text={tip.rule} />
                      </td>
                      <td className="px-3 py-2.5 align-top space-y-1 text-[#4B5563] dark:text-[#9CA3AF]">
                        <div>
                          <strong className="text-[#111827] dark:text-[#F3F4F6]">Lỗi: </strong>
                          <MathText text={tip.trap} />
                        </div>
                        <div>
                          <strong className="text-[#111827] dark:text-[#F3F4F6]">Khắc phục: </strong>
                          <MathText text={tip.howToAvoid} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Quiz Mode (SQL Practical Exam 30m + Theory Quiz)
  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      <div className="px-5 h-[40px] border-b border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] flex items-center gap-2 shrink-0">
        <button
          onClick={() => setExamSubTab('sql_exam')}
          className={`h-[28px] px-3 rounded-[6px] text-[12.5px] font-medium transition-colors ${
            examSubTab === 'sql_exam'
              ? 'bg-[#2563EB] text-white'
              : 'text-[#374151] dark:text-[#D1D5DB] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
          }`}
        >
          Thi Thực hành SQL (5 câu · 30 phút)
        </button>
        <button
          onClick={() => setExamSubTab('theory_quiz')}
          className={`h-[28px] px-3 rounded-[6px] text-[12.5px] font-medium transition-colors ${
            examSubTab === 'theory_quiz'
              ? 'bg-[#2563EB] text-white'
              : 'text-[#374151] dark:text-[#D1D5DB] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
          }`}
        >
          Thi Trắc nghiệm Lý thuyết
        </button>
      </div>

      {examSubTab === 'sql_exam' ? (
        <PracticeExamRoom />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[840px] mx-auto px-6 py-7 space-y-6">
        <div className="pb-4 border-b border-[#E5E7EB] dark:border-[#242933] flex flex-wrap items-center justify-between gap-3">
          <select
            value={selectedQuizId}
            onChange={(e) => {
              setSelectedQuizId(e.target.value);
              setQuizAnswers({});
              setQuizSubmitted(false);
            }}
            aria-label="Chọn bộ câu hỏi trắc nghiệm"
            className="h-[36px] px-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[13.5px] font-medium focus:outline-none focus:border-[#2563EB]"
          >
            {availableQuizzes.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            {quizSubmitted && (
              <span className="font-mono text-[13px] tabular-nums font-semibold text-[#111827] dark:text-[#F3F4F6] mr-2">
                Điểm: {quizCorrectCount}/{currentQuiz.questions.length} (
                {((quizCorrectCount / currentQuiz.questions.length) * 10).toFixed(1)}/10)
              </span>
            )}
            <button
              onClick={() => {
                setQuizAnswers({});
                setQuizSubmitted(false);
              }}
              className="h-[34px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] text-[12.5px] font-medium inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-[13px] h-[13px]" />
              <span>Làm lại</span>
            </button>
            {!quizSubmitted && (
              <button
                onClick={() => setQuizSubmitted(true)}
                className="h-[34px] px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-medium"
              >
                Nộp bài
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
          {currentQuiz.questions.map((q, qi) => {
            const chosen = quizAnswers[q.id];
            return (
              <div key={q.id} className="py-5 first:pt-0 space-y-3">
                <div className="text-[14px] font-medium leading-[1.6]">
                  <span className="font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF] mr-2">
                    Câu {qi + 1}.
                  </span>
                  <MathText text={q.question} />
                </div>

                {q.codeSnippet && (
                  <pre className="p-3 bg-[#F8F9FA] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] font-mono text-[12.5px] leading-[1.55] overflow-x-auto">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="space-y-1.5">
                  {q.options?.map((opt, oi) => {
                    const isSel = chosen === opt;
                    const isRight = opt === q.correctAnswer;
                    let cls =
                      'border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]';
                    if (isSel && !quizSubmitted) {
                      cls =
                        'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033] font-medium';
                    } else if (quizSubmitted) {
                      if (isRight) {
                        cls =
                          'border-[#16A34A] dark:border-[#4ADE80] bg-[#F8F9FA] dark:bg-[#14171D] font-medium';
                      } else if (isSel) {
                        cls = 'border-[#DC2626] dark:border-[#F87171]';
                      }
                    }

                    return (
                      <button
                        key={oi}
                        disabled={quizSubmitted}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                        }
                        className={`w-full px-3.5 py-2 rounded-[6px] border text-left text-[13.5px] leading-[1.55] flex items-start gap-2.5 transition-colors ${cls}`}
                      >
                        <span className="font-mono font-semibold text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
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
                  <div className="text-[13px] leading-[1.6] text-[#4B5563] dark:text-[#9CA3AF] pl-3 border-l-2 border-[#2563EB]">
                    <strong className="text-[#111827] dark:text-[#F3F4F6]">Giải thích: </strong>
                    <MathText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!quizSubmitted && (
          <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#242933] flex justify-end">
            <button
              onClick={() => setQuizSubmitted(true)}
              className="h-[36px] px-5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-medium"
            >
              Nộp bài
            </button>
          </div>
        )}
          </div>
        </div>
      )}
    </div>
  );
};
