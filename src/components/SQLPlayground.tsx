'use client';

import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { sql } from '@codemirror/lang-sql';
import {
  Terminal,
  Play,
  RotateCcw,
  Trash2,
  Database,
  Table,
  Columns,
  Key,
  Clock,
  Rows,
  AlertCircle,
  CheckCircle2,
  Save,
  Copy,
  Check,
  Eye,
  PlusCircle,
  FileCode,
} from 'lucide-react';
import { sampleDatabases } from '@/data/sampleDatabases';
import {
  executeQuery,
  resetDatabase,
  initDatabase,
  ExecutionResult,
  QueryResult,
} from '@/lib/sqliteEngine';
import { saveQueryToCloud, fetchUserSavedQueries, SavedQueryRecord } from '@/lib/supabase';

interface SQLPlaygroundProps {
  initialDb?: 'qlsv' | 'qlda' | 'qlbh' | 'qltv';
  initialQuery?: string;
  darkMode?: boolean;
}

export const SQLPlayground: React.FC<SQLPlaygroundProps> = ({
  initialDb = 'qlsv',
  initialQuery = 'SELECT * FROM SinhVien LIMIT 10;',
  darkMode = false,
}) => {
  const [selectedDb, setSelectedDb] = useState<'qlsv' | 'qlda' | 'qlbh' | 'qltv'>(initialDb);
  const [sqlCode, setSqlCode] = useState<string>(initialQuery);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'results' | 'saved'>('results');
  const [selectedTable, setSelectedTable] = useState<string>('SinhVien');
  const [tableDataPreview, setTableDataPreview] = useState<QueryResult | null>(null);
  const [savedQueries, setSavedQueries] = useState<SavedQueryRecord[]>([]);
  const [saveTitle, setSaveTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [copiedStatus, setCopiedStatus] = useState(false);

  // Initialize DB on mount or when DB changes
  useEffect(() => {
    let isMounted = true;
    initDatabase(selectedDb).then(() => {
      if (isMounted) {
        const defaultTable = sampleDatabases[selectedDb].tables[0]?.name || '';
        setSelectedTable(defaultTable);
        if (defaultTable) {
          executeQuery(`SELECT * FROM ${defaultTable} LIMIT 20;`, selectedDb).then((res) => {
            if (res.results[0]) setTableDataPreview(res.results[0]);
          });
        }
      }
    });
    return () => {
      isMounted = false;
    };
  }, [selectedDb]);

  // Load user saved queries from Supabase
  useEffect(() => {
    fetchUserSavedQueries().then((data) => {
      setSavedQueries(data);
    });
  }, []);

  // Update preview when table selection changes
  const handleSelectTable = async (tableName: string) => {
    setSelectedTable(tableName);
    const res = await executeQuery(`SELECT * FROM ${tableName} LIMIT 20;`, selectedDb);
    if (res.results[0]) {
      setTableDataPreview(res.results[0]);
    }
  };

  // Run SQL Query
  const handleRunQuery = async () => {
    if (!sqlCode.trim()) return;
    setIsRunning(true);
    const res = await executeQuery(sqlCode, selectedDb);
    setExecutionResult(res);
    setIsRunning(false);
    setActiveTab('results');
  };

  // Reset Sample Database
  const handleResetDb = async () => {
    if (confirm(`Bạn có chắc muốn khôi phục lại dữ liệu gốc của ${sampleDatabases[selectedDb].name}? Mọi thay đổi dữ liệu sẽ được hoàn nguyên.`)) {
      await resetDatabase(selectedDb);
      const res = await executeQuery(`SELECT * FROM ${selectedTable} LIMIT 20;`, selectedDb);
      if (res.results[0]) setTableDataPreview(res.results[0]);
      setExecutionResult({
        success: true,
        results: [],
        executionTimeMs: 0,
      });
      alert('Đã khôi phục thành công cơ sở dữ liệu về trạng thái ban đầu!');
    }
  };

  // Insert column/table name into editor
  const handleInsertToken = (token: string) => {
    setSqlCode((prev) => prev + (prev.endsWith(' ') || prev === '' ? '' : ' ') + token);
  };

  // Save Query to Supabase
  const handleSaveToCloud = async () => {
    if (!saveTitle.trim()) {
      alert('Vui lòng nhập tiêu đề cho câu truy vấn');
      return;
    }
    setIsSaving(true);
    const success = await saveQueryToCloud(saveTitle, selectedDb, sqlCode);
    setIsSaving(false);
    if (success) {
      alert('Đã lưu thành công câu truy vấn lên Supabase!');
      setSaveTitle('');
      fetchUserSavedQueries().then((data) => setSavedQueries(data));
    } else {
      alert('Lưu không thành công, vui lòng thử lại.');
    }
  };

  // Copy results as CSV
  const handleCopyResults = () => {
    if (!executionResult?.results[0]) return;
    const res = executionResult.results[0];
    const csv = [
      res.columns.join(','),
      ...res.values.map((row) => row.map((v) => `"${v ?? ''}"`).join(',')),
    ].join('\n');
    navigator.clipboard.writeText(csv);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  // Current database schema config
  const currentDbConfig = sampleDatabases[selectedDb];
  const currentTableObj = currentDbConfig.tables.find((t) => t.name === selectedTable);

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-12">
      {/* Workbench Header Bar */}
      <div className="bg-white dark:bg-slate-900 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Terminal className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-slate-900 dark:text-white">
              SQL Playground
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              SQLite WASM
            </span>
          </div>
        </div>

        {/* Database Switcher & Reset */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-md px-2.5 py-1">
            <Database className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">db:</span>
            <select
              value={selectedDb}
              onChange={(e) => setSelectedDb(e.target.value as any)}
              className="text-xs font-semibold bg-transparent text-slate-900 dark:text-white focus:outline-none cursor-pointer pr-1"
            >
              <option value="qlsv" className="bg-white dark:bg-slate-900">QLSV (Sinh viên)</option>
              <option value="qlda" className="bg-white dark:bg-slate-900">QLDA (Đề án)</option>
              <option value="qlbh" className="bg-white dark:bg-slate-900">QLBH (Bán hàng)</option>
              <option value="qltv" className="bg-white dark:bg-slate-900">QLTV (Thư viện)</option>
            </select>
          </div>

          <button
            onClick={handleResetDb}
            title="Khôi phục dữ liệu ban đầu của CSDL này"
            className="text-xs font-medium text-slate-600 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700/80 hover:border-rose-300 dark:hover:border-rose-900/60 bg-white dark:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Đặt lại DB</span>
          </button>
        </div>
      </div>

      {/* Main Playground Workspace: Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side (4 Cols): Schema Inspector & Table Explorer */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col h-[640px]">
            {/* Schema Header */}
            <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-semibold text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Table className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Bảng dữ liệu</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  {currentDbConfig.tables.length}
                </span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {selectedDb}
              </span>
            </div>

            {/* Tables Segmented Bar */}
            <div className="p-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex flex-wrap gap-1">
              {currentDbConfig.tables.map((t) => (
                <button
                  key={t.name}
                  onClick={() => handleSelectTable(t.name)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors flex items-center gap-1.5 ${
                    selectedTable === t.name
                      ? 'bg-blue-600 text-white font-medium shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 hover:border-slate-300'
                  }`}
                >
                  <span>{t.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Table Details */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
              {currentTableObj && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {currentTableObj.name}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        ({currentTableObj.columns.length} cột)
                      </span>
                    </div>
                    <button
                      onClick={() => handleInsertToken(currentTableObj.name)}
                      className="text-[11px] font-mono px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900/60 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition-colors flex items-center gap-1"
                    >
                      <PlusCircle className="w-3 h-3" />
                      Chèn
                    </button>
                  </div>

                  {/* Columns list */}
                  <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/80">
                    {currentTableObj.columns.map((col) => (
                      <div
                        key={col.name}
                        className="px-2.5 py-1.5 bg-white dark:bg-slate-900 flex items-center justify-between text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group"
                      >
                        <div className="flex items-center gap-1.5 truncate pr-2">
                          {col.pk ? (
                            <span title="Primary Key">
                              <Key className="w-3 h-3 text-amber-500 shrink-0" />
                            </span>
                          ) : col.fk ? (
                            <span title={`Khóa ngoại -> ${col.fk.table}(${col.fk.column})`}>
                              <Columns className="w-3 h-3 text-blue-500 shrink-0" />
                            </span>
                          ) : (
                            <span className="w-3 h-3 text-center text-slate-300 dark:text-slate-600 text-[10px]">•</span>
                          )}
                          <span
                            onClick={() => handleInsertToken(col.name)}
                            className="font-mono text-[12px] text-slate-800 dark:text-slate-200 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 truncate"
                            title="Nhấp để chèn cột vào SQL"
                          >
                            {col.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[10px] text-slate-400">
                            {col.type}
                          </span>
                          {col.pk && (
                            <span className="text-[9px] font-mono font-bold px-1 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300/40 dark:border-amber-800/40">
                              PK
                            </span>
                          )}
                          {col.fk && (
                            <span className="text-[9px] font-mono font-bold px-1 rounded bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-300/40 dark:border-blue-800/40">
                              FK
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Table Sample Data Preview */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>Xem trước ({tableDataPreview?.values.length || 0} dòng)</span>
                      </span>
                    </div>
                    {tableDataPreview && (
                      <div className="overflow-x-auto max-h-48 rounded-md border border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                        <table className="w-full text-left">
                          <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 sticky top-0 text-[10px] uppercase tracking-wider">
                            <tr>
                              {tableDataPreview.columns.map((c, i) => (
                                <th key={i} className="px-2 py-1.5 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tableDataPreview.values.map((row, ri) => (
                              <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                {row.map((val, vi) => (
                                  <td key={vi} className="px-2 py-1 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                    {val === null ? <span className="text-slate-400 italic">null</span> : String(val)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side (8 Cols): CodeMirror Editor & Output Panel */}
        <div className="lg:col-span-8 space-y-4">
          {/* SQL Editor Card */}
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            {/* Editor Toolbar */}
            <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                  <FileCode className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  query.sql
                </span>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <button
                  onClick={handleRunQuery}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Play className={`w-3.5 h-3.5 fill-white ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'Đang chạy...' : 'Chạy SQL'}</span>
                  <kbd className="hidden sm:inline text-[9px] font-mono opacity-80 bg-blue-700/80 px-1 py-0.5 rounded ml-1">⌘↵</kbd>
                </button>

                <button
                  onClick={() => setSqlCode('')}
                  title="Xóa trắng mã SQL"
                  className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Sample Quick Query Templates */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">Mẫu:</span>
                <button
                  onClick={() => setSqlCode(`SELECT * FROM ${selectedTable} LIMIT 10;`)}
                  className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-mono transition-colors"
                >
                  SELECT *
                </button>
                <button
                  onClick={() => setSqlCode(`SELECT COUNT(*) AS TongSoDong FROM ${selectedTable};`)}
                  className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-mono transition-colors"
                >
                  COUNT(*)
                </button>
              </div>
            </div>

            {/* CodeMirror SQL Editor */}
            <div className="relative border-b border-slate-200 dark:border-slate-800">
              <CodeMirror
                value={sqlCode}
                height="230px"
                extensions={[sql()]}
                theme={darkMode ? 'dark' : 'light'}
                onChange={(val) => setSqlCode(val)}
                className="text-xs font-mono"
              />
            </div>

            {/* Save Query Bar */}
            <div className="px-3 py-2 bg-slate-50/80 dark:bg-slate-900/80 flex items-center gap-2">
              <input
                type="text"
                placeholder="Đặt tiêu đề để lưu truy vấn vào Supabase..."
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-1 focus:ring-blue-500 font-mono"
              />
              <button
                onClick={handleSaveToCloud}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white text-xs font-medium shadow-xs transition-colors shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Đang lưu...' : 'Lưu truy vấn'}</span>
              </button>
            </div>
          </div>

          {/* Results & Output Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col min-h-[320px]">
            {/* Tabs & Metrics Header */}
            <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveTab('results')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                    activeTab === 'results'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  Kết quả
                </button>
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                    activeTab === 'saved'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  Đã lưu ({savedQueries.length})
                </button>
              </div>

              {/* Execution Status Metrics */}
              {executionResult && (
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-blue-500" />
                    <span className="tabular-nums font-semibold">{executionResult.executionTimeMs} ms</span>
                  </span>
                  {executionResult.success && executionResult.results[0] && (
                    <span className="flex items-center gap-1">
                      <Rows className="w-3 h-3 text-emerald-500" />
                      <span className="tabular-nums font-semibold">{executionResult.results[0].values.length}</span> dòng
                    </span>
                  )}
                  {executionResult.success && executionResult.results[0] && (
                    <button
                      onClick={handleCopyResults}
                      className="inline-flex items-center gap-1 text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      {copiedStatus ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedStatus ? 'Đã sao chép' : 'Xuất CSV'}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Tab 1: Execution Results */}
            {activeTab === 'results' && (
              <div className="flex-1 p-3 overflow-y-auto">
                {!executionResult ? (
                  <div className="h-48 flex flex-col items-center justify-center text-slate-400 text-xs space-y-2">
                    <Terminal className="w-6 h-6 text-slate-300 dark:text-slate-700" />
                    <span className="font-mono text-[11px]">Chưa có kết quả truy vấn. Nhấn &quot;Chạy SQL&quot; để thực thi.</span>
                  </div>
                ) : !executionResult.success ? (
                  /* Error display */
                  <div className="p-3.5 rounded-md bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/80 text-rose-900 dark:text-rose-200 text-xs space-y-1.5 font-mono">
                    <div className="flex items-center gap-1.5 font-semibold text-rose-700 dark:text-rose-400">
                      <AlertCircle className="w-4 h-4" />
                      <span>Lỗi thực thi SQLite:</span>
                    </div>
                    <pre className="text-xs whitespace-pre-wrap pl-5">{executionResult.error}</pre>
                  </div>
                ) : executionResult.results.length === 0 ? (
                  /* Success with 0 result sets (e.g. DDL / DML) */
                  <div className="p-3.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2 font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Thực thi thành công. Lệnh không trả về bảng dữ liệu (INSERT / UPDATE / DELETE / CREATE).</span>
                  </div>
                ) : (
                  /* Table view of result rows */
                  <div className="space-y-4">
                    {executionResult.results.map((res, idx) => (
                      <div key={idx} className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800 font-mono text-xs">
                        <table className="w-full text-left">
                          <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold text-[11px] uppercase tracking-wider">
                            <tr>
                              <th className="px-2.5 py-1.5 w-10 text-center border-b border-slate-200 dark:border-slate-700 text-slate-400 font-mono">
                                #
                              </th>
                              {res.columns.map((c, ci) => (
                                <th key={ci} className="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                            {res.values.length === 0 ? (
                              <tr>
                                <td colSpan={res.columns.length + 1} className="p-4 text-center text-slate-400 italic">
                                  0 dòng dữ liệu
                                </td>
                              </tr>
                            ) : (
                              res.values.map((row, ri) => (
                                <tr key={ri} className="even:bg-slate-50/60 dark:even:bg-slate-800/20 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-colors">
                                  <td className="px-2.5 py-1.5 text-center text-slate-400 font-mono text-[10px] tabular-nums">
                                    {ri + 1}
                                  </td>
                                  {row.map((val, vi) => (
                                    <td key={vi} className="px-2.5 py-1.5 text-slate-800 dark:text-slate-200 whitespace-nowrap font-mono text-[12px]">
                                      {val === null ? (
                                        <span className="text-slate-400 dark:text-slate-500 italic text-[11px]">NULL</span>
                                      ) : (
                                        String(val)
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Saved Queries */}
            {activeTab === 'saved' && (
              <div className="flex-1 p-3 overflow-y-auto space-y-2">
                {savedQueries.length === 0 ? (
                  <p className="text-xs font-mono text-slate-400 text-center py-8">
                    Chưa có câu truy vấn nào được lưu trên đám mây.
                  </p>
                ) : (
                  savedQueries.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 hover:border-slate-300 transition-colors"
                    >
                      <div className="truncate">
                        <div className="font-semibold text-xs text-slate-900 dark:text-slate-100">
                          {item.title}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {item.sql_code}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-1 flex items-center gap-2">
                          <span className="text-blue-600 dark:text-blue-400 font-semibold">{item.database_name}</span>
                          <span>•</span>
                          <span>{item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSqlCode(item.sql_code);
                          setSelectedDb(item.database_name as any);
                          setActiveTab('results');
                        }}
                        className="px-2.5 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shrink-0 font-mono"
                      >
                        Mở mã
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
