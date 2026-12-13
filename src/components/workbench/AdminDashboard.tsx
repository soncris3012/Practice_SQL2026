'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Check,
  Copy,
  Download,
  Globe,
  HardDrive,
  Laptop,
  MapPin,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  ClientSessionTelemetry,
  deleteClientSession,
  listClientSessions,
} from '@/services/telemetryService';

interface AdminDashboardProps {
  totalExercises: number;
  totalLessons: number;
  onRequestExactGps?: () => Promise<void>;
}

const ONLINE_WINDOW_MS = 3 * 60 * 1000;
const STALE_WINDOW_MS = 24 * 60 * 60 * 1000;

type StatusFilter = 'all' | 'online' | 'gps' | 'active_learners';
type SortKey = 'recent' | 'sql_desc' | 'lessons_desc';

function formatRelativeTime(ms: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return `${diffSec} giây trước`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} giờ trước`;
  return new Date(ms).toLocaleDateString('vi-VN');
}

function formatExactTime(ms: number): string {
  return new Date(ms).toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function escapeCsvCell(val: string | number): string {
  const s = String(val ?? '');
  if (/[",\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  totalExercises,
  totalLessons,
  onRequestExactGps,
}) => {
  const [sessions, setSessions] = useState<ClientSessionTelemetry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('recent');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [copiedIp, setCopiedIp] = useState<string | null>(null);
  const [lastUpdatedMs, setLastUpdatedMs] = useState<number | null>(null);
  const [confirmClearStale, setConfirmClearStale] = useState(false);
  const [isClearingStale, setIsClearingStale] = useState(false);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await listClientSessions();
      setSessions(data);
      setLastUpdatedMs(Date.now());
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể tải danh sách phiên truy cập.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSessions();
    const timer = setInterval(loadSessions, 30000);
    return () => clearInterval(timer);
  }, [loadSessions]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSessionId(null);
        setConfirmClearStale(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const metrics = useMemo(() => {
    const now = Date.now();
    let online = 0;
    let gps = 0;
    let totalSqlPassed = 0;
    const uniqueAccounts = new Set<string>();

    const staleIds: string[] = [];

    sessions.forEach((s) => {
      if (now - s.lastActiveAtMs <= ONLINE_WINDOW_MS) online += 1;
      if (now - s.lastActiveAtMs > STALE_WINDOW_MS) staleIds.push(s.sessionId);
      if (s.locationSource === 'GPS') gps += 1;
      totalSqlPassed += s.passedCount;
      if (s.uid) uniqueAccounts.add(s.uid);
      else if (s.email) uniqueAccounts.add(s.email);
      else uniqueAccounts.add(s.sessionId);
    });

    const avgSql =
      sessions.length > 0 ? Math.round((totalSqlPassed / sessions.length) * 10) / 10 : 0;
    const avgPct =
      totalExercises > 0 && sessions.length > 0
        ? Math.round((avgSql / totalExercises) * 100)
        : 0;

    return {
      online,
      total: sessions.length,
      uniqueUsers: uniqueAccounts.size,
      avgSql,
      avgPct,
      gps,
      ipOnly: Math.max(0, sessions.length - gps),
      staleIds,
    };
  }, [sessions, totalExercises]);

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    const now = Date.now();
    const list = sessions.filter((s) => {
      const isOnline = now - s.lastActiveAtMs <= ONLINE_WINDOW_MS;
      if (statusFilter === 'online' && !isOnline) return false;
      if (statusFilter === 'gps' && s.locationSource !== 'GPS') return false;
      if (statusFilter === 'active_learners' && s.passedCount === 0 && s.completedLessonsCount === 0) {
        return false;
      }
      if (!q) return true;
      return (
        s.email.toLowerCase().includes(q) ||
        s.displayName.toLowerCase().includes(q) ||
        s.ipAddress.toLowerCase().includes(q) ||
        s.provinceCity.toLowerCase().includes(q) ||
        s.ward.toLowerCase().includes(q) ||
        s.deviceName.toLowerCase().includes(q) ||
        s.osName.toLowerCase().includes(q) ||
        s.browserName.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'sql_desc') return b.passedCount - a.passedCount || b.lastActiveAtMs - a.lastActiveAtMs;
      if (sortBy === 'lessons_desc') {
        return b.completedLessonsCount - a.completedLessonsCount || b.lastActiveAtMs - a.lastActiveAtMs;
      }
      return b.lastActiveAtMs - a.lastActiveAtMs;
    });
  }, [sessions, search, statusFilter, sortBy]);

  const selectedSession = useMemo(
    () => sessions.find((s) => s.sessionId === selectedSessionId) || null,
    [sessions, selectedSessionId]
  );

  const handleDelete = async (sessionId: string) => {
    try {
      await deleteClientSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.sessionId !== sessionId));
      if (selectedSessionId === sessionId) {
        setSelectedSessionId(null);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể xóa phiên.');
    }
  };

  const handleClearStaleSessions = async () => {
    if (metrics.staleIds.length === 0) return;
    setIsClearingStale(true);
    try {
      await Promise.all(metrics.staleIds.map((id) => deleteClientSession(id)));
      const staleSet = new Set(metrics.staleIds);
      setSessions((prev) => prev.filter((s) => !staleSet.has(s.sessionId)));
      if (selectedSessionId && staleSet.has(selectedSessionId)) {
        setSelectedSessionId(null);
      }
      setConfirmClearStale(false);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể dọn phiên cũ.');
    } finally {
      setIsClearingStale(false);
    }
  };

  const handleCopyIp = async (ip: string) => {
    try {
      await navigator.clipboard.writeText(ip);
      setCopiedIp(ip);
      setTimeout(() => setCopiedIp(null), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'TrangThai',
      'HoTen',
      'Email',
      'IP',
      'XaPhuong',
      'TinhThanhPho',
      'NguonViTri',
      'ThietBi',
      'HeDieuHanh',
      'TrinhDuyet',
      'RAM',
      'CPU_Cores',
      'ManHinh',
      'GPU',
      'BaiSQL_DaDat',
      'BaiHoc_HoanThanh',
      'HoatDongGanNhat',
    ];
    const now = Date.now();
    const rows = filteredSessions.map((s) => [
      now - s.lastActiveAtMs <= ONLINE_WINDOW_MS ? 'Online' : 'Offline',
      s.displayName || '',
      s.email || '',
      s.ipAddress,
      s.ward,
      s.provinceCity,
      s.locationSource,
      s.deviceName,
      s.osName,
      s.browserName,
      s.ramApprox,
      s.cpuCores,
      s.screenResolution,
      s.gpuRenderer,
      `${s.passedCount}/${totalExercises}`,
      `${s.completedLessonsCount}/${totalLessons}`,
      formatExactTime(s.lastActiveAtMs),
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `practice-sql-sessions-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      {/* Left / Main Operational Area */}
      <div className="flex-1 min-w-0 overflow-y-auto">
        <div className="max-w-[1380px] mx-auto px-5 py-5 space-y-4">
          {/* Header & Primary Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <h1 className="text-[17px] font-semibold tracking-tight">
                Giám sát phiên & Tiến độ người học
              </h1>
              {lastUpdatedMs && (
                <span className="font-mono text-[11.5px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                  Cập nhật{' '}
                  {new Date(lastUpdatedMs).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {metrics.staleIds.length > 0 &&
                (confirmClearStale ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      onClick={handleClearStaleSessions}
                      disabled={isClearingStale}
                      className="h-[32px] px-3 rounded-[6px] bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-[12px] font-medium"
                    >
                      {isClearingStale
                        ? 'Đang xóa...'
                        : `Xác nhận xóa ${metrics.staleIds.length} phiên (>24h)`}
                    </button>
                    <button
                      onClick={() => setConfirmClearStale(false)}
                      className="h-[32px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[12px]"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmClearStale(true)}
                    className="h-[32px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:border-[#DC2626] hover:text-[#DC2626] text-[12.5px] font-medium inline-flex items-center gap-1.5"
                  >
                    <Trash2 className="w-[13px] h-[13px]" />
                    <span>Dọn phiên &gt;24h ({metrics.staleIds.length})</span>
                  </button>
                ))}

              {onRequestExactGps && (
                <button
                  onClick={async () => {
                    await onRequestExactGps();
                    await loadSessions();
                  }}
                  title="Yêu cầu tọa độ GPS trình duyệt để lấy Xã/Phường cho thiết bị hiện tại"
                  className="h-[32px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12.5px] font-medium inline-flex items-center gap-1.5"
                >
                  <MapPin className="w-[13px] h-[13px] text-[#2563EB]" />
                  <span>Cập nhật GPS máy này</span>
                </button>
              )}

              <button
                onClick={handleExportCsv}
                disabled={filteredSessions.length === 0}
                className="h-[32px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D] disabled:opacity-50 text-[12.5px] font-medium inline-flex items-center gap-1.5"
              >
                <Download className="w-[13px] h-[13px]" />
                <span>Xuất CSV</span>
              </button>

              <button
                onClick={loadSessions}
                disabled={loading}
                className="h-[32px] px-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-[12.5px] font-medium inline-flex items-center gap-1.5"
              >
                <RefreshCw className={`w-[13px] h-[13px] ${loading ? 'animate-spin' : ''}`} />
                <span>Làm mới</span>
              </button>
            </div>
          </div>

          {/* Unified 4-Column Summary Strip (no nested cards) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] bg-[#F8F9FA] dark:bg-[#14171D] divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB] dark:divide-[#242933]">
            <div className="px-4 py-3">
              <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Đang truy cập
              </div>
              <div className="mt-1 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-[20px] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]" />
                  {metrics.online}
                </span>
                <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  / {metrics.total} phiên
                </span>
              </div>
            </div>

            <div className="px-4 py-3">
              <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Tài khoản đã ghi nhận
              </div>
              <div className="mt-1 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-[20px] font-semibold">{metrics.uniqueUsers}</span>
                <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  người dùng
                </span>
              </div>
            </div>

            <div className="px-4 py-3">
              <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Trung bình hoàn thành SQL
              </div>
              <div className="mt-1 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-[20px] font-semibold">
                  {metrics.avgSql}
                  <span className="text-[13px] font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                    /{totalExercises}
                  </span>
                </span>
                <span className="text-[12px] text-[#2563EB] font-medium">
                  ({metrics.avgPct}%)
                </span>
              </div>
            </div>

            <div className="px-4 py-3">
              <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Nguồn định vị
              </div>
              <div className="mt-1 flex items-baseline gap-3 font-mono tabular-nums">
                <span className="text-[20px] font-semibold">{metrics.gps}</span>
                <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  GPS · {metrics.ipOnly} IP
                </span>
              </div>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${sessions.length})` },
                  { id: 'online', label: `Online (${metrics.online})` },
                  { id: 'gps', label: `Có GPS (${metrics.gps})` },
                  { id: 'active_learners', label: 'Đã làm bài' },
                ] as { id: StatusFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  className={`h-[30px] px-2.5 rounded-[6px] border text-[12px] font-medium transition-colors ${
                    statusFilter === f.id
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-[14px] h-[14px] text-[#6B7280] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm tên, email, IP, thiết bị, tỉnh..."
                  className="h-[32px] w-[240px] pl-8 pr-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[12.5px] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-[32px] px-2.5 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[12.5px] focus:outline-none focus:border-[#2563EB]"
              >
                <option value="recent">Sắp xếp: Mới hoạt động</option>
                <option value="sql_desc">Sắp xếp: Bài SQL cao nhất</option>
                <option value="lessons_desc">Sắp xếp: Bài học cao nhất</option>
              </select>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-[8px] border border-[#DC2626] bg-[#F8F9FA] dark:bg-[#14171D] text-[13px] text-[#DC2626] dark:text-[#F87171]">
              {errorMsg}
            </div>
          )}

          {/* Sessions Table */}
          <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
            <table className="w-full border-collapse text-left text-[12.5px] leading-[1.45]">
              <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] text-[#111827] dark:text-[#F3F4F6]">
                <tr>
                  <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Trạng thái</th>
                  <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Tài khoản</th>
                  <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Tiến độ</th>
                  <th className="px-3 py-2.5 font-semibold whitespace-nowrap">IP & Vị trí</th>
                  <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Thiết bị & Cấu hình</th>
                  <th className="px-3 py-2.5 font-semibold w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                {filteredSessions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-[#6B7280] dark:text-[#9CA3AF]"
                    >
                      {loading ? 'Đang tải dữ liệu phiên...' : 'Không có phiên truy cập phù hợp.'}
                    </td>
                  </tr>
                ) : (
                  filteredSessions.map((s) => {
                    const isOnline = Date.now() - s.lastActiveAtMs <= ONLINE_WINDOW_MS;
                    const isSelected = selectedSessionId === s.sessionId;
                    const sqlPct =
                      totalExercises > 0
                        ? Math.min(100, Math.round((s.passedCount / totalExercises) * 100))
                        : 0;

                    return (
                      <tr
                        key={s.sessionId}
                        onClick={() =>
                          setSelectedSessionId(isSelected ? null : s.sessionId)
                        }
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#EFF6FF] dark:bg-[#172033]'
                            : 'hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]'
                        }`}
                      >
                        <td className="px-3 py-2.5 align-top whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5 font-medium">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isOnline
                                  ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                                  : 'bg-[#9CA3AF] dark:bg-[#4B5563]'
                              }`}
                            />
                            <span>{isOnline ? 'Online' : 'Offline'}</span>
                          </div>
                          <div className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                            {formatRelativeTime(s.lastActiveAtMs)}
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top">
                          <div className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                            {s.displayName || (s.email ? s.email.split('@')[0] : 'Khách')}
                          </div>
                          <div className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                            {s.email || s.sessionId.slice(0, 18)}
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top whitespace-nowrap min-w-[140px]">
                          <div className="flex items-center justify-between font-mono text-[12px] tabular-nums">
                            <span className="font-medium">
                              {s.passedCount}/{totalExercises} SQL
                            </span>
                            <span className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                              {sqlPct}%
                            </span>
                          </div>
                          <div className="mt-1 h-[4px] w-full bg-[#E5E7EB] dark:bg-[#242933] rounded-[2px] overflow-hidden">
                            <div
                              className="h-full bg-[#2563EB]"
                              style={{ width: `${sqlPct}%` }}
                            />
                          </div>
                          <div className="mt-1 font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                            {s.completedLessonsCount}/{totalLessons} bài học
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top">
                          <div
                            title={s.ipAddress}
                            className="font-mono text-[12px] tabular-nums text-[#111827] dark:text-[#E5E7EB] max-w-[180px] truncate"
                          >
                            {s.ipAddress}
                          </div>
                          <div className="text-[12px] text-[#374151] dark:text-[#D1D5DB] mt-0.5">
                            {s.ward} · {s.provinceCity}
                          </div>
                          <div className="font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                            Nguồn: {s.locationSource}
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top">
                          <div className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                            {s.deviceName} · {s.osName}
                          </div>
                          <div className="font-mono text-[11.5px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                            {s.browserName} · RAM: {s.ramApprox} · CPU: {s.cpuCores || '?'} nhân ·{' '}
                            {s.screenResolution}
                          </div>
                        </td>

                        <td
                          className="px-3 py-2.5 align-top text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => handleDelete(s.sessionId)}
                            title="Xóa bản ghi phiên"
                            className="p-1.5 rounded-[6px] text-[#6B7280] hover:text-[#DC2626] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27]"
                          >
                            <Trash2 className="w-[13px] h-[13px]" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Session Inspector Panel (slide-over on <lg, split-pane on lg+) */}
      {selectedSession && (
        <aside className="fixed inset-y-0 right-0 z-40 w-full max-w-[380px] lg:static lg:w-[360px] shrink-0 border-l border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] flex flex-col overflow-hidden">
          <div className="h-[44px] px-4 border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between shrink-0">
            <span className="text-[13px] font-semibold">Chi tiết phiên truy cập</span>
            <button
              onClick={() => setSelectedSessionId(null)}
              className="p-1 rounded-[6px] text-[#6B7280] hover:text-[#111827] dark:hover:text-[#F3F4F6]"
              title="Đóng (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-[12.5px]">
            {/* Account Block */}
            <div className="space-y-1.5 pb-3 border-b border-[#E5E7EB] dark:border-[#242933]">
              <div className="flex items-center gap-1.5 font-semibold text-[#111827] dark:text-[#F3F4F6]">
                <UserCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Tài khoản</span>
              </div>
              <div className="text-[13px] font-medium">
                {selectedSession.displayName || 'Chưa đặt tên'}
              </div>
              <div className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] break-all">
                {selectedSession.email || 'Không có email'}
              </div>
              <div className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] break-all">
                UID: {selectedSession.uid || 'N/A'}
              </div>
              <div className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] break-all">
                Session: {selectedSession.sessionId}
              </div>
              <div className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                Hoạt động: {formatExactTime(selectedSession.lastActiveAtMs)}
              </div>
            </div>

            {/* Network & Location Block */}
            <div className="space-y-1.5 pb-3 border-b border-[#E5E7EB] dark:border-[#242933]">
              <div className="flex items-center gap-1.5 font-semibold text-[#111827] dark:text-[#F3F4F6]">
                <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Mạng & Vị trí</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono tabular-nums">{selectedSession.ipAddress}</span>
                <button
                  onClick={() => handleCopyIp(selectedSession.ipAddress)}
                  className="h-[24px] px-2 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] text-[11px] inline-flex items-center gap-1"
                >
                  {copiedIp === selectedSession.ipAddress ? (
                    <>
                      <Check className="w-3 h-3 text-[#16A34A]" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Chép IP</span>
                    </>
                  )}
                </button>
              </div>
              <div>Phường/Xã: {selectedSession.ward}</div>
              <div>TP/Tỉnh: {selectedSession.provinceCity}</div>
              <div className="font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                Nguồn định vị: {selectedSession.locationSource}
              </div>
            </div>

            {/* Hardware & System Block */}
            <div className="space-y-1.5 pb-3 border-b border-[#E5E7EB] dark:border-[#242933]">
              <div className="flex items-center gap-1.5 font-semibold text-[#111827] dark:text-[#F3F4F6]">
                <Laptop className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Thiết bị & Phần cứng</span>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-y-1 text-[12px]">
                <span className="text-[#6B7280] dark:text-[#9CA3AF]">Thiết bị:</span>
                <span className="font-medium">{selectedSession.deviceName}</span>

                <span className="text-[#6B7280] dark:text-[#9CA3AF]">Hệ điều hành:</span>
                <span>{selectedSession.osName}</span>

                <span className="text-[#6B7280] dark:text-[#9CA3AF]">Trình duyệt:</span>
                <span>{selectedSession.browserName}</span>

                <span className="text-[#6B7280] dark:text-[#9CA3AF]">RAM:</span>
                <span className="font-mono tabular-nums">{selectedSession.ramApprox}</span>

                <span className="text-[#6B7280] dark:text-[#9CA3AF]">CPU:</span>
                <span className="font-mono tabular-nums">
                  {selectedSession.cpuCores || '?'} luồng
                </span>

                <span className="text-[#6B7280] dark:text-[#9CA3AF]">Màn hình:</span>
                <span className="font-mono tabular-nums">{selectedSession.screenResolution}</span>
              </div>
              {selectedSession.gpuRenderer && (
                <div className="pt-1">
                  <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">GPU:</div>
                  <div className="font-mono text-[11px] break-words">
                    {selectedSession.gpuRenderer}
                  </div>
                </div>
              )}
            </div>

            {/* Learning Progress Block */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#111827] dark:text-[#F3F4F6]">
                <HardDrive className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Tiến độ học tập</span>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11.5px] tabular-nums">
                    <span>Bài tập SQL</span>
                    <span>
                      {selectedSession.passedCount}/{totalExercises}
                    </span>
                  </div>
                  <div className="mt-1 h-[4px] w-full bg-[#E5E7EB] dark:bg-[#242933] rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-[#2563EB]"
                      style={{
                        width: `${
                          totalExercises > 0
                            ? Math.min(
                                100,
                                Math.round((selectedSession.passedCount / totalExercises) * 100)
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono text-[11.5px] tabular-nums">
                    <span>Bài lý thuyết</span>
                    <span>
                      {selectedSession.completedLessonsCount}/{totalLessons}
                    </span>
                  </div>
                  <div className="mt-1 h-[4px] w-full bg-[#E5E7EB] dark:bg-[#242933] rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-[#16A34A]"
                      style={{
                        width: `${
                          totalLessons > 0
                            ? Math.min(
                                100,
                                Math.round(
                                  (selectedSession.completedLessonsCount / totalLessons) * 100
                                )
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {selectedSession.passedExercises.length === 0 ? (
                <div className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                  Chưa hoàn thành bài tập SQL nào.
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedSession.passedExercises.map((exId) => (
                    <span
                      key={exId}
                      className="px-2 py-0.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[11px] tabular-nums"
                    >
                      {exId}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
