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
  Activity,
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

  // Weak chapters identification
  const weakChapters = courseChapters.filter((ch) => {
    const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
    return done < ch.lessons.length;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white">
              Báo Cáo & Thống Kê Tiến Độ Học Tập
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Chi tiết hoàn thành lý thuyết, tỷ lệ giải bài tập SQL và nhật ký chấm bài tự động
            </p>
          </div>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Lý thuyết hoàn thành
            </span>
            <BookOpen className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1 tabular-nums">
            {percentLessons}%
          </div>
          <div className="text-[11px] font-mono text-slate-400 mt-0.5">
            {completedLessons.length} / {totalLessons} bài học
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Bài tập SQL giải đúng
            </span>
            <Code2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1 tabular-nums">
            {percentExercises}%
          </div>
          <div className="text-[11px] font-mono text-slate-400 mt-0.5">
            {solvedExercises.length} / {totalExercises} bài tập
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Tổng lượt chạy SQL
            </span>
            <TrendingUp className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1 tabular-nums">
            {submissionHistory.length}
          </div>
          <div className="text-[11px] font-mono text-slate-400 mt-0.5">
            Lượt thực thi SQLite WASM
          </div>
        </div>
      </div>

      {/* Chapter Progress Bars */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Tiến độ theo chương bài giảng</span>
        </h3>

        <div className="space-y-2.5">
          {courseChapters.map((ch) => {
            const done = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const pct = Math.round((done / total) * 100) || 0;

            return (
              <div key={ch.id} className="space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-slate-800 dark:text-slate-200 text-[11px]">
                    Chương {ch.chapterNumber}: {ch.shortTitle}
                  </span>
                  <span className="text-slate-500 text-[11px] tabular-nums">
                    {done}/{total} ({pct}%)
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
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
        <div className="p-3.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/60 space-y-2.5">
          <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-200 font-semibold text-xs font-mono">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Nội dung đề xuất hoàn thành tiếp theo:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {weakChapters.slice(0, 4).map((ch) => {
              const nextLes = ch.lessons.find((l) => !completedLessons.includes(l.id)) || ch.lessons[0];
              return (
                <div
                  key={ch.id}
                  onClick={() => onNavigateToLesson(ch.id, nextLes.id)}
                  className="p-2.5 rounded-md bg-white dark:bg-slate-900 border border-amber-200/70 dark:border-amber-900/50 hover:border-amber-400 cursor-pointer transition-colors flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-2">
                    <div className="font-medium text-slate-900 dark:text-white truncate text-[11px]">
                      {nextLes.title}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Chương {ch.chapterNumber}: {ch.shortTitle}
                    </div>
                  </div>
                  <ArrowRight className="w-3 h-3 text-amber-600 shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SQL Practice Submissions History */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span>Nhật ký nộp bài & thực thi SQL</span>
        </h3>

        {submissionHistory.length === 0 ? (
          <p className="text-xs font-mono text-slate-400 py-6 text-center">
            Chưa có lịch sử làm bài. Mời bạn vào phần Thực hành để làm bài tập SQL.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs font-mono">
            {submissionHistory.slice(0, 8).map((sub, idx) => (
              <div key={idx} className="py-2 flex items-center justify-between gap-3">
                <div className="truncate">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                      {sub.exerciseId}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                        sub.isPassed
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                          : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900'
                      }`}
                    >
                      {sub.isPassed ? 'PASSED' : 'FAILED'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {sub.sqlQuery}
                  </div>
                </div>
                <button
                  onClick={() => onNavigateToExercise(sub.exerciseId)}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                >
                  Xem bài
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
