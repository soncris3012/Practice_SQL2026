'use client';

import React, { useState } from 'react';
import { Table2, Terminal, Copy, Check, AlertCircle } from 'lucide-react';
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
    <div className="h-full flex flex-col bg-white dark:bg-[#1E1E1E] overflow-hidden">
      {/* SSMS Output Tab Strip */}
      <div className="h-[28px] shrink-0 bg-[#F3F3F3] dark:bg-[#252526] border-b border-[#CCCCCC] dark:border-[#3C3C3C] px-2 flex items-center justify-between select-none">
        <div className="flex items-center h-full gap-1">
          <button
            onClick={() => onTabChange('results')}
            className={`h-full px-3 inline-flex items-center gap-1.5 text-[12px] border-t-2 transition-colors ${
              activeTab === 'results'
                ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] text-[#1E1E1E] dark:text-white font-semibold'
                : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-white'
            }`}
          >
            <Table2 className="w-[13px] h-[13px]" />
            <span>Results</span>
            {results.length > 0 && (
              <span className="font-sql text-[10px] px-1 bg-[#E5E5E5] dark:bg-[#3C3C3C] rounded-[2px]">
                {results.length}
              </span>
            )}
          </button>

          <button
            onClick={() => onTabChange('messages')}
            className={`h-full px-3 inline-flex items-center gap-1.5 text-[12px] border-t-2 transition-colors ${
              activeTab === 'messages'
                ? 'bg-white dark:bg-[#1E1E1E] border-[#0078D4] text-[#1E1E1E] dark:text-white font-semibold'
                : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-white'
            }`}
          >
            <Terminal className="w-[13px] h-[13px]" />
            <span>Messages</span>
            {hasError && (
              <AlertCircle className="w-[12px] h-[12px] text-[#D32F2F] dark:text-[#F48771]" />
            )}
          </button>
        </div>

        <div className="text-[11px] font-sql text-[#5A5A5A] dark:text-[#9D9D9D]">
          {activeTab === 'results' && results.length > 0
            ? `${results.reduce((acc, r) => acc + r.values.length, 0)} rows total`
            : ''}
        </div>
      </div>

      {/* Tab Content Area */}
      <div className="flex-1 overflow-auto min-h-0">
        {activeTab === 'results' ? (
          results.length === 0 ? (
            <div className="h-full flex items-center justify-center text-[12px] text-[#5A5A5A] dark:text-[#9D9D9D] font-sql">
              {hasError
                ? 'Truy vấn gặp lỗi. Kiểm tra chi tiết tại tab Messages.'
                : 'Chưa có bảng dữ liệu đầu ra. Nhấn Execute (F5) để thực thi.'}
            </div>
          ) : (
            <div className="divide-y divide-[#CCCCCC] dark:divide-[#3C3C3C]">
              {results.map((res, rIdx) => (
                <div key={rIdx} className="flex flex-col">
                  {/* Subtle grid header info bar if multiple result sets or export */}
                  <div className="px-2 py-1 bg-[#F9F9F9] dark:bg-[#252526] border-b border-[#D4D4D4] dark:border-[#3C3C3C] flex items-center justify-between text-[11px] font-sql text-[#5A5A5A] dark:text-[#9D9D9D]">
                    <span>
                      Result #{rIdx + 1} ({res.values.length}{' '}
                      {res.values.length === 1 ? 'row' : 'rows'})
                    </span>
                    <button
                      onClick={() => handleCopyCsv(res, rIdx)}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] hover:bg-[#E5E5E5] dark:hover:bg-[#3C3C3C] text-[#1E1E1E] dark:text-[#D4D4D4]"
                    >
                      {copiedGridIdx === rIdx ? (
                        <>
                          <Check className="w-[11px] h-[11px] text-[#2E7D32]" />
                          <span>Copied CSV</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-[11px] h-[11px]" />
                          <span>Copy CSV</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* SSMS Data Grid */}
                  <div className="overflow-x-auto max-h-[380px]">
                    <table className="w-full border-collapse text-left font-sql text-[12px] tabular-nums">
                      <thead className="sticky top-0 z-10 bg-[#F3F3F3] dark:bg-[#2D2D30] text-[#1E1E1E] dark:text-[#D4D4D4]">
                        <tr>
                          <th className="w-10 px-2 py-1 border-r border-b border-[#D4D4D4] dark:border-[#3C3C3C] text-center font-medium text-[#5A5A5A] dark:text-[#9D9D9D] bg-[#EAEAEA] dark:bg-[#252526]">
                            #
                          </th>
                          {res.columns.map((col, ci) => (
                            <th
                              key={ci}
                              className="px-2.5 py-1 border-r border-b border-[#D4D4D4] dark:border-[#3C3C3C] font-semibold whitespace-nowrap"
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
                              className="px-3 py-2 text-[#5A5A5A] dark:text-[#9D9D9D] italic border-b border-[#E5E5E5] dark:border-[#3C3C3C]"
                            >
                              (0 rows)
                            </td>
                          </tr>
                        ) : (
                          res.values.map((row, ri) => (
                            <tr
                              key={ri}
                              className="hover:bg-[#E8F2FC] dark:hover:bg-[#2A2D2E]"
                            >
                              <td className="px-2 py-1 border-r border-b border-[#D4D4D4] dark:border-[#3C3C3C] text-center text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] bg-[#F3F3F3] dark:bg-[#252526]">
                                {ri + 1}
                              </td>
                              {row.map((val, vi) => {
                                const isNull = val === null || val === undefined;
                                const isNumber = typeof val === 'number';
                                return (
                                  <td
                                    key={vi}
                                    className={`px-2.5 py-1 border-r border-b border-[#D4D4D4] dark:border-[#3C3C3C] whitespace-nowrap ${
                                      isNull
                                        ? 'bg-[#FFF9C4] dark:bg-[#2D2A1B] text-[#5F5A32] dark:text-[#B8B388] italic'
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
          /* Messages Tab */
          <div className="p-3 font-sql text-[12px] space-y-1.5 leading-relaxed">
            {messages.length === 0 ? (
              <div className="text-[#5A5A5A] dark:text-[#9D9D9D]">
                Chưa có thông báo thực thi.
              </div>
            ) : (
              messages.map((msg, idx) => (
                <pre
                  key={idx}
                  className={`whitespace-pre-wrap font-sql ${
                    msg.type === 'error'
                      ? 'text-[#D32F2F] dark:text-[#F48771]'
                      : msg.type === 'warning'
                      ? 'text-[#B26A00] dark:text-[#CCA700]'
                      : msg.type === 'success'
                      ? 'text-[#2E7D32] dark:text-[#6A9955]'
                      : 'text-[#1E1E1E] dark:text-[#D4D4D4]'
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
