'use client';

import React from 'react';
import {
  BookOpen,
  Terminal,
  Code2,
  CheckCircle2,
  Play,
  ArrowRight,
  Sparkles,
  Trophy,
  Clock,
  Compass,
  Layers,
  GraduationCap,
  Calculator,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { sqlExercises } from '@/data/exercisesData';

interface CourseOverviewProps {
  completedLessons: string[];
  solvedExercises: string[];
  lastLessonId?: string;
  onNavigate: (view: string, chapterId?: string, lessonId?: string, exerciseId?: string) => void;
}

export const CourseOverview: React.FC<CourseOverviewProps> = ({
  completedLessons,
  solvedExercises,
  lastLessonId,
  onNavigate,
}) => {
  const totalChapters = courseChapters.length;
  const totalLessons = courseChapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const totalExercises = sqlExercises.length;
  const percentComplete = Math.round((completedLessons.length / totalLessons) * 100) || 0;
  const percentExercises = Math.round((solvedExercises.length / totalExercises) * 100) || 0;

  // Find last lesson info
  let resumeChapterId = 'chuong-1';
  let resumeLessonId = 'bai-1-1';
  let resumeLessonTitle = 'Bài 1: Khái Niệm CSDL, Hệ Quản Trị CSDL & Kiến Trúc Hệ Thống';

  if (lastLessonId) {
    for (const ch of courseChapters) {
      const found = ch.lessons.find((l) => l.id === lastLessonId);
      if (found) {
        resumeChapterId = ch.id;
        resumeLessonId = found.id;
        resumeLessonTitle = found.title;
        break;
      }
    }
  } else {
    // Find first uncompleted lesson
    for (const ch of courseChapters) {
      const uncompleted = ch.lessons.find((l) => !completedLessons.includes(l.id));
      if (uncompleted) {
        resumeChapterId = ch.id;
        resumeLessonId = uncompleted.id;
        resumeLessonTitle = uncompleted.title;
        break;
      }
    }
  }

  // Pending exercises (first 4 uncompleted)
  const pendingExercises = sqlExercises
    .filter((ex) => !solvedExercises.includes(ex.id))
    .slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-1">
      {/* Hero Workbench Banner */}
      <div className="relative overflow-hidden rounded-lg bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-60" />

        <div className="relative z-10 max-w-2xl space-y-3.5">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/60 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span>SQLite 3 • WebAssembly</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Cơ Sở Dữ Liệu
          </h1>

          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate('lesson', resumeChapterId, resumeLessonId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Tiếp tục học
            </button>

            <button
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              SQL Playground
            </button>
          </div>

          <div className="pt-1 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate">{resumeLessonTitle}</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-medium">Chương</span>
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <p className="text-2xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
            13
          </p>
        </div>

        <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-medium">Tiến độ</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-mono tracking-tight text-emerald-600 dark:text-emerald-400 tabular-nums">
            {percentComplete}%
          </p>
        </div>

        <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-medium">Bài tập</span>
            <Code2 className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
            {solvedExercises.length}<span className="text-slate-400 text-sm font-normal">/{totalExercises}</span>
          </p>
        </div>

        <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-medium">Đề thi</span>
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <p className="text-2xl font-bold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
            40 <span className="text-xs font-normal text-slate-400">câu</span>
          </p>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Cols: Chapters Roadmap */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-600" />
              Lộ trình học
            </h2>
            <button
              onClick={() => onNavigate('summary')}
              className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              Tóm tắt
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {courseChapters.map((ch) => {
              const chDone = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
              const chTotal = ch.lessons.length;
              const isDoneAll = chDone === chTotal && chTotal > 0;

              return (
                <div
                  key={ch.id}
                  className="p-3.5 bg-white dark:bg-[#0F172A] rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        Chương {ch.chapterNumber}
                      </span>
                      {isDoneAll && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" /> Hoàn thành
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                      {ch.shortTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {chDone}/{chTotal}
                    </span>
                    <button
                      onClick={() => onNavigate('lesson', ch.id, ch.lessons[0]?.id)}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      Vào học
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Quick practice & Pending tasks */}
        <div className="space-y-4">
          {/* Pending Exercises Card */}
          <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-blue-500" />
                Bài tập
              </h3>
              <button
                onClick={() => onNavigate('exercises')}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Tất cả ({totalExercises})
              </button>
            </div>

            <div className="space-y-2">
              {pendingExercises.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => onNavigate('exercises', undefined, undefined, ex.id)}
                  className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
                      {ex.title}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                        ex.level === 'Cơ bản'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900'
                          : ex.level === 'Trung bình'
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-900'
                          : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-900'
                      }`}
                    >
                      {ex.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tools Promo */}
          <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-purple-500" />
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">
                Công cụ chuẩn hóa
              </h4>
            </div>
            <button
              onClick={() => onNavigate('tools')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium transition-colors shadow-xs"
            >
              Mở công cụ
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mock Exam Promo */}
          <div className="bg-white dark:bg-[#0F172A] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-amber-500" />
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white">
                Thi thử
              </h4>
            </div>
            <button
              onClick={() => onNavigate('quiz')}
              className="w-full py-1.5 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition-colors shadow-xs"
            >
              Làm bài thi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
