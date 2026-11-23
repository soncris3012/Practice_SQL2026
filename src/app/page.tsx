'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { CourseOverview } from '@/components/CourseOverview';
import { LessonView } from '@/components/LessonView';
import { SQLPlayground } from '@/components/SQLPlayground';
import { ExerciseView } from '@/components/ExerciseView';
import { SummaryView } from '@/components/SummaryView';
import { ToolsView } from '@/components/ToolsView';
import { MindmapView } from '@/components/MindmapView';
import { QuizView } from '@/components/QuizView';
import { ProgressView } from '@/components/ProgressView';
import { ProjectsView } from '@/components/ProjectsView';
import { courseChapters } from '@/data/courseData';
import { sqlExercises } from '@/data/exercisesData';
import { syncLessonProgress, supabase } from '@/lib/supabase';

export default function Home() {
  const [currentView, setCurrentView] = useState<string>('overview');
  const [currentChapterId, setCurrentChapterId] = useState<string>('chuong-1');
  const [currentLessonId, setCurrentLessonId] = useState<string>('bai-1-1');
  const [currentExerciseId, setCurrentExerciseId] = useState<string>(sqlExercises[0]?.id || 'ex-01');
  
  // Playground state
  const [playgroundDb, setPlaygroundDb] = useState<'qlsv' | 'qlda' | 'qlbh' | 'qltv'>('qlsv');
  const [playgroundQuery, setPlaygroundQuery] = useState<string>('SELECT * FROM SinhVien LIMIT 10;');

  // Progress state
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [solvedExercises, setSolvedExercises] = useState<string[]>([]);
  const [lastLessonId, setLastLessonId] = useState<string>('bai-1-1');

  // UI state
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Load saved state from LocalStorage and Supabase on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCompleted = JSON.parse(localStorage.getItem('practice_sql_completed_lessons') || '[]');
      setCompletedLessons(savedCompleted);

      const savedSolved = JSON.parse(localStorage.getItem('practice_sql_solved_exercises') || '[]');
      setSolvedExercises(savedSolved);

      const savedLast = localStorage.getItem('practice_sql_last_lesson_id');
      if (savedLast) setLastLessonId(savedLast);

      const isDark = localStorage.getItem('practice_sql_dark_mode') === 'true' ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(isDark);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      // Sync from Supabase in background
      const userId = localStorage.getItem('practice_sql_user_id');
      if (userId) {
        supabase
          .from('practice_sql_progress')
          .select('lesson_id, completed')
          .eq('user_id', userId)
          .then(({ data }) => {
            if (data && data.length > 0) {
              const cloudCompleted = data.filter((d) => d.completed).map((d) => d.lesson_id);
              const merged = Array.from(new Set([...savedCompleted, ...cloudCompleted]));
              setCompletedLessons(merged);
              localStorage.setItem('practice_sql_completed_lessons', JSON.stringify(merged));
            }
          });
      }
    }
  }, []);

  // Dark mode toggle
  const handleToggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (typeof window !== 'undefined') {
      localStorage.setItem('practice_sql_dark_mode', String(nextDark));
      if (nextDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  // Toggle completed lesson
  const handleToggleCompleteLesson = async (lessonId: string) => {
    const isCurrentlyDone = completedLessons.includes(lessonId);
    const nextStatus = !isCurrentlyDone;

    const updated = nextStatus
      ? [...completedLessons, lessonId]
      : completedLessons.filter((id) => id !== lessonId);

    setCompletedLessons(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('practice_sql_completed_lessons', JSON.stringify(updated));
    }

    await syncLessonProgress(lessonId, nextStatus);
  };

  // Solve Exercise
  const handleSolveExercise = (exerciseId: string) => {
    if (!solvedExercises.includes(exerciseId)) {
      const updated = [...solvedExercises, exerciseId];
      setSolvedExercises(updated);
      if (typeof window !== 'undefined') {
        localStorage.setItem('practice_sql_solved_exercises', JSON.stringify(updated));
      }
    }
  };

  // Navigation handler
  const handleNavigate = (
    view: string,
    chapterId?: string,
    lessonId?: string,
    exerciseId?: string
  ) => {
    setCurrentView(view);
    if (chapterId) setCurrentChapterId(chapterId);
    if (lessonId) {
      setCurrentLessonId(lessonId);
      setLastLessonId(lessonId);
      if (typeof window !== 'undefined') {
        localStorage.setItem('practice_sql_last_lesson_id', lessonId);
      }
    }
    if (exerciseId) setCurrentExerciseId(exerciseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open playground with custom query
  const handleOpenPlaygroundWithQuery = (
    db: 'qlsv' | 'qlda' | 'qlbh' | 'qltv',
    query?: string
  ) => {
    setPlaygroundDb(db);
    if (query) setPlaygroundQuery(query);
    setCurrentView('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Current Chapter & Lesson Objects
  const currentChapter =
    courseChapters.find((c) => c.id === currentChapterId) || courseChapters[0];
  const currentLesson =
    currentChapter.lessons.find((l) => l.id === currentLessonId) || currentChapter.lessons[0];

  // Calculate prev/next lesson
  let prevLesson: { chapterId: string; lessonId: string; title: string } | undefined;
  let nextLesson: { chapterId: string; lessonId: string; title: string } | undefined;

  const allFlatLessons: { chapterId: string; lessonId: string; title: string }[] = [];
  courseChapters.forEach((ch) => {
    ch.lessons.forEach((l) => {
      allFlatLessons.push({ chapterId: ch.id, lessonId: l.id, title: l.title });
    });
  });

  const curIdx = allFlatLessons.findIndex((l) => l.lessonId === currentLessonId);
  if (curIdx > 0) prevLesson = allFlatLessons[curIdx - 1];
  if (curIdx >= 0 && curIdx < allFlatLessons.length - 1) nextLesson = allFlatLessons[curIdx + 1];

  // Current Exercise Object
  const currentExercise =
    sqlExercises.find((ex) => ex.id === currentExerciseId) || sqlExercises[0];
  const curExIdx = sqlExercises.findIndex((ex) => ex.id === currentExerciseId);
  const nextEx = curExIdx >= 0 && curExIdx < sqlExercises.length - 1 ? sqlExercises[curExIdx + 1] : undefined;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 flex flex-col">
      {/* Sidebar Navigation */}
      <Sidebar
        currentView={currentView}
        currentChapterId={currentChapterId}
        currentLessonId={currentLessonId}
        completedLessons={completedLessons}
        solvedExercises={solvedExercises}
        onSelectView={(v, c, l) => handleNavigate(v, c, l)}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex flex-col flex-1 min-w-0">
        <Header
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          completedLessonsCount={completedLessons.length}
          solvedExercisesCount={solvedExercises.length}
          onNavigate={(v, c, l, e) => handleNavigate(v, c, l, e)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {currentView === 'overview' && (
            <CourseOverview
              completedLessons={completedLessons}
              solvedExercises={solvedExercises}
              lastLessonId={lastLessonId}
              onNavigate={(v, c, l, e) => handleNavigate(v, c, l, e)}
            />
          )}

          {currentView === 'lesson' && currentLesson && (
            <LessonView
              lesson={currentLesson}
              chapter={currentChapter}
              isCompleted={completedLessons.includes(currentLesson.id)}
              onToggleComplete={handleToggleCompleteLesson}
              onNavigateLesson={(c, l) => handleNavigate('lesson', c, l)}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
            />
          )}

          {currentView === 'playground' && (
            <SQLPlayground
              initialDb={playgroundDb}
              initialQuery={playgroundQuery}
              darkMode={darkMode}
            />
          )}

          {currentView === 'exercises' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Exercise Selector Ribbon */}
              <div className="bg-white dark:bg-slate-900 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mr-2 shrink-0">
                  Bài tập ({sqlExercises.length}):
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {sqlExercises.map((ex, i) => {
                    const isDone = solvedExercises.includes(ex.id);
                    const isCur = ex.id === currentExerciseId;
                    return (
                      <button
                        key={ex.id}
                        onClick={() => setCurrentExerciseId(ex.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
                          isCur
                            ? 'bg-blue-600 text-white shadow-xs'
                            : isDone
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/80'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-750'
                        }`}
                      >
                        <span>#{i + 1}</span>
                        {isDone && <span className="text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ExerciseView
                exercise={currentExercise}
                isSolved={solvedExercises.includes(currentExercise.id)}
                onSolveExercise={handleSolveExercise}
                onSelectNextExercise={nextEx ? () => setCurrentExerciseId(nextEx.id) : undefined}
                darkMode={darkMode}
              />
            </div>
          )}

          {currentView === 'projects' && (
            <ProjectsView
              onOpenPlaygroundWithQuery={handleOpenPlaygroundWithQuery}
            />
          )}

          {currentView === 'summary' && (
            <SummaryView
              onNavigateToLesson={(c, l) => handleNavigate('lesson', c, l)}
            />
          )}

          {currentView === 'tools' && <ToolsView />}

          {currentView === 'mindmap' && (
            <MindmapView
              onNavigateToChapter={(c) => {
                const ch = courseChapters.find((item) => item.id === c);
                handleNavigate('lesson', c, ch?.lessons[0]?.id);
              }}
            />
          )}

          {currentView === 'quiz' && (
            <QuizView
              onNavigateToChapter={(c) => {
                const ch = courseChapters.find((item) => item.id === c);
                handleNavigate('lesson', c, ch?.lessons[0]?.id);
              }}
            />
          )}

          {currentView === 'progress' && (
            <ProgressView
              completedLessons={completedLessons}
              solvedExercises={solvedExercises}
              onNavigateToLesson={(c, l) => handleNavigate('lesson', c, l)}
              onNavigateToExercise={(e) => handleNavigate('exercises', undefined, undefined, e)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
