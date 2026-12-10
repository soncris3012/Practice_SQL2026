'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  Check,
  BookOpen,
  Database,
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

export type WorkspaceMode = 'lessons' | 'sql' | 'normalization' | 'quiz' | 'admin';

interface TopToolbarProps {
  activeMode: WorkspaceMode;
  onChangeMode: (mode: WorkspaceMode) => void;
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
  isAdmin: boolean;
  onSignIn: () => void;
  onSignInEmail: (email: string, password: string) => Promise<string | null>;
  onSignOut: () => void;
  isSigningIn: boolean;
}

const MODE_TABS: Array<{ id: WorkspaceMode; label: string; adminOnly?: boolean }> = [
  { id: 'lessons', label: 'Bài học' },
  { id: 'sql', label: 'Thực hành SQL' },
  { id: 'normalization', label: 'Chuẩn hóa' },
  { id: 'quiz', label: 'Trắc nghiệm' },
  { id: 'admin', label: 'Quản trị', adminOnly: true },
];

export const TopToolbar: React.FC<TopToolbarProps> = ({
  activeMode,
  onChangeMode,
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
  isAdmin,
  onSignIn,
  onSignInEmail,
  onSignOut,
  isSigningIn,
}) => {
  const [authMenuOpen, setAuthMenuOpen] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const authMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (authMenuRef.current && !authMenuRef.current.contains(e.target as Node)) {
        setAuthMenuOpen(false);
        setShowEmailForm(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    const err = await onSignInEmail(emailInput, passwordInput);
    if (err) {
      setEmailError(err);
    } else {
      setAuthMenuOpen(false);
      setShowEmailForm(false);
      setPasswordInput('');
    }
  };

  const showSidebarToggle = activeMode === 'lessons' || activeMode === 'sql';

  return (
    <header className="h-[44px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] px-3 flex items-center justify-between gap-2 text-[13px] text-[#111827] dark:text-[#F3F4F6] select-none">
      {/* Left: Sidebar Toggle + Primary Workspace Navigation + Contextual SQL Controls */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar h-full">
        {showSidebarToggle && (
          <button
            onClick={onToggleSidebar}
            title={isSidebarVisible ? 'Ẩn danh mục trái' : 'Hiện danh mục trái'}
            className={`h-[30px] w-[30px] flex items-center justify-center rounded-[6px] border transition-colors shrink-0 ${
              isSidebarVisible
                ? 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] text-[#111827] dark:text-[#F3F4F6]'
                : 'bg-transparent border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:bg-[#FFFFFF] dark:hover:bg-[#0B0D10]'
            }`}
          >
            <PanelLeft className="w-[15px] h-[15px]" />
          </button>
        )}

        {/* Primary Workspace Tabs */}
        <nav className="flex items-stretch h-full">
          {MODE_TABS.filter((tab) => !tab.adminOnly || isAdmin).map((tab) => {
            const isActive = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChangeMode(tab.id)}
                className={`px-3 h-full inline-flex items-center border-b-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
                    : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Contextual SQL Controls */}
        {activeMode === 'sql' && (
          <>
            <span className="h-[18px] w-[1px] bg-[#E5E7EB] dark:bg-[#242933] mx-1 shrink-0" />

            <div className="flex items-center gap-1.5 h-[30px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] px-2 shrink-0">
              <Database className="w-[13px] h-[13px] text-[#6B7280] dark:text-[#9CA3AF] shrink-0" />
              <select
                value={selectedDb}
                onChange={(e) => onSelectDb(e.target.value as DatabaseId)}
                aria-label="Chọn cơ sở dữ liệu"
                className="bg-transparent text-[12.5px] font-mono font-medium text-[#111827] dark:text-[#F3F4F6] focus:outline-none cursor-pointer"
              >
                {databaseList.map((db) => (
                  <option key={db.id} value={db.id} className="bg-[#FFFFFF] dark:bg-[#14171D]">
                    {db.id}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onExecute}
              disabled={isExecuting}
              title="Thực thi truy vấn (F5 / Ctrl+Enter)"
              className="h-[30px] px-3 inline-flex items-center gap-1.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-medium transition-colors disabled:opacity-60 shrink-0"
            >
              <Play className="w-[12px] h-[12px] fill-current" />
              <span>{isExecuting ? 'Đang chạy...' : 'Chạy'}</span>
              <span className="font-mono text-[11px] opacity-80 hidden sm:inline">F5</span>
            </button>

            <button
              onClick={onCheckExercise}
              disabled={!hasActiveExercise || isChecking}
              title="Chấm điểm bài tập đang mở"
              className="h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] hover:border-[#2563EB] disabled:opacity-50 text-[12.5px] font-medium transition-colors disabled:cursor-not-allowed shrink-0"
            >
              <Check className="w-[13px] h-[13px]" />
              <span>{isChecking ? 'Đang chấm...' : 'Chấm bài'}</span>
            </button>

            <button
              onClick={onResetDb}
              title="Khôi phục dữ liệu mẫu gốc"
              className="h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27] text-[12.5px] text-[#374151] dark:text-[#D1D5DB] transition-colors shrink-0"
            >
              <RotateCcw className="w-[13px] h-[13px]" />
              <span className="hidden xl:inline">Khôi phục</span>
            </button>

            <button
              onClick={onToggleDrawer}
              title="Tra cứu nhanh cú pháp T-SQL"
              className={`h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[6px] border text-[12.5px] font-medium transition-colors shrink-0 ${
                isDrawerOpen
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27]'
              }`}
            >
              <BookOpen className="w-[13px] h-[13px]" />
              <span className="hidden md:inline">Tra cứu</span>
            </button>
          </>
        )}
      </div>

      {/* Right: Save, Theme, Account */}
      <div className="flex items-center gap-1.5 shrink-0">
        {activeMode === 'sql' && (
          <button
            onClick={onSaveDb}
            disabled={isSavingDb}
            title="Lưu trạng thái CSDL (Ctrl+S)"
            className="h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27] text-[12.5px] font-medium transition-colors disabled:opacity-60"
          >
            <Save className="w-[13px] h-[13px] text-[#6B7280] dark:text-[#9CA3AF]" />
            <span className="hidden md:inline">{isSavingDb ? 'Đang lưu...' : 'Lưu'}</span>
          </button>
        )}

        <button
          onClick={onToggleDarkMode}
          title={darkMode ? 'Chế độ sáng' : 'Chế độ tối'}
          aria-label="Đổi giao diện sáng tối"
          className="h-[30px] w-[30px] flex items-center justify-center rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27] text-[#6B7280] dark:text-[#9CA3AF] transition-colors"
        >
          {darkMode ? <Sun className="w-[14px] h-[14px]" /> : <Moon className="w-[14px] h-[14px]" />}
        </button>

        {!userEmail ? (
          <div className="relative" ref={authMenuRef}>
            <button
              onClick={() => {
                setAuthMenuOpen(!authMenuOpen);
                setEmailError(null);
              }}
              disabled={isSigningIn}
              className="h-[30px] px-3 inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] hover:border-[#2563EB] text-[12.5px] font-medium transition-colors"
            >
              <LogIn className="w-[13px] h-[13px] text-[#6B7280] dark:text-[#9CA3AF]" />
              <span>{isSigningIn ? 'Đang xử lý...' : 'Đăng nhập'}</span>
            </button>

            {authMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-64 bg-[#FFFFFF] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] z-50 p-2 text-[12.5px] space-y-1.5">
                {!showEmailForm ? (
                  <>
                    <button
                      onClick={() => {
                        setAuthMenuOpen(false);
                        onSignIn();
                      }}
                      className="w-full h-[32px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] hover:border-[#2563EB] text-left font-medium"
                    >
                      Đăng nhập Google
                    </button>
                    <button
                      onClick={() => setShowEmailForm(true)}
                      className="w-full h-[32px] px-2.5 rounded-[6px] hover:bg-[#F8F9FA] dark:hover:bg-[#1B1F27] text-left text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]"
                    >
                      Đăng nhập bằng Email
                    </button>
                  </>
                ) : (
                  <form onSubmit={handleEmailSubmit} className="space-y-2 p-1">
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Email"
                      className="w-full h-[32px] px-2.5 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[12px] focus:outline-none focus:border-[#2563EB]"
                    />
                    <input
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Mật khẩu"
                      className="w-full h-[32px] px-2.5 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[12px] focus:outline-none focus:border-[#2563EB]"
                    />
                    {emailError && (
                      <div className="text-[11.5px] text-[#DC2626] dark:text-[#F87171]">
                        {emailError}
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setShowEmailForm(false);
                          setEmailError(null);
                        }}
                        className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] text-[12px]"
                      >
                        Quay lại
                      </button>
                      <button
                        type="submit"
                        disabled={isSigningIn}
                        className="h-[28px] px-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium"
                      >
                        {isSigningIn ? 'Đang vào...' : 'Xác nhận'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="relative" ref={authMenuRef}>
            <button
              onClick={() => setAuthMenuOpen(!authMenuOpen)}
              className="h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] text-[12px] max-w-[180px]"
            >
              <span className="w-1.5 h-1.5 bg-[#16A34A] dark:bg-[#4ADE80] rounded-full shrink-0" />
              <span className="truncate font-medium">{userDisplayName || userEmail}</span>
              <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#6B7280]" />
            </button>

            {authMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-56 bg-[#FFFFFF] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] z-50 py-1 text-[12.5px]">
                <div className="px-3 py-2 border-b border-[#E5E7EB] dark:border-[#242933]">
                  <div className="font-semibold truncate">{userDisplayName || 'Tài khoản'}</div>
                  <div className="text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] truncate font-mono">
                    {userEmail}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setAuthMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F8F9FA] dark:hover:bg-[#1B1F27] text-[#DC2626] dark:text-[#F87171]"
                >
                  <LogOut className="w-[13px] h-[13px]" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
