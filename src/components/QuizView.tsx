'use client';

import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Clock,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { mockFinalExam } from '@/data/mockExamData';
import { courseChapters } from '@/data/courseData';
import { Quiz, QuizQuestion } from '@/types';
import { recordQuizResult } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  onNavigateToChapter: (chapterId: string) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ onNavigateToChapter }) => {
  const [selectedQuizId, setSelectedQuizId] = useState<string>('mock-final-exam');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(mockFinalExam.timeMinutes * 60);
  const [timerActive, setTimerActive] = useState<boolean>(false);

  // Available quizzes list
  const availableQuizzes = [
    { id: 'mock-final-exam', title: 'Đề Thi Thử Cuối Kỳ Chuẩn (40 Câu • 60 Phút)', quiz: mockFinalExam },
    ...courseChapters
      .filter((c) => c.quiz)
      .map((c) => ({
        id: c.quiz!.id,
        title: `Kiểm tra Chương ${c.chapterNumber}: ${c.shortTitle}`,
        quiz: c.quiz!,
      })),
  ];

  const currentQuizObj =
    availableQuizzes.find((q) => q.id === selectedQuizId)?.quiz || mockFinalExam;

  // Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0 && !isSubmitted) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft <= 0 && !isSubmitted && timerActive) {
      handleSubmitQuiz();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, isSubmitted]);

  // Handle select option
  const handleSelectOption = (questionId: string, option: string) => {
    if (isSubmitted) return;
    if (!timerActive) setTimerActive(true);
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  // Submit quiz
  const handleSubmitQuiz = async () => {
    setIsSubmitted(true);
    setTimerActive(false);

    let correctCount = 0;
    currentQuizObj.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const calculatedScore = Number(
      ((correctCount / currentQuizObj.questions.length) * 10).toFixed(1)
    );
    setScore(calculatedScore);

    // Save score
    await recordQuizResult(currentQuizObj.id, calculatedScore, currentQuizObj.questions.length);

    if (calculatedScore >= 7.0) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  // Reset quiz
  const handleResetQuiz = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setScore(0);
    setTimeLeft(currentQuizObj.timeMinutes * 60);
    setTimerActive(false);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-amber-600/10 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white">
              Kiểm Tra Kiến Thức & Trắc Nghiệm CSDL
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Hệ thống ngân hàng câu hỏi trắc nghiệm khách quan chuẩn đầu ra môn Cơ sở dữ liệu
            </p>
          </div>
        </div>
      </div>

      {/* Quiz Selector & Timer Bar */}
      <div className="bg-white dark:bg-slate-900 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider shrink-0">
            Đề thi:
          </label>
          <select
            value={selectedQuizId}
            onChange={(e) => {
              setSelectedQuizId(e.target.value);
              handleResetQuiz();
            }}
            className="text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {availableQuizzes.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
        </div>

        {/* Timer countdown */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-mono text-xs font-bold border border-amber-200 dark:border-amber-800">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span className="tabular-nums">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={handleResetQuiz}
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Làm lại đề này"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Submitted Score Banner */}
      {isSubmitted && (
        <div
          className={`p-4 rounded-lg border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            score >= 7.0
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="space-y-0.5">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider">
              {score >= 7.0 ? 'KẾT QUẢ: ĐẠT YÊU CẦU' : 'KẾT QUẢ: CHƯA ĐẠT'}
            </div>
            <div className="text-2xl font-mono font-extrabold tabular-nums">
              {score} / 10 Điểm
            </div>
            <p className="text-xs opacity-90 font-mono">
              Đúng {Math.round((score / 10) * currentQuizObj.questions.length)} / {currentQuizObj.questions.length} câu
            </p>
          </div>

          <button
            onClick={handleResetQuiz}
            className="px-4 py-2 rounded-md bg-white dark:bg-slate-900 font-semibold text-xs text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-colors shrink-0 font-mono"
          >
            Làm lại bài thi
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {currentQuizObj.questions.map((q, idx) => {
          const userChoice = userAnswers[q.id];
          const isCorrect = userChoice === q.correctAnswer;

          return (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white leading-relaxed">
                  <span className="font-mono text-blue-600 dark:text-blue-400 mr-2 font-bold">Câu {idx + 1}:</span>
                  {q.question}
                </h3>
                {isSubmitted && (
                  <span className="shrink-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500" />
                    )}
                  </span>
                )}
              </div>

              {/* Code snippet if any */}
              {q.codeSnippet && (
                <div className="p-3 rounded-md bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
                  <pre>{q.codeSnippet}</pre>
                </div>
              )}

              {/* Options */}
              {q.options && (
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => {
                    const isSelected = userChoice === opt;
                    const isRightOption = opt === q.correctAnswer;

                    let btnStyle =
                      'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-750';
                    if (isSelected && !isSubmitted) {
                      btnStyle =
                        'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold ring-1 ring-blue-500';
                    } else if (isSubmitted) {
                      if (isRightOption) {
                        btnStyle =
                          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isSelected && !isRightOption) {
                        btnStyle =
                          'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={oi}
                        disabled={isSubmitted}
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`w-full px-3 py-2 rounded-md text-xs text-left border transition-all flex items-center justify-between ${btnStyle}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded border border-slate-300 dark:border-slate-600 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt}</span>
                        </div>
                        {isSubmitted && isRightOption && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Explanation after submission */}
              {isSubmitted && (
                <div className="p-3 rounded-md bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200 space-y-1">
                  <div className="font-semibold flex items-center gap-1.5 font-mono text-[11px]">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                    <span>Đáp án đúng: {q.correctAnswer}</span>
                  </div>
                  <p className="leading-relaxed text-xs">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button Bar */}
      {!isSubmitted && (
        <div className="sticky bottom-4 z-20 px-4 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex items-center justify-between">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Đã làm: <strong className="text-blue-600 dark:text-blue-400 tabular-nums">{Object.keys(userAnswers).length}</strong> / {currentQuizObj.questions.length} câu
          </div>

          <button
            onClick={handleSubmitQuiz}
            className="px-5 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer font-mono"
          >
            Nộp bài thi
          </button>
        </div>
      )}
    </div>
  );
};
