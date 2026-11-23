'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Terminal,
  Code2,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Sparkles,
  BarChart3,
  Layers,
  GraduationCap,
  Calculator,
  Compass,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';

interface SidebarProps {
  currentView: string;
  currentChapterId?: string;
  currentLessonId?: string;
  completedLessons: string[];
  solvedExercises: string[];
  onSelectView: (view: string, chapterId?: string, lessonId?: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  currentChapterId,
  currentLessonId,
  completedLessons,
  onSelectView,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'chuong-1': true,
    'chuong-9': true,
    'chuong-10': true,
  });

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const navItems: Array<{ id: string; label: string; icon: any; count?: string }> = [
    { id: 'overview', label: 'Tổng quan', icon: Compass },
    { id: 'playground', label: 'SQL Playground', icon: Terminal },
    { id: 'exercises', label: 'Bài tập SQL', icon: Code2, count: '30' },
    { id: 'projects', label: 'Bài tập lớn', icon: Layers },
    { id: 'summary', label: 'Tổng hợp kiến thức', icon: Sparkles },
    { id: 'tools', label: 'Công cụ chuẩn hóa', icon: Calculator },
    { id: 'mindmap', label: 'Sơ đồ tư duy', icon: Brain },
    { id: 'quiz', label: 'Thi thử', icon: GraduationCap },
    { id: 'progress', label: 'Tiến độ', icon: BarChart3 },
  ];

  const totalLessons = courseChapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const percentComplete = Math.round((completedLessons.length / totalLessons) * 100) || 0;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* App Brand Header */}
        <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => {
              onSelectView('overview');
              onCloseMobile();
            }}
          >
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <DatabaseIcon className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-900 dark:text-white text-sm tracking-tight">
                Cơ Sở Dữ Liệu
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border border-slate-200 dark:border-slate-700">
                SQL.JS
              </span>
            </div>
          </div>
        </div>

        {/* Course Quick Progress Bar */}
        <div className="px-3.5 py-2.5 bg-slate-50/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Tiến độ</span>
            <span className="font-mono font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              {completedLessons.length}/{totalLessons} ({percentComplete}%)
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
          {/* Main Views */}
          <div className="space-y-0.5">
            <p className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              Chức năng
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectView(item.id);
                    onCloseMobile();
                  }}
                  className={`w-full relative flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 font-semibold before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-blue-600 before:rounded-r'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 tabular-nums border border-slate-200/60 dark:border-slate-700/60">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Chapters & Lessons Tree */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-2 pb-1">
              <p className="text-[10px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                Bài giảng
              </p>
            </div>

            <div className="space-y-0.5">
              {courseChapters.map((ch) => {
                const isExpanded = !!expandedChapters[ch.id];
                const isChapterActive = currentChapterId === ch.id && currentView === 'lesson';
                const chapterCompletedCount = ch.lessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const isAllChapterCompleted =
                  chapterCompletedCount === ch.lessons.length && ch.lessons.length > 0;

                return (
                  <div key={ch.id} className="rounded-md overflow-hidden">
                    <button
                      onClick={() => toggleChapter(ch.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-left text-xs font-medium transition-colors ${
                        isChapterActive
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2 flex-1 pr-2 truncate">
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">
                          {ch.chapterNumber}. {ch.shortTitle}
                        </span>
                      </div>
                      {isAllChapterCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      ) : (
                        <span className="font-mono text-[10px] text-slate-400 shrink-0 tabular-nums">
                          {chapterCompletedCount}/{ch.lessons.length}
                        </span>
                      )}
                    </button>

                    {/* Lessons list */}
                    {isExpanded && (
                      <div className="pl-5 pr-1 py-0.5 space-y-0.5 border-l border-slate-200 dark:border-slate-800 ml-3.5 my-0.5">
                        {ch.lessons.map((lesson) => {
                          const isLessonActive =
                            currentView === 'lesson' && currentLessonId === lesson.id;
                          const isCompleted = completedLessons.includes(lesson.id);

                          return (
                            <button
                              key={lesson.id}
                              onClick={() => {
                                onSelectView('lesson', ch.id, lesson.id);
                                onCloseMobile();
                              }}
                              className={`w-full flex items-center justify-between py-1 px-2 rounded text-[11px] text-left transition-colors ${
                                isLessonActive
                                  ? 'bg-blue-600 text-white font-medium shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                              }`}
                            >
                              <span className="truncate pr-1">{lesson.title.split(':')[0]}</span>
                              {isCompleted && (
                                <CheckCircle2
                                  className={`w-3 h-3 shrink-0 ${
                                    isLessonActive ? 'text-white' : 'text-emerald-500'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="h-10 px-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>SQLite WASM</span>
          </span>
          <span className="text-[10px] text-slate-400">v2.0</span>
        </div>
      </aside>
    </>
  );
};

function DatabaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
