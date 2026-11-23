'use client';

import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Trophy,
  ArrowRight,
  BookOpen,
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

  // Timer effect
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0 && !isSubmitted) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmitQuiz();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, isSubmitted]);

  // Handle option select
  const handleSelectOption = (questionId: string, option: string) => {
    if (isSubmitted) return;
    if (!timerActive) setTimerActive(true);
    setUserAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  // Submit and grade quiz
  const handleSubmitQuiz = async () => {
    setIsSubmitted(true);
    setTimerActive(false);

    let correctCount = 0;
    for (const q of currentQuizObj.questions) {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    }

    const calculatedScore = Math.round((correctCount / currentQuizObj.questions.length) * 100) / 10;
    setScore(calculatedScore);

    if (calculatedScore >= 7.0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    // Save to Supabase
    await recordQuizResult(
      currentQuizObj.id,
      calculatedScore,
      currentQuizObj.questions.length,
      userAnswers
    );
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
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-amber-200">
          <GraduationCap className="w-3.5 h-3.5 text-white" />
          Hệ Thống Đánh Giá Năng Lực Trực Tuyến
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Kiểm Tra Kiến Thức & Thi Thử Chuẩn Hóa
        </h1>
        <p className="text-sm text-amber-100 max-w-2xl leading-relaxed">
          Đánh giá năng lực toàn diện với hệ thống câu hỏi trắc nghiệm khách quan: phân tích câu lệnh SQL, dự đoán kết quả truy vấn, tìm lỗi cú pháp và bài toán chuẩn hóa.
        </p>
      </div>

      {/* Quiz Selector & Timer Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
            Chọn bài kiểm tra:
          </label>
          <select
            value={selectedQuizId}
            onChange={(e) => {
              setSelectedQuizId(e.target.value);
              handleResetQuiz();
            }}
            className="text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {availableQuizzes.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
        </div>

        {/* Timer countdown */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-mono text-xs font-bold border border-amber-200 dark:border-amber-800">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={handleResetQuiz}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Làm lại từ đầu"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Submitted Score Banner */}
      {isSubmitted && (
        <div
          className={`p-6 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            score >= 7.0
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider">
              {score >= 7.0 ? 'Chúc mừng! Bạn đã ĐẠT bài thi' : 'Chưa đạt yêu cầu (Cần >= 7.0/10)'}
            </div>
            <div className="text-3xl font-extrabold">
              {score} / 10 Điểm
            </div>
            <p className="text-xs opacity-90">
              Đúng {Math.round((score / 10) * currentQuizObj.questions.length)} /{' '}
              {currentQuizObj.questions.length} câu hỏi. Xem chi tiết giải thích bên dưới.
            </p>
          </div>

          <button
            onClick={handleResetQuiz}
            className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 font-bold text-xs text-slate-900 dark:text-white shadow-md hover:bg-slate-50 transition-colors shrink-0"
          >
            Làm lại bài thi
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-6">
        {currentQuizObj.questions.map((q, idx) => {
          const userChoice = userAnswers[q.id];
          const isCorrect = userChoice === q.correctAnswer;

          return (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">Câu {idx + 1}:</span>
                  {q.question}
                </h3>
                {isSubmitted && (
                  <span className="shrink-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
                  </span>
                )}
              </div>

              {/* Code snippet if any */}
              {q.codeSnippet && (
                <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                  <pre>{q.codeSnippet}</pre>
                </div>
              )}

              {/* Options */}
              {q.options && (
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const isSelected = userChoice === opt;
                    const isRightOption = opt === q.correctAnswer;

                    let btnStyle =
                      'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                    if (isSelected && !isSubmitted) {
                      btnStyle =
                        'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold ring-2 ring-blue-500/20';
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
                        className={`w-full p-3 rounded-xl text-xs sm:text-sm text-left border transition-all flex items-center justify-between ${btnStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt}</span>
                        </div>
                        {isSubmitted && isRightOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Explanation after submission */}
              {isSubmitted && (
                <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                    <span>Đáp án đúng: {q.correctAnswer}</span>
                  </div>
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button Bar */}
      {!isSubmitted && (
        <div className="sticky bottom-4 z-20 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center justify-between">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Đã chọn{' '}
            <strong className="text-blue-600">
              {Object.keys(userAnswers).length}
            </strong>{' '}
            / {currentQuizObj.questions.length} câu
          </div>

          <button
            onClick={handleSubmitQuiz}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
          >
            Nộp bài & Chấm điểm
          </button>
        </div>
      )}
    </div>
  );
};
