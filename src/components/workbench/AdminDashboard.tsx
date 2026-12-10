'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { RefreshCw, Search, Trash2, MapPin } from 'lucide-react';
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

function formatRelativeTime(ms: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return `${diffSec} giây trước`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} giờ trước`;
  return new Date(ms).toLocaleDateString('vi-VN');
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
  const [onlyOnline, setOnlyOnline] = useState(false);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await listClientSessions();
      setSessions(data);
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

  const onlineCount = useMemo(
    () => sessions.filter((s) => Date.now() - s.lastActiveAtMs <= ONLINE_WINDOW_MS).length,
    [sessions]
  );

  const filteredSessions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sessions.filter((s) => {
      const isOnline = Date.now() - s.lastActiveAtMs <= ONLINE_WINDOW_MS;
      if (onlyOnline && !isOnline) return false;
      if (!q) return true;
      return (
        s.email.toLowerCase().includes(q) ||
        s.displayName.toLowerCase().includes(q) ||
        s.ipAddress.toLowerCase().includes(q) ||
        s.provinceCity.toLowerCase().includes(q) ||
        s.ward.toLowerCase().includes(q) ||
        s.deviceName.toLowerCase().includes(q) ||
        s.osName.toLowerCase().includes(q)
      );
    });
  }, [sessions, search, onlyOnline]);

  const handleDelete = async (sessionId: string) => {
    try {
      await deleteClientSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.sessionId !== sessionId));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể xóa phiên.');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      <div className="max-w-[1320px] mx-auto px-6 py-6 space-y-5">
        {/* Top Control Bar */}
        <div className="pb-4 border-b border-[#E5E7EB] dark:border-[#242933] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <h1 className="text-[18px] font-semibold">Quản trị phiên truy cập</h1>
            <div className="flex items-center gap-3 text-[13px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5 text-[#111827] dark:text-[#F3F4F6]">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#4ADE80]" />
                <span>Đang truy cập: {onlineCount}</span>
              </span>
              <span>·</span>
              <span>Tổng phiên: {sessions.length}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-[14px] h-[14px] text-[#6B7280] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm email, IP, thiết bị, tỉnh..."
                className="h-[32px] w-[240px] pl-8 pr-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[12.5px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <button
              onClick={() => setOnlyOnline((prev) => !prev)}
              className={`h-[32px] px-3 rounded-[6px] border text-[12.5px] font-medium transition-colors ${
                onlyOnline
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[#F8F9FA] dark:bg-[#14171D] border-[#E5E7EB] dark:border-[#242933]'
              }`}
            >
              Chỉ đang truy cập
            </button>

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
              onClick={loadSessions}
              disabled={loading}
              className="h-[32px] px-3 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D] text-[12.5px] font-medium inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-[13px] h-[13px] ${loading ? 'animate-spin' : ''}`} />
              <span>Làm mới</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-[8px] border border-[#DC2626] bg-[#F8F9FA] dark:bg-[#14171D] text-[13px] text-[#DC2626] dark:text-[#F87171]">
            {errorMsg}
          </div>
        )}

        {/* Sessions Table */}
        <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12.5px] leading-[1.5]">
            <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] text-[#111827] dark:text-[#F3F4F6]">
              <tr>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Trạng thái</th>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Tài khoản</th>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Tiến độ học</th>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Địa chỉ IP</th>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Vị trí (Xã/Phường · TP/Tỉnh)</th>
                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Thiết bị · HĐH · RAM · CPU</th>
                <th className="px-3 py-2.5 font-semibold w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
              {filteredSessions.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-[#6B7280] dark:text-[#9CA3AF]"
                  >
                    {loading ? 'Đang tải dữ liệu...' : 'Không có phiên truy cập phù hợp.'}
                  </td>
                </tr>
              ) : (
                filteredSessions.map((s) => {
                  const isOnline = Date.now() - s.lastActiveAtMs <= ONLINE_WINDOW_MS;
                  const isExpanded = expandedSessionId === s.sessionId;
                  return (
                    <React.Fragment key={s.sessionId}>
                      <tr className="hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]">
                        <td className="px-3 py-2.5 align-top whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5 font-medium">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isOnline
                                  ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                                  : 'bg-[#9CA3AF] dark:bg-[#4B5563]'
                              }`}
                            />
                            <span>{isOnline ? 'Đang truy cập' : 'Ngoại tuyến'}</span>
                          </div>
                          <div className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                            {formatRelativeTime(s.lastActiveAtMs)}
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top">
                          <div className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                            {s.displayName || (s.email ? s.email.split('@')[0] : 'Khách chưa đăng nhập')}
                          </div>
                          <div className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                            {s.email || s.sessionId.slice(0, 18)}
                          </div>
                        </td>

                        <td className="px-3 py-2.5 align-top whitespace-nowrap font-mono tabular-nums">
                          <button
                            onClick={() =>
                              setExpandedSessionId(isExpanded ? null : s.sessionId)
                            }
                            className="text-left hover:text-[#2563EB]"
                          >
                            <div className="font-medium">
                              {s.passedCount}/{totalExercises} bài SQL
                            </div>
                            <div className="text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                              {s.completedLessonsCount}/{totalLessons} bài học
                            </div>
                          </button>
                        </td>

                        <td className="px-3 py-2.5 align-top whitespace-nowrap font-mono tabular-nums text-[#111827] dark:text-[#E5E7EB]">
                          {s.ipAddress}
                        </td>

                        <td className="px-3 py-2.5 align-top">
                          <div className="text-[#111827] dark:text-[#F3F4F6]">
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
                            {s.browserName} · RAM: {s.ramApprox} · CPU: {s.cpuCores || '?'} nhân · {s.screenResolution}
                          </div>
                          {s.gpuRenderer && (
                            <div className="font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF] truncate max-w-[340px]">
                              GPU: {s.gpuRenderer}
                            </div>
                          )}
                        </td>

                        <td className="px-3 py-2.5 align-top text-right">
                          <button
                            onClick={() => handleDelete(s.sessionId)}
                            title="Xóa bản ghi phiên"
                            className="p-1.5 rounded-[6px] text-[#6B7280] hover:text-[#DC2626] hover:bg-[#F1F3F5] dark:hover:bg-[#1B1F27]"
                          >
                            <Trash2 className="w-[13px] h-[13px]" />
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-[#F8F9FA] dark:bg-[#14171D]">
                          <td colSpan={7} className="px-4 py-2.5 font-mono text-[12px]">
                            <span className="text-[#6B7280] dark:text-[#9CA3AF] mr-2">
                              Bài SQL đã đạt ({s.passedExercises.length}):
                            </span>
                            {s.passedExercises.length > 0
                              ? s.passedExercises.join(', ')
                              : 'Chưa hoàn thành bài nào'}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
