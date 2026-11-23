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
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-700 via-blue-700 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Tài Liệu Ôn Thi Cấp Tốc
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Tổng Hợp Kiến Thức Trọng Tâm & Bí Quyết Điểm Cao
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
          Tập trung vào những kiến thức cốt tử thường gặp trong đề thi hết môn: Các bẫy ngữ nghĩa SQL, bảng so sánh các khái niệm dễ nhầm lẫn và liên kết nhanh đến bài học chi tiết.
        </p>
      </div>

      {/* Tabs & Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('tips')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'tips'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Bí quyết & Bẫy khi thi ({examTips.length})
          </button>
          <button
            onClick={() => setActiveTab('comparisons')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'comparisons'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Bảng so sánh ({comparisonTables.length})
          </button>
          <button
            onClick={() => setActiveTab('chapters')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'chapters'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Tóm tắt 13 Chương
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Tìm theo từ khóa..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* TAB 1: EXAM TIPS & TRAPS */}
      {activeTab === 'tips' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Hiển thị {filteredTips.length} mẹo & bẫy thi trắc nghiệm / tự luận:</span>
            {bookmarkedTips.length > 0 && (
              <span className="text-amber-600 dark:text-amber-400 font-semibold">
                ★ Đã đánh dấu {bookmarkedTips.length} nội dung quan trọng
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTips.map((tip, idx) => {
              const isMarked = bookmarkedTips.includes(idx);
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border shadow-sm transition-all space-y-3 relative ${
                    isMarked
                      ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span>{tip.title}</span>
                    </h3>
                    <button
                      onClick={() => toggleBookmark(idx)}
                      title="Đánh dấu để ôn tập"
                      className={`p-1.5 rounded-lg transition-colors ${
                        isMarked
                          ? 'text-amber-500 bg-amber-100 dark:bg-amber-900/60'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200">
                      <strong>Quy tắc chuẩn:</strong> {tip.rule}
                    </div>

                    <div className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200">
                      <strong>Cạm bẫy / Lỗi sai:</strong> {tip.trap}
                    </div>

                    <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200">
                      <strong>Cách giải quyết:</strong> {tip.howToAvoid}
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
        <div className="space-y-8">
          {comparisonTables.map((tbl, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <TableIcon className="w-4 h-4 text-blue-600" />
                  {tbl.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tbl.description}
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold">
                    <tr>
                      {tbl.columns.map((col, ci) => (
                        <th key={ci} className="p-3 border-b border-slate-200 dark:border-slate-700">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {tbl.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`p-3 text-slate-800 dark:text-slate-200 ${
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
        <div className="space-y-4">
          {courseChapters.map((ch) => (
            <div
              key={ch.id}
              className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 px-2.5 py-0.5 rounded-full">
                    Chương {ch.chapterNumber}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1">
                    {ch.title}
                  </h3>
                </div>
                <button
                  onClick={() => onNavigateToLesson(ch.id, ch.lessons[0]?.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shrink-0"
                >
                  Xem bài học <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {ch.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {ch.lessons.map((les) => (
                  <div
                    key={les.id}
                    onClick={() => onNavigateToLesson(ch.id, les.id)}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer transition-colors text-xs space-y-1"
                  >
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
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
