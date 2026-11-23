'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  Download,
  Copy,
  FolderOpen,
  ChevronRight,
  Eye,
  Sparkles,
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
  const [activeTab, setActiveTab] = useState<'results' | 'schema' | 'saved'>('results');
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
        // Set default table based on DB
        const defaultTable = sampleDatabases[selectedDb].tables[0]?.name || '';
        setSelectedTable(defaultTable);
        // Load table preview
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
      {/* Playground Header Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
              SQL Playground Trực Tuyến
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                SQLite WASM Engine
              </span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thực thi truy vấn SQL thực tế 100% ngay trên trình duyệt • Không dùng kết quả dựng sẵn
            </p>
          </div>
        </div>

        {/* Database Switcher */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 shrink-0">
            <Database className="w-3.5 h-3.5 text-blue-500" />
            CSDL mẫu:
          </label>
          <select
            value={selectedDb}
            onChange={(e) => setSelectedDb(e.target.value as any)}
            className="text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="qlsv">Quản lý Sinh viên (QLSV)</option>
            <option value="qlda">Quản lý Đề án Công ty (QLDA)</option>
            <option value="qlbh">Quản lý Bán hàng (QLBH)</option>
            <option value="qltv">Quản lý Thư viện (QLTV)</option>
          </select>
        </div>
      </div>

      {/* Main Playground Workspace: Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side (4 Cols): Schema Inspector & Table Explorer */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[600px]">
            {/* Schema Header */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Table className="w-4 h-4 text-blue-600" />
                Cấu trúc CSDL ({currentDbConfig.tables.length} bảng)
              </span>
              <button
                onClick={handleResetDb}
                title="Khôi phục lại dữ liệu ban đầu"
                className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 flex items-center gap-1 px-2 py-1 rounded bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Đặt lại DB
              </button>
            </div>

            {/* Tables Accordion List */}
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap gap-1.5">
              {currentDbConfig.tables.map((t) => (
                <button
                  key={t.name}
                  onClick={() => handleSelectTable(t.name)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    selectedTable === t.name
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <span>{t.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Table Details */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentTableObj && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Table className="w-4 h-4 text-blue-600" />
                        Bảng: {currentTableObj.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {currentTableObj.description}
                      </p>
                    </div>
                    <button
                      onClick={() => handleInsertToken(currentTableObj.name)}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      + Chèn tên
                    </button>
                  </div>

                  {/* Columns list */}
                  <div className="space-y-1.5 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                    {currentTableObj.columns.map((col) => (
                      <div
                        key={col.name}
                        className="p-2 bg-white dark:bg-slate-900 flex items-center justify-between text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <div className="flex items-center gap-1.5 truncate pr-2">
                          {col.pk ? (
                            <span title="Khóa chính (PK)">
                              <Key className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            </span>
                          ) : col.fk ? (
                            <span title={`Khóa ngoại (FK -> ${col.fk.table})`}>
                              <Columns className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            </span>
                          ) : (
                            <span className="w-3.5 h-3.5 inline-block text-slate-300">•</span>
                          )}
                          <span
                            onClick={() => handleInsertToken(col.name)}
                            className="font-mono text-slate-800 dark:text-slate-200 cursor-pointer hover:underline truncate"
                            title="Nhấp để chèn vào câu SQL"
                          >
                            {col.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="font-mono text-[10px] text-slate-400">
                            {col.type}
                          </span>
                          {col.pk && (
                            <span className="text-[9px] font-bold px-1 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                              PK
                            </span>
                          )}
                          {col.fk && (
                            <span className="text-[9px] font-bold px-1 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                              FK
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Table Sample Data Preview */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      Dữ liệu mẫu trong bảng ({tableDataPreview?.values.length || 0} dòng):
                    </span>
                    {tableDataPreview && (
                      <div className="overflow-x-auto max-h-48 rounded-xl border border-slate-200 dark:border-slate-800 text-[11px]">
                        <table className="w-full text-left">
                          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 sticky top-0">
                            <tr>
                              {tableDataPreview.columns.map((c, i) => (
                                <th key={i} className="p-1.5 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tableDataPreview.values.map((row, ri) => (
                              <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                {row.map((val, vi) => (
                                  <td key={vi} className="p-1.5 text-slate-700 dark:text-slate-300 whitespace-nowrap">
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
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            {/* Editor Toolbar */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunQuery}
                  disabled={isRunning}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                >
                  <Play className={`w-4 h-4 fill-white ${isRunning ? 'animate-spin' : ''}`} />
                  {isRunning ? 'Đang thực thi...' : 'Chạy SQL (F5)'}
                </button>

                <button
                  onClick={() => setSqlCode('')}
                  title="Xóa trắng mã lệnh"
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Sample Quick Query Templates */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setSqlCode(`SELECT * FROM ${selectedTable} LIMIT 10;`)}
                  className="px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-300 text-[11px]"
                >
                  SELECT *
                </button>
                <button
                  onClick={() => setSqlCode(`SELECT COUNT(*) AS TongSoDong FROM ${selectedTable};`)}
                  className="px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-300 text-[11px]"
                >
                  COUNT(*)
                </button>
              </div>
            </div>

            {/* CodeMirror SQL Editor */}
            <div className="relative border-b border-slate-200 dark:border-slate-800">
              <CodeMirror
                value={sqlCode}
                height="220px"
                extensions={[sql()]}
                theme={darkMode ? 'dark' : 'light'}
                onChange={(val) => setSqlCode(val)}
                className="text-sm font-mono"
              />
            </div>

            {/* Save Query Bar */}
            <div className="p-2.5 bg-slate-50 dark:bg-slate-900 flex items-center gap-2">
              <input
                type="text"
                placeholder="Đặt tên để lưu câu truy vấn vào Cloud..."
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={handleSaveToCloud}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                {isSaving ? 'Đang lưu...' : 'Lưu Cloud'}
              </button>
            </div>
          </div>

          {/* Results & Output Container */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[300px]">
            {/* Tabs & Metrics Header */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('results')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activeTab === 'results'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  Kết quả truy vấn
                </button>
                <button
                  onClick={() => setActiveTab('saved')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activeTab === 'saved'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  Câu truy vấn đã lưu ({savedQueries.length})
                </button>
              </div>

              {/* Execution Status Metrics */}
              {executionResult && (
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    <strong>{executionResult.executionTimeMs} ms</strong>
                  </span>
                  {executionResult.success && executionResult.results[0] && (
                    <span className="flex items-center gap-1">
                      <Rows className="w-3.5 h-3.5 text-emerald-500" />
                      <strong>{executionResult.results[0].values.length}</strong> dòng
                    </span>
                  )}
                  {executionResult.success && (
                    <button
                      onClick={handleCopyResults}
                      className="inline-flex items-center gap-1 text-[11px] text-blue-600 hover:underline"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedStatus ? 'Đã sao chép CSV' : 'Sao chép CSV'}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Tab 1: Execution Results */}
            {activeTab === 'results' && (
              <div className="flex-1 p-4 overflow-y-auto">
                {!executionResult ? (
                  <div className="h-48 flex flex-col items-center justify-center text-slate-400 text-xs space-y-2">
                    <Terminal className="w-8 h-8 text-slate-300 dark:text-slate-700" />
                    <span>Nhấn "Chạy SQL" để xem kết quả thực thi truy vấn tại đây.</span>
                  </div>
                ) : !executionResult.success ? (
                  /* Error display */
                  <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200 text-xs sm:text-sm space-y-2">
                    <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-400">
                      <AlertCircle className="w-4 h-4" />
                      <span>Lỗi cú pháp hoặc thực thi SQLite:</span>
                    </div>
                    <pre className="font-mono text-xs whitespace-pre-wrap">{executionResult.error}</pre>
                  </div>
                ) : executionResult.results.length === 0 ? (
                  /* Success with 0 result sets (e.g. DDL / DML) */
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Câu lệnh thực thi thành công! (Dữ liệu đã được cập nhật hoặc bảng đã được khởi tạo).</span>
                  </div>
                ) : (
                  /* Table view of result rows */
                  <div className="space-y-4">
                    {executionResult.results.map((res, idx) => (
                      <div key={idx} className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                            <tr>
                              <th className="p-2.5 w-10 text-center border-b border-slate-200 dark:border-slate-700 text-slate-400">
                                #
                              </th>
                              {res.columns.map((c, ci) => (
                                <th key={ci} className="p-2.5 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                  {c}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {res.values.length === 0 ? (
                              <tr>
                                <td colSpan={res.columns.length + 1} className="p-4 text-center text-slate-400">
                                  Truy vấn không trả về dòng dữ liệu nào (0 rows).
                                </td>
                              </tr>
                            ) : (
                              res.values.map((row, ri) => (
                                <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                  <td className="p-2.5 text-center text-slate-400 font-mono text-[10px]">
                                    {ri + 1}
                                  </td>
                                  {row.map((val, vi) => (
                                    <td key={vi} className="p-2.5 text-slate-800 dark:text-slate-200 whitespace-nowrap">
                                      {val === null ? (
                                        <span className="text-slate-400 italic">NULL</span>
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
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {savedQueries.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-8">
                    Chưa có câu truy vấn nào được lưu trên Cloud. Hãy nhập tiêu đề và nhấn "Lưu Cloud".
                  </p>
                ) : (
                  savedQueries.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                    >
                      <div className="truncate">
                        <div className="font-semibold text-xs text-slate-900 dark:text-slate-100">
                          {item.title}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.sql_code}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          CSDL: {item.database_name} • {item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSqlCode(item.sql_code);
                          setSelectedDb(item.database_name as any);
                          setActiveTab('results');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shrink-0"
                      >
                        Tải vào Editor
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
