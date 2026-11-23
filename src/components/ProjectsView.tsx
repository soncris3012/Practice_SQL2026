'use client';

import React, { useState } from 'react';
import {
  Layers,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  BookOpen,
  ArrowRight,
  Sparkles,
  Terminal,
  FolderKanban,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { ComprehensiveProject } from '@/types';

interface ProjectsViewProps {
  onOpenPlaygroundWithQuery: (db: 'qlsv' | 'qlda' | 'qlbh' | 'qltv', query?: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  onOpenPlaygroundWithQuery,
}) => {
  // Collect all projects from chapters
  const allProjects: { chapterTitle: string; project: ComprehensiveProject }[] = [];
  for (const ch of courseChapters) {
    if (ch.comprehensiveProject) {
      allProjects.push({
        chapterTitle: ch.title,
        project: ch.comprehensiveProject,
      });
    }
  }

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    allProjects[0]?.project.id || ''
  );
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [unlockedSolutions, setUnlockedSolutions] = useState<string[]>([]);

  const currentProjectItem =
    allProjects.find((p) => p.project.id === selectedProjectId) || allProjects[0];
  const project = currentProjectItem.project;

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const toggleSolution = (taskId: string) => {
    setUnlockedSolutions((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <FolderKanban className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white">
              Dự Án & Bài Tập Tổng Hợp CSDL
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Các kịch bản thiết kế CSDL thực tế, chuẩn hóa và viết truy vấn phức hợp từ đồ án môn học
            </p>
          </div>
        </div>
      </div>

      {/* Project Selector Bar */}
      <div className="flex flex-wrap gap-1.5">
        {allProjects.map((item) => (
          <button
            key={item.project.id}
            onClick={() => setSelectedProjectId(item.project.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors ${
              selectedProjectId === item.project.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {item.project.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Main Project Card */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-semibold">
            {currentProjectItem.chapterTitle}
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {project.title}
          </h2>
          <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-md border border-slate-200/70 dark:border-slate-700/60 font-sans mt-2">
            <strong className="font-mono text-[11px] text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
              Bối cảnh nghiệp vụ:
            </strong>
            {project.scenario}
          </div>
        </div>

        {/* Tasks Checklist */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              Danh sách nhiệm vụ ({project.tasks.length}):
            </span>
            <span className="font-mono text-slate-400 tabular-nums">
              Đã làm: {completedTasks.length}/{project.tasks.length}
            </span>
          </div>

          <div className="space-y-3">
            {project.tasks.map((task, idx) => {
              const isChecked = completedTasks.includes(task.id);
              const isSolutionOpen = unlockedSolutions.includes(task.id);

              return (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-lg border transition-all space-y-2.5 ${
                    isChecked
                      ? 'bg-emerald-50/30 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80'
                      : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-5 h-5 rounded flex items-center justify-center mt-0.5 transition-colors shrink-0 ${
                          isChecked
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-300 dark:border-slate-600 hover:border-emerald-500 bg-white dark:bg-slate-800'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>

                      <div>
                        <h4 className="font-semibold text-xs text-slate-900 dark:text-white">
                          <span className="font-mono mr-1.5 text-blue-600 dark:text-blue-400">#{idx + 1}</span>
                          {task.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {task.instruction}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        onOpenPlaygroundWithQuery(project.database, task.solution)
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-200 text-xs font-mono font-medium shrink-0 transition-colors"
                    >
                      <Terminal className="w-3 h-3 text-blue-500" />
                      <span>Mở Playground</span>
                    </button>
                  </div>

                  {/* Solution collapsible */}
                  <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
                    <button
                      onClick={() => toggleSolution(task.id)}
                      className="text-xs text-blue-600 dark:text-blue-400 font-mono font-medium hover:underline flex items-center gap-1"
                    >
                      {isSolutionOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                      <span>{isSolutionOpen ? 'Ẩn lời giải' : 'Xem lời giải tham khảo'}</span>
                    </button>

                    {isSolutionOpen && (
                      <div className="mt-2.5 p-3 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                        <div className="font-mono text-[11px] font-semibold text-slate-500">
                          Câu lệnh SQL mẫu:
                        </div>
                        <div className="p-2.5 rounded bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto border border-slate-800">
                          <pre>{task.solution}</pre>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-xs">
                          {task.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
