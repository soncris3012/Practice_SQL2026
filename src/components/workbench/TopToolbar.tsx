'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  CheckSquare,
  BookOpen,
  Database,
  Server,
  Save,
  LogIn,
  LogOut,
  ChevronDown,
  Sun,
  Moon,
  PanelLeft,
} from 'lucide-react';
import { DatabaseId } from '@/types';
import { databaseList } from '@/data/databases';

interface TopToolbarProps {
  selectedDb: DatabaseId;
  onSelectDb: (dbId: DatabaseId) => void;
  onExecute: () => void;
  isExecuting: boolean;
  onResetDb: () => void;
  onCheckExercise: () => void;
  hasActiveExercise: boolean;
  isChecking: boolean;
  onSaveDb: () => void;
  isSavingDb: boolean;
  isDrawerOpen: boolean;
  onToggleDrawer: () => void;
  isSidebarVisible: boolean;
  onToggleSidebar: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  userEmail: string | null;
  userDisplayName: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  isSigningIn: boolean;
}

export const TopToolbar: React.FC<TopToolbarProps> = ({
  selectedDb,
  onSelectDb,
  onExecute,
  isExecuting,
  onResetDb,
  onCheckExercise,
  hasActiveExercise,
  isChecking,
  onSaveDb,
  isSavingDb,
  isDrawerOpen,
  onToggleDrawer,
  isSidebarVisible,
  onToggleSidebar,
  darkMode,
  onToggleDarkMode,
  userEmail,
  userDisplayName,
  onSignIn,
  onSignOut,
  isSigningIn,
}) => {
  const [authMenuOpen, setAuthMenuOpen] = useState(false);
  const authMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (authMenuRef.current && !authMenuRef.current.contains(e.target as Node)) {
        setAuthMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-[38px] shrink-0 bg-[#F3F3F3] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] px-2 flex items-center justify-between gap-2 text-[12px] text-[#1E1E1E] dark:text-[#D4D4D4] select-none">
      {/* Left: Sidebar toggle + Connection + DB Switcher + Action Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <button
          onClick={onToggleSidebar}
          title={isSidebarVisible ? 'Ẩn thanh bên trái' : 'Hiện thanh bên trái'}
          className={`h-[26px] w-[26px] flex items-center justify-center rounded-[3px] border transition-colors shrink-0 ${
            isSidebarVisible
              ? 'bg-[#E5E5E5] dark:bg-[#3E3E42] border-[#CCCCCC] dark:border-[#4F4F54]'
              : 'bg-transparent border-transparent hover:bg-[#E5E5E5] dark:hover:bg-[#3E3E42]'
          }`}
        >
          <PanelLeft className="w-[14px] h-[14px]" />
        </button>

        {/* Connection Context */}
        <div className="hidden md:flex items-center gap-1.5 px-2 h-[26px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] text-[11px] font-sql shrink-0">
          <Server className="w-[13px] h-[13px] text-[#0078D4] dark:text-[#4FC1FF]" />
          <span className="font-semibold">LOCALHOST\SQLEXPRESS</span>
          <span className="text-[#5A5A5A] dark:text-[#9D9D9D]">(sa)</span>
        </div>

        {/* Database Selector */}
        <div className="flex items-center gap-1 h-[26px] bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] px-1.5 shrink-0">
          <Database className="w-[13px] h-[13px] text-[#0078D4] dark:text-[#4FC1FF] shrink-0" />
          <select
            value={selectedDb}
            onChange={(e) => onSelectDb(e.target.value as DatabaseId)}
            aria-label="Chọn cơ sở dữ liệu"
            className="bg-transparent text-[12px] font-medium text-[#1E1E1E] dark:text-[#D4D4D4] focus:outline-none cursor-pointer pr-1"
          >
            {databaseList.map((db) => (
              <option key={db.id} value={db.id} className="bg-white dark:bg-[#252526]">
                {db.id}
              </option>
            ))}
          </select>
        </div>

        <span className="h-[18px] w-[1px] bg-[#CCCCCC] dark:bg-[#3C3C3C] mx-0.5 shrink-0" />

        {/* Execute (F5) */}
        <button
          onClick={onExecute}
          disabled={isExecuting}
          title="Chạy câu truy vấn hoặc đoạn mã đang bôi đen (F5 / Ctrl+Enter)"
          className="h-[26px] px-2.5 inline-flex items-center gap-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5F1FB] dark:hover:bg-[#3E3E42] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] text-[12px] font-medium transition-colors cursor-pointer disabled:opacity-60 shrink-0"
        >
          <Play className="w-[13px] h-[13px] fill-[#2E7D32] text-[#2E7D32]" />
          <span>{isExecuting ? 'Executing...' : 'Execute'}</span>
          <span className="text-[10px] font-sql text-[#5A5A5A] dark:text-[#9D9D9D] hidden sm:inline">
            (F5)
          </span>
        </button>

        {/* Check / Grade Exercise */}
        <button
          onClick={onCheckExercise}
          disabled={!hasActiveExercise || isChecking}
          title="Kiểm tra và chấm điểm bài tập hiện tại"
          className="h-[26px] px-2.5 inline-flex items-center gap-1.5 rounded-[3px] bg-[#0078D4] hover:bg-[#106EBE] disabled:bg-[#CCCCCC] dark:disabled:bg-[#3C3C3C] text-white disabled:text-[#777777] text-[12px] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
        >
          <CheckSquare className="w-[13px] h-[13px]" />
          <span>{isChecking ? 'Đang chấm...' : 'Chấm bài'}</span>
        </button>

        {/* Reset DB */}
        <button
          onClick={onResetDb}
          title="Khôi phục dữ liệu mẫu gốc của Database đang chọn"
          className="h-[26px] px-2 inline-flex items-center gap-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#FDECEA] dark:hover:bg-[#3F2323] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#D32F2F] text-[12px] text-[#1E1E1E] dark:text-[#D4D4D4] hover:text-[#D32F2F] dark:hover:text-[#F48771] transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-[13px] h-[13px]" />
          <span className="hidden lg:inline">Reset DB</span>
        </button>

        {/* Reference Cheat-Sheet Drawer */}
        <button
          onClick={onToggleDrawer}
          title="Mở/Đóng ngăn kéo Tài liệu tra cứu nhanh (Cheat-sheet, Chuẩn hóa, Trắc nghiệm)"
          className={`h-[26px] px-2.5 inline-flex items-center gap-1.5 rounded-[3px] border text-[12px] transition-colors cursor-pointer shrink-0 ${
            isDrawerOpen
              ? 'bg-[#0078D4] border-[#0078D4] text-white'
              : 'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5] dark:hover:bg-[#3E3E42]'
          }`}
        >
          <BookOpen className="w-[13px] h-[13px]" />
          <span className="hidden sm:inline">Tra cứu</span>
        </button>
      </div>

      {/* Right: Save DB (Ctrl+S), Theme Toggle, Auth [Sign In] */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Manual Save DB Snapshot */}
        <button
          onClick={onSaveDb}
          disabled={isSavingDb}
          title="Lưu ngay trạng thái Database & Snapshot (Ctrl+S)"
          className="h-[26px] px-2 inline-flex items-center gap-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5E5E5] dark:hover:bg-[#3E3E42] border border-[#CCCCCC] dark:border-[#3C3C3C] text-[12px] transition-colors cursor-pointer disabled:opacity-60"
        >
          <Save className="w-[13px] h-[13px] text-[#0078D4] dark:text-[#4FC1FF]" />
          <span className="hidden md:inline">{isSavingDb ? 'Saving...' : 'Save DB'}</span>
        </button>

        {/* SSMS Light / ADS Dark Toggle */}
        <button
          onClick={onToggleDarkMode}
          title={darkMode ? 'Chuyển sang SSMS Classic Light' : 'Chuyển sang Azure Data Studio Dark'}
          className="h-[26px] w-[26px] flex items-center justify-center rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5E5E5] dark:hover:bg-[#3E3E42] border border-[#CCCCCC] dark:border-[#3C3C3C] transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {darkMode ? (
            <Sun className="w-[13px] h-[13px] text-[#D7BA7D]" />
          ) : (
            <Moon className="w-[13px] h-[13px] text-[#5A5A5A]" />
          )}
        </button>

        {/* Auth Control */}
        {!userEmail ? (
          <button
            onClick={onSignIn}
            disabled={isSigningIn}
            title="Đăng nhập bằng Google để đồng bộ CSDL và tiến độ lên Cloud Firestore"
            className="h-[26px] px-2.5 inline-flex items-center gap-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5F1FB] dark:hover:bg-[#3E3E42] border border-[#CCCCCC] dark:border-[#3C3C3C] hover:border-[#0078D4] text-[12px] font-medium transition-colors cursor-pointer"
          >
            <LogIn className="w-[13px] h-[13px] text-[#0078D4] dark:text-[#4FC1FF]" />
            <span>{isSigningIn ? 'Signing in...' : 'Sign In'}</span>
          </button>
        ) : (
          <div className="relative" ref={authMenuRef}>
            <button
              onClick={() => setAuthMenuOpen(!authMenuOpen)}
              className="h-[26px] px-2 inline-flex items-center gap-1.5 rounded-[3px] bg-white dark:bg-[#1E1E1E] hover:bg-[#E5E5E5] dark:hover:bg-[#3E3E42] border border-[#CCCCCC] dark:border-[#3C3C3C] text-[11px] cursor-pointer max-w-[180px]"
            >
              <span className="w-2 h-2 bg-[#2E7D32] rounded-[2px] shrink-0" />
              <span className="truncate font-medium">
                {userDisplayName || userEmail}
              </span>
              <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
            </button>

            {authMenuOpen && (
              <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-[#252526] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] z-50 py-1 text-[12px]">
                <div className="px-3 py-1.5 border-b border-[#E5E5E5] dark:border-[#3C3C3C]">
                  <div className="font-semibold truncate">{userDisplayName || 'Signed In'}</div>
                  <div className="text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] truncate font-sql">
                    {userEmail}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setAuthMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#F3F3F3] dark:hover:bg-[#37373D] text-[#D32F2F] dark:text-[#F48771]"
                >
                  <LogOut className="w-[13px] h-[13px]" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
