'use client';

import React, { useState } from 'react';
import {
  Menu,
  Sun,
  Moon,
  Search,
  Cloud,
  CheckCircle,
  Database,
  X,
  BookOpen,
  Code2,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { sqlExercises } from '@/data/exercisesData';

interface HeaderProps {
  onToggleMobileMenu: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  completedLessonsCount: number;
  solvedExercisesCount: number;
  onNavigate: (view: string, chapterId?: string, lessonId?: string, exerciseId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleMobileMenu,
  darkMode,
  onToggleDarkMode,
  completedLessonsCount,
  solvedExercisesCount,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Search results calculation
  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return { lessons: [], exercises: [] };
    const q = searchQuery.toLowerCase().trim();

    const matchedLessons: { chapterId: string; lessonId: string; title: string; chapterTitle: string }[] = [];
    for (const ch of courseChapters) {
      for (const les of ch.lessons) {
        if (
          les.title.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q) ||
          les.summary.some((s) => s.toLowerCase().includes(q))
        ) {
          matchedLessons.push({
            chapterId: ch.id,
            lessonId: les.id,
            title: les.title,
            chapterTitle: ch.shortTitle,
          });
        }
      }
    }

    const matchedExercises = sqlExercises.filter(
      (ex) =>
        ex.title.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        ex.description.toLowerCase().includes(q)
    );

    return {
      lessons: matchedLessons.slice(0, 6),
      exercises: matchedExercises.slice(0, 6),
    };
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between">
      {/* Left side: Hamburger & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Input */}
        <div className="relative">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 w-52 sm:w-72 lg:w-96 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Tìm kiếm bài giảng, lệnh SQL, khái niệm..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="bg-transparent border-none outline-none text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 w-full"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Search dropdown results */}
          {isSearchOpen && (searchResults.lessons.length > 0 || searchResults.exercises.length > 0) && (
            <div className="absolute top-full left-0 mt-1.5 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50 divide-y divide-slate-100 dark:divide-slate-800">
              {searchResults.lessons.length > 0 && (
                <div className="p-2">
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Bài giảng liên quan
                  </p>
                  {searchResults.lessons.map((item) => (
                    <button
                      key={item.lessonId}
                      onClick={() => {
                        onNavigate('lesson', item.chapterId, item.lessonId);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-blue-500 shrink-0" />
                      <div className="truncate">
                        <div className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                          {item.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {item.chapterTitle}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.exercises.length > 0 && (
                <div className="p-2">
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Bài tập SQL thực hành
                  </p>
                  {searchResults.exercises.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => {
                        onNavigate('exercises', undefined, undefined, ex.id);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Code2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <div className="truncate">
                        <div className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                          {ex.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          Chủ đề: {ex.topic} • Mức: {ex.level}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right side: Stats, Supabase status & Theme Toggle */}
      <div className="flex items-center gap-3">
        {/* Progress badges */}
        <div className="hidden md:flex items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-200 dark:border-emerald-800/50">
            <CheckCircle className="w-3.5 h-3.5" />
            <span className="font-semibold">{completedLessonsCount}</span> bài học
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-800/50">
            <Database className="w-3.5 h-3.5" />
            <span className="font-semibold">{solvedExercisesCount}</span> bài SQL
          </div>
        </div>

        {/* Supabase status badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-medium bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
          <Cloud className="w-3 h-3 text-emerald-500 animate-pulse" />
          <span>Supabase Sync</span>
        </div>

        {/* Dark/Light mode toggle */}
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>
      </div>
    </header>
  );
};
