'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  BookOpen,
  Search,
  CheckCircle2,
  Bookmark,
  ArrowRight,
  Table as TableIcon,
  HelpCircle,
  Layers,
  FileText,
} from 'lucide-react';
import { examTips, comparisonTables } from '@/data/summaryData';
import { courseChapters } from '@/data/courseData';

interface SummaryViewProps {
  onNavigateToLesson: (chapterId: string, lessonId: string) => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({ onNavigateToLesson }) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [bookmarkedTips, setBookmarkedTips] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'tips' | 'comparisons' | 'chapters'>('tips');

  const toggleBookmark = (idx: number) => {
    setBookmarkedTips((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const filteredTips = examTips.filter(
    (t) =>
      t.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      t.rule.toLowerCase().includes(filterQuery.toLowerCase()) ||
      t.trap.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white">
              Sổ Tay Tổng Hợp & Ôn Thi CSDL
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Cẩm nang bẫy thi trắc nghiệm & tự luận, bảng đối chiếu khái niệm và tóm tắt công thức trọng tâm
            </p>
          </div>
        </div>
      </div>

      {/* Tabs & Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('tips')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'tips'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Bí quyết thi ({examTips.length})
          </button>
          <button
            onClick={() => setActiveTab('comparisons')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'comparisons'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Bảng so sánh ({comparisonTables.length})
          </button>
          <button
            onClick={() => setActiveTab('chapters')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'chapters'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Tóm tắt chương
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Lọc từ khóa / bẫy thi..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-xs font-mono rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* TAB 1: EXAM TIPS & TRAPS */}
      {activeTab === 'tips' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Danh sách mẹo ({filteredTips.length}):</span>
            {bookmarkedTips.length > 0 && (
              <span className="text-amber-600 dark:text-amber-400 font-semibold">
                ★ Đã đánh dấu ({bookmarkedTips.length})
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredTips.map((tip, idx) => {
              const isMarked = bookmarkedTips.includes(idx);
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border shadow-xs transition-all space-y-2.5 relative ${
                    isMarked
                      ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-slate-500">
                        #{idx + 1}
                      </span>
                      <span>{tip.title}</span>
                    </h3>
                    <button
                      onClick={() => toggleBookmark(idx)}
                      title="Đánh dấu để ôn tập"
                      className={`p-1 rounded transition-colors ${
                        isMarked
                          ? 'text-amber-500 bg-amber-100 dark:bg-amber-900/60'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded bg-blue-50/70 dark:bg-blue-950/30 text-blue-900 dark:text-blue-200 border border-blue-200/50 dark:border-blue-900/50 text-[11px]">
                      <strong className="font-mono">Quy tắc chuẩn:</strong> {tip.rule}
                    </div>

                    <div className="p-2 rounded bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200 border border-rose-200/50 dark:border-rose-900/50 text-[11px]">
                      <strong className="font-mono">Cạm bẫy / Lỗi sai:</strong> {tip.trap}
                    </div>

                    <div className="p-2 rounded bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border border-emerald-200/50 dark:border-emerald-900/50 text-[11px]">
                      <strong className="font-mono">Cách giải quyết:</strong> {tip.howToAvoid}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: COMPARISON TABLES */}
      {activeTab === 'comparisons' && (
        <div className="space-y-4">
          {comparisonTables.map((tbl, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <TableIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                  {tbl.title}
                </h3>
              </div>

              <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold text-[11px] uppercase tracking-wider">
                    <tr>
                      {tbl.columns.map((col, ci) => (
                        <th key={ci} className="px-3 py-2 border-b border-slate-200 dark:border-slate-700">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {tbl.rows.map((row, ri) => (
                      <tr key={ri} className="even:bg-slate-50/50 dark:even:bg-slate-800/20 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-3 py-2 text-slate-800 dark:text-slate-200 ${
                              ci === 0 ? 'font-semibold text-slate-900 dark:text-white' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: CHAPTER SUMMARIES */}
      {activeTab === 'chapters' && (
        <div className="space-y-3">
          {courseChapters.map((ch) => (
            <div
              key={ch.id}
              className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 px-2 py-0.5 rounded border border-blue-200/50 dark:border-blue-800/50">
                    CHƯƠNG {ch.chapterNumber}
                  </span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-1">
                    {ch.title}
                  </h3>
                </div>
                <button
                  onClick={() => onNavigateToLesson(ch.id, ch.lessons[0]?.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shrink-0"
                >
                  <span>Học chương này</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {ch.lessons.map((les) => (
                  <div
                    key={les.id}
                    onClick={() => onNavigateToLesson(ch.id, les.id)}
                    className="p-2 rounded-md bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 border border-slate-200/60 dark:border-slate-700/60 cursor-pointer transition-colors text-xs space-y-0.5"
                  >
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {les.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                      {les.summary[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
