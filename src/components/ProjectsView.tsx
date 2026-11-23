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
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-700 via-blue-700 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-blue-200">
          <Layers className="w-3.5 h-3.5 text-amber-300" />
          Bài Tập Tình Huống Doanh Nghiệp
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Bài Tập Tổng Hợp Cuối Chương & Đồ Án Môn Học
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
          Rèn luyện năng lực giải quyết bài toán lớn xuyên suốt: từ thiết kế mô hình thực thể ERD, chuẩn hóa 3NF, đến xây dựng CSDL, viết truy vấn thống kê nhiều bảng, thủ tục và triggers.
        </p>
      </div>

      {/* Project Selector Bar */}
      <div className="flex flex-wrap gap-2 text-xs">
        {allProjects.map((item) => (
          <button
            key={item.project.id}
            onClick={() => setSelectedProjectId(item.project.id)}
            className={`px-3.5 py-2 rounded-xl font-bold transition-all ${
              selectedProjectId === item.project.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            {item.project.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Main Project Card */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
            {currentProjectItem.chapterTitle}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {project.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <strong>Bối cảnh & Yêu cầu nghiệp vụ:</strong> {project.scenario}
          </p>
        </div>

        {/* Tasks Checklist */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
            <span>Danh sách các nhiệm vụ cần thực hiện ({project.tasks.length} phần):</span>
            <span className="text-xs font-normal text-slate-400">
              Đã xong {completedTasks.length}/{project.tasks.length}
            </span>
          </h3>

          <div className="space-y-4">
            {project.tasks.map((task, idx) => {
              const isChecked = completedTasks.includes(task.id);
              const isSolutionOpen = unlockedSolutions.includes(task.id);

              return (
                <div
                  key={task.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 ${
                    isChecked
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 transition-colors shrink-0 ${
                          isChecked
                            ? 'bg-emerald-600 text-white'
                            : 'border-2 border-slate-300 dark:border-slate-600 hover:border-emerald-500'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-4 h-4" />}
                      </button>

                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                          Nhiệm vụ {idx + 1}: {task.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                          {task.instruction}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        onOpenPlaygroundWithQuery(project.database, task.solution)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 text-blue-700 dark:text-blue-300 text-xs font-semibold shrink-0"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Mở trong SQL Playground
                    </button>
                  </div>

                  {/* Solution collapsible */}
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <button
                      onClick={() => toggleSolution(task.id)}
                      className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1"
                    >
                      {isSolutionOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      {isSolutionOpen ? 'Ẩn đáp án & Hướng dẫn' : 'Xem đáp án tham khảo & Hướng dẫn giải'}
                    </button>

                    {isSolutionOpen && (
                      <div className="mt-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                        <div className="font-bold text-slate-700 dark:text-slate-300">
                          Mã giải pháp:
                        </div>
                        <div className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto shadow-inner">
                          <pre>{task.solution}</pre>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 italic">
                          * Giải thích: {task.explanation}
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
