'use client';

import React, { useState } from 'react';
import { AlertCircle, Database, Lock, Moon, Sun } from 'lucide-react';

interface AuthGateProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isSigningIn: boolean;
  onSignInGoogle: () => Promise<string | null>;
  onSignInEmail: (email: string, password: string) => Promise<string | null>;
  onSignUpEmail: (
    email: string,
    password: string,
    displayName: string
  ) => Promise<string | null>;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  darkMode,
  onToggleDarkMode,
  isSigningIn,
  onSignInGoogle,
  onSignInEmail,
  onSignUpEmail,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const switchTab = (next: 'login' | 'register') => {
    setTab(next);
    setErrorMsg(null);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }
    const err = await onSignInEmail(email.trim(), password);
    if (err) setErrorMsg(err);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!displayName.trim()) {
      setErrorMsg('Vui lòng nhập họ tên.');
      return;
    }
    if (!email.trim() || !password) {
      setErrorMsg('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không khớp.');
      return;
    }
    const err = await onSignUpEmail(email.trim(), password, displayName.trim());
    if (err) setErrorMsg(err);
  };

  const handleGoogleClick = async () => {
    setErrorMsg(null);
    const err = await onSignInGoogle();
    if (err) setErrorMsg(err);
  };

  return (
    <div className="min-h-screen w-screen flex flex-col bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      {/* Minimal top bar */}
      <header className="h-[44px] px-4 border-b border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] flex items-center justify-between">
        <div className="flex items-center gap-2 text-[13px] font-semibold">
          <Database className="w-4 h-4 text-[#2563EB]" />
          <span>Practice SQL 2026</span>
        </div>
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:bg-[#F3F4F6] dark:hover:bg-[#1F242D] flex items-center gap-1.5 text-[12px] text-[#374151] dark:text-[#D1D5DB]"
          title={darkMode ? 'Chế độ sáng' : 'Chế độ tối'}
        >
          {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{darkMode ? 'Sáng' : 'Tối'}</span>
        </button>
      </header>

      {/* Centered Auth Gate Card */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[400px] rounded-[8px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#14171D] p-5">
          {/* Notice Banner */}
          <div className="mb-4 p-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#0B0D10] flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div className="text-[12.5px] leading-[1.45] text-[#374151] dark:text-[#D1D5DB]">
              Yêu cầu đăng nhập hoặc đăng ký tài khoản để vào học và thực hành SQL.
            </div>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-[#E5E7EB] dark:border-[#242933] mb-4">
            <button
              type="button"
              onClick={() => switchTab('login')}
              className={`pb-2.5 text-[13px] font-medium border-b-2 transition-colors ${
                tab === 'login'
                  ? 'border-[#2563EB] text-[#2563EB]'
                  : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => switchTab('register')}
              className={`pb-2.5 text-[13px] font-medium border-b-2 transition-colors ${
                tab === 'register'
                  ? 'border-[#2563EB] text-[#2563EB]'
                  : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
              }`}
            >
              Đăng ký
            </button>
          </div>

          {/* Error Box */}
          {errorMsg && (
            <div className="mb-3 px-3 py-2 rounded-[6px] border border-[#DC2626]/40 bg-[#FEF2F2] dark:bg-[#2A1215] text-[#DC2626] dark:text-[#FCA5A5] text-[12px] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ten@example.com"
                  autoComplete="email"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  autoComplete="current-password"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <button
                type="submit"
                disabled={isSigningIn}
                className="w-full h-[34px] rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[13px] font-medium transition-colors"
              >
                {isSigningIn ? 'Đang xử lý...' : 'Đăng nhập'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Họ và tên
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  autoComplete="name"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ten@example.com"
                  autoComplete="email"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ít nhất 6 ký tự"
                  autoComplete="new-password"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] dark:text-[#D1D5DB] mb-1">
                  Xác nhận mật khẩu
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  autoComplete="new-password"
                  className="w-full h-[34px] px-3 text-[13px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <button
                type="submit"
                disabled={isSigningIn}
                className="w-full h-[34px] rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[13px] font-medium transition-colors"
              >
                {isSigningIn ? 'Đang tạo tài khoản...' : 'Đăng ký tài khoản'}
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="my-4 flex items-center gap-2 text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
            <div className="flex-1 h-[1px] bg-[#E5E7EB] dark:bg-[#242933]" />
            <span>hoặc</span>
            <div className="flex-1 h-[1px] bg-[#E5E7EB] dark:bg-[#242933]" />
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={isSigningIn}
            className="w-full h-[34px] rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#0B0D10] hover:bg-[#F3F4F6] dark:hover:bg-[#1F242D] disabled:opacity-60 text-[#111827] dark:text-[#F3F4F6] text-[12.5px] font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{tab === 'login' ? 'Đăng nhập bằng Google' : 'Đăng ký bằng Google'}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
