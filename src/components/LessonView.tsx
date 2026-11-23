'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Target,
  FileText,
  AlertCircle,
  Lightbulb,
  AlertTriangle,
  Info,
  Layers,
  ArrowRight,
  HelpCircle,
  Share2,
  Bookmark,
} from 'lucide-react';
import { Lesson, Chapter } from '@/types';
import confetti from 'canvas-confetti';

interface LessonViewProps {
  lesson: Lesson;
  chapter: Chapter;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
  onNavigateLesson: (chapterId: string, lessonId: string) => void;
  prevLesson?: { chapterId: string; lessonId: string; title: string };
  nextLesson?: { chapterId: string; lessonId: string; title: string };
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  chapter,
  isCompleted,
  onToggleComplete,
  onNavigateLesson,
  prevLesson,
  nextLesson,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showAnswerExplanations, setShowAnswerExplanations] = useState<Record<number, boolean>>({});

  const handleSelectQuizAnswer = (qIdx: number, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: option }));
    setShowAnswerExplanations((prev) => ({ ...prev, [qIdx]: true }));
  };

  const handleCompleteClick = () => {
    if (!isCompleted) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
      });
    }
    onToggleComplete(lesson.id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Breadcrumb & Source Reference Citation */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            Chương {chapter.chapterNumber}
          </span>
          <span>/</span>
          <span className="truncate">{chapter.shortTitle}</span>
        </div>

        {/* Source Citation Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40 text-[11px] font-medium">
          <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Nguồn: {lesson.source.pdf} • {lesson.source.slides}</span>
        </div>
      </div>

      {/* Lesson Header Title */}
      <div className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
          {lesson.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={handleCompleteClick}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              isCompleted
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-white' : 'text-slate-400'}`} />
            {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu đã hoàn thành'}
          </button>
        </div>
      </div>

      {/* 1. MỤC TIÊU CẦN ĐẠT */}
      <section className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40 space-y-3">
        <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold text-sm">
          <Target className="w-4 h-4" />
          <span>1. Mục tiêu cần đạt sau bài học</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {lesson.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. KIẾN THỨC NỀN TẢNG */}
      {lesson.prerequisites && lesson.prerequisites.length > 0 && (
        <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold text-xs uppercase tracking-wider">
            <Info className="w-3.5 h-3.5 text-blue-500" />
            <span>2. Kiến thức nền tảng cần biết trước khi học</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
            {lesson.prerequisites.map((req, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                • {req}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 3. NỘI DUNG LÝ THUYẾT CHI TIẾT */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg border-b border-slate-200 dark:border-slate-800 pb-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <span>3. Nội dung lý thuyết chi tiết</span>
        </div>

        {lesson.theorySections.map((sec, secIdx) => (
          <div key={secIdx} className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200">
              {sec.sectionTitle}
            </h3>
            {sec.content && (
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {sec.content}
              </p>
            )}

            {sec.subsections?.map((sub, subIdx) => (
              <div key={subIdx} className="pl-4 border-l-2 border-blue-500/40 space-y-2.5 my-3">
                <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {sub.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {sub.body}
                </p>

                {/* Code block if any */}
                {sub.code && (
                  <div className="my-2 rounded-xl bg-slate-900 text-slate-100 p-3.5 font-mono text-xs overflow-x-auto shadow-inner">
                    <pre>{sub.code}</pre>
                  </div>
                )}

                {/* Table if any */}
                {sub.table && (
                  <div className="my-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                        <tr>
                          {sub.table.headers.map((h, i) => (
                            <th key={i} className="p-2.5 border-b border-slate-200 dark:border-slate-700">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {sub.table.rows.map((r, ri) => (
                          <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            {r.map((c, ci) => (
                              <td key={ci} className="p-2.5 text-slate-700 dark:text-slate-300">
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Alert callout if any */}
                {sub.alert && (
                  <div
                    className={`p-3 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm my-2.5 ${
                      sub.alert.type === 'important'
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-900'
                        : sub.alert.type === 'warning'
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-900'
                        : sub.alert.type === 'tip'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                        : 'bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-900'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{sub.alert.content}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* 4. ĐỊNH NGHĨA VÀ THUẬT NGỮ QUAN TRỌNG */}
      {lesson.definitions && lesson.definitions.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg border-b border-slate-200 dark:border-slate-800 pb-2">
            <Bookmark className="w-5 h-5 text-indigo-600" />
            <span>4. Định nghĩa và thuật ngữ quan trọng</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lesson.definitions.map((def, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-sm text-indigo-600 dark:text-indigo-400">
                    {def.term}
                  </span>
                  {def.note && (
                    <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                      {def.note}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {def.definition}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. CÔNG THỨC, QUY TẮC CẦN GHI NHỚ */}
      {lesson.formulasAndRules && lesson.formulasAndRules.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg border-b border-slate-200 dark:border-slate-800 pb-2">
            <Layers className="w-5 h-5 text-purple-600" />
            <span>5. Công thức, quy tắc hoặc tính chất cần ghi nhớ</span>
          </div>

          <div className="space-y-3">
            {lesson.formulasAndRules.map((rule, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs sm:text-sm text-purple-900 dark:text-purple-300">
                    {rule.name}
                  </h4>
                </div>
                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 font-mono text-xs sm:text-sm text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-900/50">
                  {rule.formula}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {rule.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. VÍ DỤ MINH HỌA CỤ THỂ */}
      {lesson.examples && lesson.examples.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg border-b border-slate-200 dark:border-slate-800 pb-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <span>6. Ví dụ minh họa từng bước</span>
          </div>

          <div className="space-y-4">
            {lesson.examples.map((ex, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <span>{ex.title}</span>
                </h4>

                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Đề bài / Tình huống:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {ex.problem}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    Lời giải / Đáp án:
                  </span>
                  <p className="font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 whitespace-pre-line">
                    {ex.solution}
                  </p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  * Giải thích: {ex.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. VÍ DỤ ỨNG DỤNG TRONG THỰC TẾ */}
      {lesson.realWorldApplications && lesson.realWorldApplications.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
            <Share2 className="w-4 h-4 text-emerald-500" />
            <span>7. Ứng dụng trong các dự án thực tế</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lesson.realWorldApplications.map((app, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 space-y-1"
              >
                <span className="font-semibold text-xs text-emerald-800 dark:text-emerald-300">
                  {app.scenario}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {app.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. LỖI SAI VÀ NHẦM LẪN THƯỜNG GẶP */}
      {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-base">
            <AlertTriangle className="w-4 h-4" />
            <span>8. Những lỗi sai và nhầm lẫn thường gặp khi thi</span>
          </div>

          <div className="space-y-2.5">
            {lesson.commonMistakes.map((mis, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-1.5"
              >
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-rose-700 dark:text-rose-400 shrink-0">
                    Sai lầm:
                  </span>
                  <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                    {mis.mistake}
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 pl-4 border-l-2 border-rose-300 dark:border-rose-800">
                  <div><strong>Hậu quả:</strong> {mis.consequence}</div>
                  <div className="text-emerald-700 dark:text-emerald-400 font-medium mt-0.5">
                    <strong>Cách khắc phục:</strong> {mis.howToFix}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. TÓM TẮT KIẾN THỨC TRỌNG TÂM */}
      <section className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white space-y-3 shadow-md">
        <h4 className="font-bold text-sm flex items-center gap-2 text-indigo-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>9. Tóm tắt kiến thức cốt lõi cần nhớ</span>
        </h4>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
          {lesson.summary.map((sum, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>{sum}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. CÂU HỎI TỰ KIỂM TRA KIẾN THỨC */}
      {lesson.selfCheckQuestions && lesson.selfCheckQuestions.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg border-b border-slate-200 dark:border-slate-800 pb-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <span>10. Câu hỏi tự kiểm tra kiến thức</span>
          </div>

          <div className="space-y-4">
            {lesson.selfCheckQuestions.map((q, idx) => {
              const selected = selectedAnswers[idx];
              const showExpl = showAnswerExplanations[idx];

              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                >
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">
                    Câu {idx + 1}: {q.question}
                  </p>

                  {/* Multiple options */}
                  {q.options && (
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const isChosen = selected === opt;
                        const isCorrect = opt === q.answer;
                        let btnStyle = 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300';
                        if (showExpl) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-semibold';
                          } else if (isChosen && !isCorrect) {
                            btnStyle = 'bg-rose-50 dark:bg-rose-950 border-rose-500 text-rose-800 dark:text-rose-300';
                          }
                        }

                        return (
                          <button
                            key={oi}
                            onClick={() => handleSelectQuizAnswer(idx, opt)}
                            className={`w-full p-2.5 rounded-xl text-xs sm:text-sm text-left border transition-colors flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {showExpl && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Explanation box */}
                  {showExpl && (
                    <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 text-xs space-y-1">
                      <div className="font-bold">
                        Đáp án đúng: {q.answer}
                      </div>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Navigation Footer (Prev / Next Lesson) */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        {prevLesson ? (
          <button
            onClick={() => onNavigateLesson(prevLesson.chapterId, prevLesson.lessonId)}
            className="flex items-center gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors text-left"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-400">Bài trước</div>
              <div className="font-semibold truncate max-w-[180px] sm:max-w-xs">{prevLesson.title}</div>
            </div>
          </button>
        ) : <div />}

        {nextLesson && (
          <button
            onClick={() => onNavigateLesson(nextLesson.chapterId, nextLesson.lessonId)}
            className="flex items-center gap-2 p-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors text-right"
          >
            <div>
              <div className="text-[10px] text-blue-200">Bài tiếp theo</div>
              <div className="font-semibold truncate max-w-[180px] sm:max-w-xs">{nextLesson.title}</div>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};
