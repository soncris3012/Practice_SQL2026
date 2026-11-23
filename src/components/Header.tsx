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
    <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#090D16]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between">
      {/* Left side: Hamburger & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Input */}
        <div className="relative">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 w-52 sm:w-72 lg:w-80 transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500/20">
            <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="bg-transparent border-none outline-none text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 w-full"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block font-mono text-[10px] px-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 shrink-0">
                /
              </kbd>
            )}
          </div>

          {/* Search dropdown results */}
          {isSearchOpen && (searchResults.lessons.length > 0 || searchResults.exercises.length > 0) && (
            <div className="absolute top-full left-0 mt-1.5 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg overflow-hidden z-50 divide-y divide-slate-100 dark:divide-slate-800">
              {searchResults.lessons.length > 0 && (
                <div className="p-1.5">
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Bài giảng
                  </p>
                  {searchResults.lessons.map((item) => (
                    <button
                      key={item.lessonId}
                      onClick={() => {
                        onNavigate('lesson', item.chapterId, item.lessonId);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-2 p-1.5 rounded text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-blue-500 shrink-0" />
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
                <div className="p-1.5">
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Bài tập
                  </p>
                  {searchResults.exercises.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => {
                        onNavigate('exercises', undefined, undefined, ex.id);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center gap-2 p-1.5 rounded text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <div className="truncate">
                        <div className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                          {ex.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate font-mono">
                          {ex.topic} • {ex.level}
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
      <div className="flex items-center gap-2.5">
        {/* Progress badges */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-800 tabular-nums">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span className="font-semibold">{completedLessonsCount}</span> Bài
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-800 tabular-nums">
            <Database className="w-3 h-3 text-blue-500" />
            <span className="font-semibold">{solvedExercisesCount}</span> SQL
          </div>
        </div>

        {/* Supabase status badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Cloud Sync</span>
        </div>

        {/* Dark/Light mode toggle */}
        <button
          onClick={onToggleDarkMode}
          className="w-8 h-8 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>
      </div>
    </header>
  );
};
