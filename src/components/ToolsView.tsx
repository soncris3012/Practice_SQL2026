'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Key,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Layers,
  HelpCircle,
  AlertCircle,
  RotateCcw,
  Binary,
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
    <div className="max-w-6xl mx-auto space-y-4 pb-16">
      {/* Workbench Header */}
      <div className="bg-white dark:bg-slate-900 px-5 py-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-purple-600/10 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-semibold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <span>Công Cụ Chuẩn Hóa Quan Hệ</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
                FD Engine
              </span>
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              Tính bao đóng thuộc tính (X+), tìm tập khóa tối thiểu và phân tích 1NF / 2NF / 3NF / BCNF
            </p>
          </div>
        </div>

        {/* Presets */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-mono text-slate-400 mr-1">Mẫu thử:</span>
          <button
            onClick={() => handleLoadPreset('ch4')}
            className="px-2 py-1 rounded-md text-xs font-mono bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            Bài tập 1
          </button>
          <button
            onClick={() => handleLoadPreset('ch5')}
            className="px-2 py-1 rounded-md text-xs font-mono bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            Bài tập 2
          </button>
          <button
            onClick={() => handleLoadPreset('qlsv')}
            className="px-2 py-1 rounded-md text-xs font-mono bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            QL Sinh viên
          </button>
        </div>
      </div>

      {/* Inputs Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left (6 cols): Input Attributes & FDs */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3.5">
            <div className="space-y-1">
              <label className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>Tập thuộc tính R:</span>
                <span className="text-[10px] lowercase text-slate-400">cách nhau dấu phẩy</span>
              </label>
              <input
                type="text"
                value={attributesInput}
                onChange={(e) => setAttributesInput(e.target.value)}
                placeholder="A, B, C, D, E"
                className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                <span>Tập phụ thuộc hàm F:</span>
                <span className="text-[10px] lowercase text-slate-400">mỗi dòng một PTH (VD: AB -&gt; C)</span>
              </label>
              <textarea
                rows={6}
                value={fdsInput}
                onChange={(e) => setFdsInput(e.target.value)}
                placeholder="AB -> C"
                className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider">
                Tập thuộc tính cần tính bao đóng (X):
              </label>
              <input
                type="text"
                value={targetClosureInput}
                onChange={(e) => setTargetClosureInput(e.target.value)}
                placeholder="A, B"
                className="w-full px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleComputeClosure}
                className="px-3 py-2 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white text-xs font-medium transition-colors shadow-xs"
              >
                Tính (X+)
              </button>
              <button
                onClick={handleFindAllKeys}
                className="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors shadow-xs"
              >
                Tìm tất cả khóa
              </button>
              <button
                onClick={handleAnalyzeNF}
                className="px-3 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium transition-colors shadow-xs"
              >
                Kiểm tra chuẩn
              </button>
            </div>
          </div>
        </div>

        {/* Right (6 cols): Mathematical Output */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 min-h-[400px]">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="font-semibold text-xs text-slate-900 dark:text-white flex items-center gap-1.5 font-mono">
                <Binary className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                OUTPUT / KẾT QUẢ THUẬT TOÁN
              </span>
            </div>

            {/* Output 1: Closure Steps */}
            {closureResult && (
              <div className="p-3 rounded-md bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/60 space-y-2 font-mono">
                <div className="text-xs font-bold text-purple-900 dark:text-purple-300">
                  Bao đóng ({targetClosureInput})+ = &#123; {closureResult.closure.join(', ')} &#125;
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                  {closureResult.steps.map((st, i) => (
                    <div key={i} className="pl-2 border-l border-purple-400/80">
                      {st}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output 2: Keys Finding */}
            {keysResult && (
              <div className="p-3 rounded-md bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/60 space-y-2 font-mono">
                <div className="text-xs font-bold text-blue-900 dark:text-blue-300 flex items-center gap-2">
                  <Key className="w-3.5 h-3.5 text-amber-500" />
                  <span>Khóa tối thiểu ({keysResult.keys.length}): {keysResult.keys.map((k) => `(${k.join('')})`).join(', ')}</span>
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                  {keysResult.steps.map((st, i) => (
                    <div key={i} className="leading-relaxed">
                      {st}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output 3: Normal Form Analysis */}
            {normalFormResult && (
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Dạng chuẩn cao nhất:
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-600 text-white">
                    {normalFormResult.highestNormalForm}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-1">
                    <span className="flex items-center gap-1.5">
                      {normalFormResult.is1NF ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      )}
                      <span>1NF (Nguyên tố hóa):</span>
                    </span>
                    <span className={normalFormResult.is1NF ? 'text-emerald-600' : 'text-rose-600'}>
                      {normalFormResult.is1NF ? 'Thỏa mãn' : 'Vi phạm'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-1">
                    <span className="flex items-center gap-1.5">
                      {normalFormResult.is2NF ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      )}
                      <span>2NF (Không phụ thuộc bộ phận):</span>
                    </span>
                    <span className={normalFormResult.is2NF ? 'text-emerald-600' : 'text-rose-600'}>
                      {normalFormResult.is2NF ? 'Thỏa mãn' : `Vi phạm (${normalFormResult.violations2NF.length})`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-1">
                    <span className="flex items-center gap-1.5">
                      {normalFormResult.is3NF ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      )}
                      <span>3NF (Không phụ thuộc bắc cầu):</span>
                    </span>
                    <span className={normalFormResult.is3NF ? 'text-emerald-600' : 'text-rose-600'}>
                      {normalFormResult.is3NF ? 'Thỏa mãn' : `Vi phạm (${normalFormResult.violations3NF.length})`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      {normalFormResult.isBCNF ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      )}
                      <span>BCNF (Mọi VT là siêu khóa):</span>
                    </span>
                    <span className={normalFormResult.isBCNF ? 'text-emerald-600' : 'text-rose-600'}>
                      {normalFormResult.isBCNF ? 'Thỏa mãn' : `Vi phạm (${normalFormResult.violationsBCNF.length})`}
                    </span>
                  </div>
                </div>

                {(normalFormResult.violations2NF.length > 0 || normalFormResult.violations3NF.length > 0) && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1 text-[11px] text-rose-600 dark:text-rose-400">
                    <div className="font-bold">Chi tiết vi phạm:</div>
                    {normalFormResult.violations2NF.map((v: string, vi: number) => (
                      <div key={vi}>• 2NF: {v}</div>
                    ))}
                    {normalFormResult.violations3NF.map((v: string, vi: number) => (
                      <div key={vi}>• 3NF: {v}</div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!closureResult && !keysResult && !normalFormResult && (
              <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-xs space-y-2">
                <Calculator className="w-8 h-8 text-slate-300 dark:text-slate-700" />
                <span className="font-mono text-[11px]">Chọn thao tác để chạy thuật toán phân tích.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
