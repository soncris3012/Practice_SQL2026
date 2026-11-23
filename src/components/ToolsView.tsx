'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Key,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Layers,
  HelpCircle,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import {
  parseFDs,
  computeClosure,
  findAllKeys,
  analyzeNormalForms,
} from '@/lib/normalizationEngine';

export const ToolsView: React.FC = () => {
  const [attributesInput, setAttributesInput] = useState('A, B, C, D, E, G');
  const [fdsInput, setFdsInput] = useState('AB -> C\nC -> A\nBC -> D\nACD -> B\nD -> EG\nBE -> C\nCG -> BD');
  const [targetClosureInput, setTargetClosureInput] = useState('A, B');

  // Outputs
  const [closureResult, setClosureResult] = useState<{ closure: string[]; steps: string[] } | null>(null);
  const [keysResult, setKeysResult] = useState<{
    keys: string[][];
    primeAttributes: string[];
    nonPrimeAttributes: string[];
    steps: string[];
  } | null>(null);
  const [normalFormResult, setNormalFormResult] = useState<any | null>(null);

  // Preset scenarios
  const handleLoadPreset = (type: 'ch4' | 'ch5' | 'ch6' | 'qlsv') => {
    if (type === 'ch4') {
      setAttributesInput('A, B, C, D, E');
      setFdsInput('A -> B\nBC -> D\nE -> C');
      setTargetClosureInput('A, E');
    } else if (type === 'ch5') {
      setAttributesInput('A, B, C, D, E, G');
      setFdsInput('AB -> C\nC -> A\nBC -> D\nACD -> B\nD -> EG\nBE -> C\nCG -> BD');
      setTargetClosureInput('A, B');
    } else if (type === 'ch6') {
      setAttributesInput('A, B, C, D, E');
      setFdsInput('A -> B\nC -> D\nD -> E');
      setTargetClosureInput('A, C');
    } else if (type === 'qlsv') {
      setAttributesInput('MaSV, MaMH, TenSV, TenMH, Diem');
      setFdsInput('MaSV -> TenSV\nMaMH -> TenMH\nMaSV, MaMH -> Diem');
      setTargetClosureInput('MaSV, MaMH');
    }
  };

  const parseAttrs = (str: string) =>
    str
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

  // Calculate Closure
  const handleComputeClosure = () => {
    const fds = parseFDs(fdsInput);
    const X = parseAttrs(targetClosureInput);
    const res = computeClosure(X, fds, true);
    setClosureResult(res);
  };

  // Find all keys
  const handleFindAllKeys = () => {
    const attrs = parseAttrs(attributesInput);
    const fds = parseFDs(fdsInput);
    const res = findAllKeys(attrs, fds);
    setKeysResult(res);
  };

  // Analyze normal forms
  const handleAnalyzeNF = () => {
    const attrs = parseAttrs(attributesInput);
    const fds = parseFDs(fdsInput);
    const res = analyzeNormalForms(attrs, fds);
    setNormalFormResult(res);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-slate-900 text-white shadow-lg space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-purple-200">
          <Calculator className="w-3.5 h-3.5 text-amber-300" />
          Bộ Công Cụ Toán Học CSDL
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Máy Tính Bao Đóng, Thuật Toán Tìm Khóa & Kiểm Tra Dạng Chuẩn
        </h1>
        <p className="text-sm text-purple-100 max-w-2xl leading-relaxed">
          Tự động hóa toàn bộ các bài toán lý thuyết chuẩn hóa trong giáo trình: Tính bao đóng $X^+$, tìm tất cả các khóa qua phân hoạch L/R/D/O và nhận diện vi phạm 1NF, 2NF, 3NF, BCNF kèm chứng minh từng bước.
        </p>
      </div>

      {/* Preset Scenarios Buttons */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500 dark:text-slate-400">Ví dụ mẫu bài giảng:</span>
        <button
          onClick={() => handleLoadPreset('ch4')}
          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
        >
          Slide 37 Chương 4 (Tìm Bao Đóng)
        </button>
        <button
          onClick={() => handleLoadPreset('ch5')}
          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
        >
          Slide 25 Chương 5 (Tìm Tất Cả Khóa)
        </button>
        <button
          onClick={() => handleLoadPreset('ch6')}
          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
        >
          Slide 55 Chương 6 (Chuẩn Hóa 3NF)
        </button>
        <button
          onClick={() => handleLoadPreset('qlsv')}
          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
        >
          Mô hình Điểm Sinh Viên
        </button>
      </div>

      {/* Inputs Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Input Attributes & FDs */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              1. Tập thuộc tính quan hệ R:
            </label>
            <input
              type="text"
              value={attributesInput}
              onChange={(e) => setAttributesInput(e.target.value)}
              placeholder="Ví dụ: A, B, C, D, E hoặc MaSV, HoTen, MaLop"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              2. Tập phụ thuộc hàm F (mỗi dòng một PTH):
            </label>
            <textarea
              rows={6}
              value={fdsInput}
              onChange={(e) => setFdsInput(e.target.value)}
              placeholder="Ví dụ:&#10;AB -> C&#10;C -> A&#10;BC -> D"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              3. Tập thuộc tính X cần tính bao đóng X+:
            </label>
            <input
              type="text"
              value={targetClosureInput}
              onChange={(e) => setTargetClosureInput(e.target.value)}
              placeholder="Ví dụ: A, B hoặc MaSV"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
            <button
              onClick={handleComputeClosure}
              className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              1. Tính Bao Đóng X+
            </button>
            <button
              onClick={handleFindAllKeys}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              2. Tìm Tất Cả Khóa
            </button>
            <button
              onClick={handleAnalyzeNF}
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              3. Kiểm Tra Dạng Chuẩn
            </button>
          </div>
        </div>

        {/* Right: Real-time Mathematical Output */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Kết quả giải toán chi tiết
            </h3>

            {/* Output 1: Closure Steps */}
            {closureResult && (
              <div className="p-4 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 space-y-2">
                <div className="text-xs font-bold text-purple-900 dark:text-purple-300">
                  Bao đóng ({targetClosureInput})+ = &#123; {closureResult.closure.join(', ')} &#125;
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 font-mono">
                  {closureResult.steps.map((st, i) => (
                    <div key={i} className="pl-2 border-l border-purple-400">
                      {st}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output 2: Keys Finding */}
            {keysResult && (
              <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 space-y-2.5">
                <div className="text-xs font-bold text-indigo-900 dark:text-indigo-300 flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-500" />
                  Danh sách khóa ({keysResult.keys.length}):{' '}
                  {keysResult.keys.map((k) => `(${k.join('')})`).join(', ')}
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 whitespace-pre-line">
                  {keysResult.steps.map((st, i) => (
                    <div key={i} className="text-[11px] leading-relaxed">
                      {st}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output 3: Normal Form Analysis */}
            {normalFormResult && (
              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Dạng chuẩn cao nhất đạt được:
                  </span>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-blue-600 text-white shadow-sm">
                    {normalFormResult.highestNormalForm}
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className={normalFormResult.is1NF ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                      {normalFormResult.is1NF ? '✓' : '✗'} 1NF:
                    </span>
                    <span>{normalFormResult.is1NF ? 'Đạt (Thuộc tính nguyên tố)' : 'Vi phạm'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={normalFormResult.is2NF ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                      {normalFormResult.is2NF ? '✓' : '✗'} 2NF:
                    </span>
                    <span>
                      {normalFormResult.is2NF
                        ? 'Đạt (Không có phụ thuộc bộ phận)'
                        : `Vi phạm (${normalFormResult.violations2NF.length} lỗi)`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={normalFormResult.is3NF ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                      {normalFormResult.is3NF ? '✓' : '✗'} 3NF:
                    </span>
                    <span>
                      {normalFormResult.is3NF
                        ? 'Đạt (Không có phụ thuộc bắc cầu)'
                        : `Vi phạm (${normalFormResult.violations3NF.length} lỗi)`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={normalFormResult.isBCNF ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                      {normalFormResult.isBCNF ? '✓' : '✗'} BCNF:
                    </span>
                    <span>
                      {normalFormResult.isBCNF
                        ? 'Đạt (Mọi vế trái là siêu khóa)'
                        : `Vi phạm (${normalFormResult.violationsBCNF.length} lỗi)`}
                    </span>
                  </div>
                </div>

                {/* Show detailed violations if any */}
                {(normalFormResult.violations2NF.length > 0 || normalFormResult.violations3NF.length > 0) && (
                  <div className="pt-2 border-t border-blue-200/50 space-y-1 text-[11px] text-rose-700 dark:text-rose-300">
                    <div className="font-bold">Chi tiết vi phạm:</div>
                    {normalFormResult.violations2NF.map((v: string, vi: number) => (
                      <div key={vi}>• {v}</div>
                    ))}
                    {normalFormResult.violations3NF.map((v: string, vi: number) => (
                      <div key={vi}>• {v}</div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!closureResult && !keysResult && !normalFormResult && (
              <div className="text-center py-12 text-slate-400 text-xs space-y-2">
                <Calculator className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
                <p>Nhập dữ liệu bên trái và nhấn một trong ba nút phân tích để xem lời giải toán học tại đây.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
