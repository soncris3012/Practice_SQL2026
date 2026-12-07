'use client';

import React from 'react';
import { CloudSyncStatus, DatabaseId } from '@/types';

interface StatusBarProps {
  connectionState: 'connected' | 'executing' | 'success' | 'error';
  selectedDb: DatabaseId;
  cloudStatus: CloudSyncStatus;
  elapsedText: string;
  rowsCount: number | null;
  cursorPos: { line: number; col: number };
  showSqlContext: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  connectionState,
  selectedDb,
  cloudStatus,
  elapsedText,
  rowsCount,
  cursorPos,
  showSqlContext,
}) => {
  const renderStateIndicator = () => {
    if (connectionState === 'executing') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[#2563EB] dark:text-[#60A5FA]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
          <span>Đang thực thi...</span>
        </span>
      );
    }
    if (connectionState === 'error') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[#DC2626] dark:text-[#F87171]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
          <span>Truy vấn có lỗi</span>
        </span>
      );
    }
    if (connectionState === 'success') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[#16A34A] dark:text-[#4ADE80]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
          <span>Hoàn tất</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]" />
        <span>Sẵn sàng</span>
      </span>
    );
  };

  if (!showSqlContext) {
    return null;
  }

  return (
    <footer className="h-[26px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-t border-[#E5E7EB] dark:border-[#242933] px-3 flex items-center justify-between text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] select-none overflow-hidden">
      <div className="flex items-center gap-3 min-w-0">
        {renderStateIndicator()}
        <span className="opacity-40">·</span>
        <span className="font-mono text-[#111827] dark:text-[#E5E7EB]">{selectedDb}</span>
      </div>

      <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
        {cloudStatus.state === 'synced' && <span>Đã đồng bộ</span>}
        {cloudStatus.state === 'saving' && <span>Đang lưu...</span>}
        {cloudStatus.state === 'error' && (
          <span className="text-[#DC2626] dark:text-[#F87171]" title={cloudStatus.errorDetail}>
            Lỗi đồng bộ
          </span>
        )}
        {elapsedText && <span className="hidden sm:inline">{elapsedText}</span>}
        {rowsCount !== null && <span className="hidden sm:inline">{rowsCount} dòng</span>}
        <span>
          Dòng {cursorPos.line}, Cột {cursorPos.col}
        </span>
      </div>
    </footer>
  );
};
