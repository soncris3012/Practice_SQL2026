'use client';

import React, { useState } from 'react';
import { Brain, ArrowRight, BookOpen, Layers, CheckCircle2, Network } from 'lucide-react';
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
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white">
              Sơ Đồ Mối Quan Hệ & Cấu Trúc Khóa Học
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Mạng lưới liên kết khái niệm: ERD, Quan hệ, Đại số quan hệ, Chuẩn hóa, SQL và Giao dịch
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout: Nodes Grid on Left + Details Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Nodes Grid (8 Cols) */}
        <div className="lg:col-span-8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {mindmapNodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const colorClasses = getCategoryColor(node.category);

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer space-y-1.5 relative shadow-xs ${
                    isSelected
                      ? `${colorClasses} ring-1 ring-blue-500`
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="uppercase tracking-wider opacity-75 text-[10px] font-semibold">
                      {node.category}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {node.id.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="font-semibold text-xs text-slate-900 dark:text-white leading-tight">
                    {node.label}
                  </h3>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {node.description}
                  </p>

                  {node.connections.length > 0 && (
                    <div className="pt-1.5 text-[10px] font-mono text-slate-400 flex items-center gap-1 border-t border-slate-100 dark:border-slate-800/60">
                      <span>Liên kết:</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {node.connections.map((c) => c.toUpperCase()).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Inspector (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 sticky top-20">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Chi tiết khái niệm
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {selectedNode.label}
              </h2>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {selectedNode.description}
            </p>

            {relatedChapter && (
              <div className="space-y-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                  Tài liệu: {relatedChapter.pdfFilename}
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    Bài học liên quan:
                  </span>
                  <div className="space-y-1">
                    {relatedChapter.lessons.map((les) => (
                      <div
                        key={les.id}
                        className="px-2 py-1.5 rounded-md bg-slate-50 dark:bg-slate-800 text-[11px] font-medium text-slate-800 dark:text-slate-200"
                      >
                        • {les.title}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onNavigateToChapter(selectedNode.chapterId || 'chuong-1')}
                  className="w-full mt-2 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Vào học chương này</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
