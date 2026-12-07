'use client';

import React from 'react';
import { X, Play, BookOpen } from 'lucide-react';
import { tsqlCheatSheets } from '@/data/cheatSheet';
import { DatabaseId } from '@/types';
import { MathText } from './MathText';

interface ReferenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertSqlExample: (sql: string, dbId?: DatabaseId) => void;
  onOpenFullLessons: () => void;
}

export const ReferenceDrawer: React.FC<ReferenceDrawerProps> = ({
  isOpen,
  onClose,
  onInsertSqlExample,
  onOpenFullLessons,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 top-[44px] bottom-[26px] w-full sm:w-[540px] max-w-[92vw] z-40 bg-[#FFFFFF] dark:bg-[#0B0D10] border-l border-[#E5E7EB] dark:border-[#242933] flex flex-col text-[13px] text-[#111827] dark:text-[#F3F4F6]">
      <div className="h-[40px] shrink-0 px-4 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between gap-2">
        <span className="font-semibold text-[13.5px]">Tra cứu cú pháp nhanh</span>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFullLessons}
            className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:border-[#2563EB] text-[12px] font-medium inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-[12px] h-[12px] text-[#2563EB]" />
            <span>Mở bài học</span>
          </button>
          <button
            onClick={onClose}
            title="Đóng"
            className="p-1.5 rounded-[6px] hover:bg-[#E5E7EB] dark:hover:bg-[#1F242D]"
          >
            <X className="w-[14px] h-[14px]" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#242933]">
        {tsqlCheatSheets.map((item) => (
          <section key={item.id} className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-[13.5px]">
                <MathText text={item.title} />
              </h3>
              <span className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
                {item.chapterRange}
              </span>
            </div>

            <ul className="space-y-1 font-mono text-[12px] leading-[1.6] text-[#374151] dark:text-[#D1D5DB]">
              {item.syntaxLines.map((ln, idx) => (
                <li key={idx}>
                  · <MathText text={ln} />
                </li>
              ))}
            </ul>

            <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-hidden">
              <div className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between text-[11.5px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                <span>{item.sourceRef}</span>
                <button
                  onClick={() => onInsertSqlExample(item.codeExample, item.targetDb)}
                  className="h-[24px] px-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] font-sans font-medium inline-flex items-center gap-1"
                >
                  <Play className="w-[10px] h-[10px] fill-current" />
                  <span>Chèn vào Editor</span>
                </button>
              </div>
              <pre className="p-3 bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[12px] leading-[1.55] overflow-x-auto whitespace-pre-wrap">
                {item.codeExample}
              </pre>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
