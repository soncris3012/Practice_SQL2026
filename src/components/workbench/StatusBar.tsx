'use client';

import React from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Database,
  Cloud,
  HardDrive,
  AlertTriangle,
} from 'lucide-react';
import { CloudSyncStatus, DatabaseId } from '@/types';

interface StatusBarProps {
  connectionState: 'connected' | 'executing' | 'success' | 'error';
  selectedDb: DatabaseId;
  userLabel: string;
  cloudStatus: CloudSyncStatus;
  elapsedText: string;
  rowsCount: number | null;
  cursorPos: { line: number; col: number };
}

export const StatusBar: React.FC<StatusBarProps> = ({
  connectionState,
  selectedDb,
  userLabel,
  cloudStatus,
  elapsedText,
  rowsCount,
  cursorPos,
}) => {
  const renderConnectionState = () => {
    if (connectionState === 'executing') {
      return (
        <span className="flex items-center gap-1.5 text-[#0078D4] dark:text-white">
          <Loader2 className="w-[12px] h-[12px] animate-spin" />
          <span>Executing query...</span>
        </span>
      );
    }
    if (connectionState === 'error') {
      return (
        <span className="flex items-center gap-1.5 text-[#D32F2F] dark:text-[#FFD6D6] font-semibold">
          <AlertCircle className="w-[12px] h-[12px]" />
          <span>Query completed with errors</span>
        </span>
      );
    }
    if (connectionState === 'success') {
      return (
        <span className="flex items-center gap-1.5 text-[#2E7D32] dark:text-white">
          <CheckCircle2 className="w-[12px] h-[12px]" />
          <span>Query executed successfully</span>
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 bg-[#2E7D32] rounded-[1px]" />
        <span>Connected</span>
      </span>
    );
  };

  const renderCloudIcon = () => {
    if (cloudStatus.state === 'saving') {
      return <Loader2 className="w-[11px] h-[11px] animate-spin text-[#0078D4] dark:text-white" />;
    }
    if (cloudStatus.state === 'synced') {
      return <Cloud className="w-[11px] h-[11px] text-[#2E7D32] dark:text-[#89D185]" />;
    }
    if (cloudStatus.state === 'error') {
      return <AlertTriangle className="w-[11px] h-[11px] text-[#D32F2F] dark:text-[#FFD6D6]" />;
    }
    return <HardDrive className="w-[11px] h-[11px] text-[#5A5A5A] dark:text-white/90" />;
  };

  return (
    <footer className="h-[24px] shrink-0 bg-[#F3F3F3] dark:bg-[#007ACC] border-t border-[#CCCCCC] dark:border-[#007ACC] px-2.5 flex items-center justify-between text-[11px] text-[#1E1E1E] dark:text-white select-none overflow-hidden">
      {/* Left section */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-1.5 font-medium shrink-0">
          {renderConnectionState()}
        </div>

        <span className="hidden sm:inline opacity-40">|</span>
        <span className="hidden sm:inline font-sql truncate">
          LOCALHOST\SQLEXPRESS ({userLabel})
        </span>

        <span className="hidden md:inline opacity-40">|</span>
        <span className="hidden md:inline-flex items-center gap-1 font-sql">
          <Database className="w-[11px] h-[11px] opacity-80" />
          {selectedDb}
        </span>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 font-sql shrink-0 tabular-nums">
        {/* Cloud Sync Indicator */}
        <span
          title={cloudStatus.errorDetail || cloudStatus.label}
          className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-[2px] bg-white/80 dark:bg-black/20 border border-[#CCCCCC] dark:border-white/20 text-[10px]"
        >
          {renderCloudIcon()}
          <span>{cloudStatus.label}</span>
        </span>

        {elapsedText && (
          <span className="hidden sm:inline" title="Thời gian thực thi">
            {elapsedText}
          </span>
        )}

        {rowsCount !== null && (
          <span className="hidden sm:inline">
            {rowsCount} {rowsCount === 1 ? 'row' : 'rows'}
          </span>
        )}

        <span>
          Ln {cursorPos.line}, Col {cursorPos.col}
        </span>
      </div>
    </footer>
  );
};
