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
    <div className="max-w-6xl mx-auto space-y-8 py-2">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white p-6 sm:p-10 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-blue-200 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Học phần Đại học Chuẩn Quốc Gia • HVKTQS
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Nền Tảng Học Tập Toàn Diện <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">
              Cơ Sở Dữ Liệu & SQL Playground
            </span>
          </h1>

          <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
            Hệ thống hóa toàn bộ kiến thức từ 13 bài giảng PDF: Mô hình ER, Đại số quan hệ, Chuẩn hóa 1NF - BCNF, Cấu trúc lưu trữ SQL Server, Thủ tục, Hàm, Trigger và môi trường thực hành SQL thực thi trực tiếp trên trình duyệt.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('lesson', resumeChapterId, resumeLessonId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-900 font-bold text-sm shadow-lg hover:bg-blue-50 transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-blue-900 text-blue-900" />
              Tiếp tục học ngay
            </button>

            <button
              onClick={() => onNavigate('playground')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-800/60 hover:bg-blue-800/80 text-white font-medium text-sm border border-white/20 transition-all"
            >
              <Terminal className="w-4 h-4" />
              Mở SQL Playground
            </button>
          </div>

          <div className="pt-2 text-xs text-blue-200/80 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Đang học dở: <strong>{resumeLessonTitle}</strong></span>
          </div>
        </div>

        {/* Decorative background shapes */}
        <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-10 top-10 opacity-10 hidden md:block pointer-events-none">
          <Terminal className="w-72 h-72 text-white" />
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Chương bài giảng</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">13 Chương</p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-0.5">
              {totalLessons} bài học chi tiết
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Tiến độ lý thuyết</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {percentComplete}%
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Đã xong {completedLessons.length}/{totalLessons} bài
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Bài tập SQL thực tế</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">
              {solvedExercises.length}/{totalExercises}
            </p>
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
              Đạt {percentExercises}% bài tập
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Code2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Đề thi chuẩn hóa</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">40 Câu</p>
            <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-0.5">
              60 phút chấm tự động
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Chapters Roadmap */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-600" />
              Lộ trình bài giảng 13 Chương
            </h2>
            <button
              onClick={() => onNavigate('summary')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              Xem tóm tắt ôn thi
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {courseChapters.map((ch) => {
              const chDone = ch.lessons.filter((l) => completedLessons.includes(l.id)).length;
              const chTotal = ch.lessons.length;
              const isDoneAll = chDone === chTotal && chTotal > 0;

              return (
                <div
                  key={ch.id}
                  className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                        Chương {ch.chapterNumber}
                      </span>
                      <span className="text-xs text-slate-400">• {ch.pdfFilename} ({ch.totalPages} slides)</span>
                      {isDoneAll && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn thành
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                      {ch.shortTitle}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {ch.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {chDone}/{chTotal}
                      </span>
                      <span className="text-slate-400"> bài</span>
                    </div>
                    <button
                      onClick={() => onNavigate('lesson', ch.id, ch.lessons[0]?.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors"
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
        <div className="space-y-6">
          {/* Pending Exercises Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-500" />
                Bài tập thực hành đề xuất
              </h3>
              <button
                onClick={() => onNavigate('exercises')}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Tất cả (30)
              </button>
            </div>

            <div className="space-y-2.5">
              {pendingExercises.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => onNavigate('exercises', undefined, undefined, ex.id)}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate pr-2">
                      {ex.title}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        ex.level === 'Cơ bản'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                          : ex.level === 'Trung bình'
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400'
                          : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400'
                      }`}
                    >
                      {ex.level}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {ex.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tools Promo */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-slate-800/80 dark:to-indigo-950/30 p-5 rounded-2xl border border-indigo-200/60 dark:border-indigo-800/40 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <Calculator className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Công cụ Tính Bao Đóng & Tìm Khóa
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Nhập tập thuộc tính và tập phụ thuộc hàm (F) bất kỳ để hệ thống tự động chứng minh từng bước thuật toán tìm bao đóng X+ và tìm tất cả các khóa ứng viên!
            </p>
            <button
              onClick={() => onNavigate('tools')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
            >
              Mở công cụ ngay
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mock Exam Promo */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-amber-600">
              <GraduationCap className="w-5 h-5" />
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                Đề Thi Thử Cuối Kỳ
              </h4>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Thử sức với bộ đề thi 40 câu hỏi trắc nghiệm tính giờ 60 phút, bao quát trọn vẹn 13 chương để đánh giá mức độ sẵn sàng thi môn Cơ sở dữ liệu.
            </p>
            <button
              onClick={() => onNavigate('quiz')}
              className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors shadow-sm"
            >
              Làm đề thi thử ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
