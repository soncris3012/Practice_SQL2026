'use client';

import React, { useState } from 'react';
import { Table2, Terminal, Copy, Check } from 'lucide-react';
import { ConsoleMessage, QueryResult } from '@/types';

interface OutputPanelProps {
  results: QueryResult[];
  messages: ConsoleMessage[];
  activeTab: 'results' | 'messages';
  onTabChange: (tab: 'results' | 'messages') => void;
  hasError: boolean;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  results,
  messages,
  activeTab,
  onTabChange,
  hasError,
}) => {
  const [copiedGridIdx, setCopiedGridIdx] = useState<number | null>(null);

  const handleCopyCsv = (res: QueryResult, idx: number) => {
    const csv = [
      res.columns.join(','),
      ...res.values.map((row) =>
        row
          .map((v) =>
            v === null || v === undefined ? 'NULL' : `"${String(v).replace(/"/g, '""')}"`
          )
          .join(',')
      ),
    ].join('\n');
    navigator.clipboard.writeText(csv);
    setCopiedGridIdx(idx);
    setTimeout(() => setCopiedGridIdx(null), 1500);
  };

  return (
    <div className="h-full flex flex-col bg-[#FFFFFF] dark:bg-[#0B0D10] overflow-hidden">
      {/* Output Tab Strip */}
      <div className="h-[32px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] px-2 flex items-center justify-between select-none">
        <div className="flex items-center h-full gap-1">
          <button
            onClick={() => onTabChange('results')}
            className={`h-full px-3 inline-flex items-center gap-1.5 text-[12.5px] border-b-2 transition-colors ${
              activeTab === 'results'
                ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
                : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
            }`}
          >
            <Table2 className="w-[13px] h-[13px]" />
            <span>Kết quả</span>
            {results.length > 0 && (
              <span className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                ({results.length})
              </span>
            )}
          </button>

          <button
            onClick={() => onTabChange('messages')}
            className={`h-full px-3 inline-flex items-center gap-1.5 text-[12.5px] border-b-2 transition-colors ${
              activeTab === 'messages'
                ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
                : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
            }`}
          >
            <Terminal className="w-[13px] h-[13px]" />
            <span>Thông báo</span>
            {hasError && <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />}
          </button>
        </div>

        <div className="text-[11.5px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF] pr-1">
          {activeTab === 'results' && results.length > 0
            ? `${results.reduce((acc, r) => acc + r.values.length, 0)} dòng`
            : ''}
        </div>
      </div>

      {/* Tab Content Area */}
      <div className="flex-1 overflow-auto min-h-0">
        {activeTab === 'results' ? (
          results.length === 0 ? (
            <div className="h-full flex items-center justify-center text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
              {hasError
                ? 'Truy vấn có lỗi. Xem chi tiết tại mục Thông báo.'
                : 'Nhấn Chạy (F5) để xem bảng kết quả.'}
            </div>
          ) : (
            <div className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
              {results.map((res, rIdx) => (
                <div key={rIdx} className="flex flex-col">
                  <div className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between text-[11.5px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                    <span>
                      Bảng #{rIdx + 1} · {res.values.length} dòng
                    </span>
                    <button
                      onClick={() => handleCopyCsv(res, rIdx)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] hover:bg-[#E5E7EB] dark:hover:bg-[#1F242D] text-[#111827] dark:text-[#F3F4F6]"
                    >
                      {copiedGridIdx === rIdx ? (
                        <>
                          <Check className="w-[11px] h-[11px] text-[#16A34A]" />
                          <span>Đã chép CSV</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-[11px] h-[11px]" />
                          <span>Chép CSV</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="overflow-x-auto max-h-[380px]">
                    <table className="w-full border-collapse text-left font-mono text-[12.5px] tabular-nums">
                      <thead className="sticky top-0 z-10 bg-[#F8F9FA] dark:bg-[#14171D] text-[#111827] dark:text-[#F3F4F6]">
                        <tr>
                          <th className="w-10 px-2 py-1.5 border-r border-b border-[#E5E7EB] dark:border-[#242933] text-center font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                            #
                          </th>
                          {res.columns.map((col, ci) => (
                            <th
                              key={ci}
                              className="px-3 py-1.5 border-r last:border-r-0 border-b border-[#E5E7EB] dark:border-[#242933] font-semibold whitespace-nowrap"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {res.values.length === 0 ? (
                          <tr>
                            <td
                              colSpan={res.columns.length + 1}
                              className="px-3 py-2.5 text-[#6B7280] dark:text-[#9CA3AF] italic border-b border-[#E5E7EB] dark:border-[#242933]"
                            >
                              0 dòng
                            </td>
                          </tr>
                        ) : (
                          res.values.map((row, ri) => (
                            <tr
                              key={ri}
                              className="hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]"
                            >
                              <td className="px-2 py-1 border-r border-b border-[#E5E7EB] dark:border-[#242933] text-center text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF] bg-[#F8F9FA] dark:bg-[#14171D]">
                                {ri + 1}
                              </td>
                              {row.map((val, vi) => {
                                const isNull = val === null || val === undefined;
                                const isNumber = typeof val === 'number';
                                return (
                                  <td
                                    key={vi}
                                    className={`px-3 py-1 border-r last:border-r-0 border-b border-[#E5E7EB] dark:border-[#242933] whitespace-nowrap ${
                                      isNull
                                        ? 'text-[#6B7280] dark:text-[#9CA3AF] italic'
                                        : isNumber
                                        ? 'text-right'
                                        : ''
                                    }`}
                                  >
                                    {isNull ? 'NULL' : String(val)}
                                  </td>
                                );
                              })}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="p-3.5 font-mono text-[12.5px] space-y-1.5 leading-[1.6]">
            {messages.length === 0 ? (
              <div className="text-[#6B7280] dark:text-[#9CA3AF]">
                Chưa có thông báo thực thi.
              </div>
            ) : (
              messages.map((msg, idx) => (
                <pre
                  key={idx}
                  className={`whitespace-pre-wrap font-mono ${
                    msg.type === 'error'
                      ? 'text-[#DC2626] dark:text-[#F87171]'
                      : msg.type === 'success'
                      ? 'text-[#16A34A] dark:text-[#4ADE80]'
                      : 'text-[#111827] dark:text-[#E5E7EB]'
                  }`}
                >
                  {msg.text}
                </pre>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
