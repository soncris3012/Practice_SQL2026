'use client';

import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Code2,
  BookOpen,
  Trophy,
  RotateCcw,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Clock,
  Layers,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { sqlExercises } from '@/data/exercisesData';

interface ProgressViewProps {
  completedLessons: string[];
  solvedExercises: string[];
  onNavigateToLesson: (chapterId: string, lessonId: string) => void;
  onNavigateToExercise: (exerciseId: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  completedLessons,
  solvedExercises,
  onNavigateToLesson,
  onNavigateToExercise,
}) => {
  const [submissionHistory, setSubmissionHistory] = useState<any[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, any>>({});

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hist = JSON.parse(localStorage.getItem('practice_sql_submission_history') || '[]');
      setSubmissionHistory(hist);
      const scores = JSON.parse(localStorage.getItem('practice_sql_quiz_scores') || '{}');
      setQuizScores(scores);
    }
  }, []);

  const totalLessons = courseChapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const totalExercises = sqlExercises.length;
  const percentLessons = Math.round((completedLessons.length / totalLessons) * 100) || 0;
  const percentExercises = Math.round((solvedExercises.length / totalExercises) * 100) || 0;

  // Weak chapters identification (chapters with 0 completed lessons or low completion)
  const weakChapters = courseChapters.filter((ch) => {
    const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
    return done < ch.lessons.length;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-blue-200">
          <BarChart3 className="w-3.5 h-3.5 text-amber-300" />
          Bảng Điều Khiển Học Tập Cá Nhân
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Tiến Độ Học Tập & Thống Kê Năng Lực
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
          Theo dõi chi tiết số bài học đã hoàn thành, số câu truy vấn SQL đã giải, điểm số bài thi và các đề xuất kiến thức cần ôn tập bổ sung.
        </p>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Hoàn thành lý thuyết</p>
            <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
              {percentLessons}%
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {completedLessons.length} / {totalLessons} bài học
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Thực hành SQL</p>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
              {percentExercises}%
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {solvedExercises.length} / {totalExercises} bài tập
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Code2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-medium">Lịch sử làm bài</p>
            <p className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 mt-1">
              {submissionHistory.length}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Lượt thực thi SQL</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Chapter Progress Bars */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-600" />
          Tiến độ chi tiết từng chương (13 Chương)
        </h3>

        <div className="space-y-3">
          {courseChapters.map((ch) => {
            const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const pct = Math.round((done / total) * 100) || 0;

            return (
              <div key={ch.id} className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Chương {ch.chapterNumber}: {ch.shortTitle}
                  </span>
                  <span className="font-mono text-slate-500">
                    {done}/{total} ({pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      pct === 100
                        ? 'bg-emerald-500'
                        : pct > 0
                        ? 'bg-blue-600'
                        : 'bg-transparent'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended Review Area */}
      {weakChapters.length > 0 && (
        <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-bold text-sm">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Đề xuất các bài học cần hoàn thành tiếp theo:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {weakChapters.slice(0, 4).map((ch) => {
              const nextLes = ch.lessons.find((l) => !completedLessons.includes(l.id)) || ch.lessons[0];
              return (
                <div
                  key={ch.id}
                  onClick={() => onNavigateToLesson(ch.id, nextLes.id)}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/60 dark:border-amber-900/40 hover:border-amber-400 cursor-pointer transition-colors flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-2">
                    <div className="font-semibold text-slate-900 dark:text-white truncate">
                      {nextLes.title}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Chương {ch.chapterNumber}: {ch.shortTitle}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SQL Practice Submissions History */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-600" />
          Nhật ký thực hành SQL gần đây
        </h3>

        {submissionHistory.length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">
            Chưa có lịch sử làm bài. Hãy vào mục "Bài tập thực hành SQL" để bắt đầu!
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {submissionHistory.slice(0, 8).map((sub, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                <div className="truncate">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                      {sub.exerciseId}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        sub.isPassed
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {sub.isPassed ? 'ĐÚNG' : 'CHƯA ĐÚNG'}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {sub.sqlQuery}
                  </div>
                </div>
                <button
                  onClick={() => onNavigateToExercise(sub.exerciseId)}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                >
                  Mở bài tập
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
