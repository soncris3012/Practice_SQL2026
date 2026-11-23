'use client';

import React, { useState } from 'react';
import { Brain, ArrowRight, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { mindmapNodes } from '@/data/summaryData';
import { courseChapters } from '@/data/courseData';

interface MindmapViewProps {
  onNavigateToChapter: (chapterId: string) => void;
}

export const MindmapView: React.FC<MindmapViewProps> = ({ onNavigateToChapter }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ch1');

  const selectedNode = mindmapNodes.find((n) => n.id === selectedNodeId) || mindmapNodes[0];
  const relatedChapter = courseChapters.find((c) => c.id === selectedNode.chapterId);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'core':
        return 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300';
      case 'modeling':
        return 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300';
      case 'theory':
        return 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-300';
      case 'admin':
        return 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300';
      case 'sql':
        return 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300';
      case 'programming':
        return 'border-cyan-500 bg-cyan-50/50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-300';
      default:
        return 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-blue-200">
          <Brain className="w-3.5 h-3.5 text-amber-300" />
          Sơ Đồ Mối Liên Hệ Kiến Thức
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Sơ Đồ Tư Duy Hệ Thống Môn Học (Knowledge Mindmap)
        </h1>
        <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
          Trực quan hóa lộ trình và mối liên kết hữu cơ giữa 13 chương: từ Mô hình quan niệm ER đến Lý thuyết toán học chuẩn hóa, Kiến trúc vật lý và Kỹ thuật lập trình SQL nâng cao.
        </p>
      </div>

      {/* Main Layout: Nodes Grid on Left + Details Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nodes Grid (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mindmapNodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const colorClasses = getCategoryColor(node.category);

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 relative shadow-sm ${
                    isSelected
                      ? `${colorClasses} ring-2 ring-blue-500 shadow-md`
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="uppercase tracking-wider opacity-75">
                      {node.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {node.id.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                    {node.label}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {node.description}
                  </p>

                  {node.connections.length > 0 && (
                    <div className="pt-2 text-[10px] text-slate-400 flex items-center gap-1">
                      <span>Dẫn xuất sang:</span>
                      <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                        {node.connections.map((c) => c.toUpperCase()).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Inspector (1 Col) */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 sticky top-20">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Chi tiết khối kiến thức
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {selectedNode.label}
              </h2>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedNode.description}
            </p>

            {relatedChapter && (
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Tài liệu gốc: {relatedChapter.pdfFilename} ({relatedChapter.totalPages} slides)
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Các bài học trong chương:
                  </span>
                  {relatedChapter.lessons.map((les) => (
                    <div
                      key={les.id}
                      className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      • {les.title}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onNavigateToChapter(selectedNode.chapterId || 'chuong-1')}
                  className="w-full mt-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4" />
                  Mở bài học chi tiết của chương
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
