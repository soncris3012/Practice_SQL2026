'use client';

import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Database,
  Folder,
  FolderOpen,
  Table2,
  Eye,
  KeyRound,
  Link2,
  Columns3,
  Play,
  RefreshCw,
  Check,
  Circle,
  CircleDot,
  Bookmark,
  Trash2,
  Server,
  FileCode2,
  Plus,
} from 'lucide-react';
import {
  DatabaseId,
  Exercise,
  ExerciseCategory,
  ExerciseProgressItem,
  LiveTableInfo,
  SavedQueryItem,
} from '@/types';
import { databaseList } from '@/data/databases';

interface LeftSidebarProps {
  activeTab: 'explorer' | 'exercises' | 'saved';
  onTabChange: (tab: 'explorer' | 'exercises' | 'saved') => void;
  selectedDb: DatabaseId;
  onSelectDb: (dbId: DatabaseId) => void;
  liveSchema: LiveTableInfo[];
  onRefreshSchema: () => void;
  onPreviewTable: (tableName: string) => void;
  onInsertToken: (token: string) => void;
  exercises: Exercise[];
  activeExerciseId: string | null;
  onSelectExercise: (ex: Exercise) => void;
  onClearExercise: () => void;
  progressMap: Record<string, ExerciseProgressItem>;
  savedQueries: SavedQueryItem[];
  onSaveCurrentQuery: (title: string) => void;
  onLoadSavedQuery: (item: SavedQueryItem) => void;
  onDeleteSavedQuery: (queryId: string) => void;
}

const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  'SELECT & Lọc cơ bản',
  'JOIN & Đại số quan hệ',
  'GROUP BY, HAVING & Hàm T-SQL',
  'Subquery, CTE & Window',
  'DDL, DML, Chuẩn hóa & Giao dịch',
];

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  activeTab,
  onTabChange,
  selectedDb,
  onSelectDb,
  liveSchema,
  onRefreshSchema,
  onPreviewTable,
  onInsertToken,
  exercises,
  activeExerciseId,
  onSelectExercise,
  onClearExercise,
  progressMap,
  savedQueries,
  onSaveCurrentQuery,
  onLoadSavedQuery,
  onDeleteSavedQuery,
}) => {
  // Object Explorer expand state
  const [serverExpanded, setServerExpanded] = useState(true);
  const [dbsFolderExpanded, setDbsFolderExpanded] = useState(true);
  const [tablesExpanded, setTablesExpanded] = useState(true);
  const [viewsExpanded, setViewsExpanded] = useState(true);
  const [expandedTables, setExpandedTables] = useState<Record<string, boolean>>({});

  // Exercise categories expand state
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    'SELECT & Lọc cơ bản': true,
    'JOIN & Đại số quan hệ': true,
    'GROUP BY, HAVING & Hàm T-SQL': true,
    'Subquery, CTE & Window': true,
    'DDL, DML, Chuẩn hóa & Giao dịch': true,
  });

  // Saved Query form
  const [newQueryTitle, setNewQueryTitle] = useState('');

  const tablesOnly = liveSchema.filter((o) => o.objectType === 'table');
  const viewsOnly = liveSchema.filter((o) => o.objectType === 'view');

  const passedCount = exercises.filter(
    (ex) => progressMap[ex.id]?.status === 'passed'
  ).length;

  const toggleTableExpand = (name: string) => {
    setExpandedTables((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCurrentQuery(newQueryTitle);
    setNewQueryTitle('');
  };

  return (
    <aside className="h-full flex flex-col bg-[#F3F3F3] dark:bg-[#252526] border-r border-[#CCCCCC] dark:border-[#3C3C3C] text-[12px] text-[#1E1E1E] dark:text-[#D4D4D4] overflow-hidden select-none">
      {/* Sidebar Mode Tabs */}
      <div className="h-[30px] shrink-0 bg-[#EAEAEA] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-stretch text-[11px] font-medium">
        <button
          onClick={() => onTabChange('explorer')}
          className={`flex-1 px-1.5 flex items-center justify-center border-b-2 transition-colors truncate ${
            activeTab === 'explorer'
              ? 'bg-[#F3F3F3] dark:bg-[#252526] border-[#0078D4] text-[#1E1E1E] dark:text-white font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-white'
          }`}
        >
          Object Explorer
        </button>
        <button
          onClick={() => onTabChange('exercises')}
          className={`flex-1 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors truncate ${
            activeTab === 'exercises'
              ? 'bg-[#F3F3F3] dark:bg-[#252526] border-[#0078D4] text-[#1E1E1E] dark:text-white font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-white'
          }`}
        >
          <span>Bài tập</span>
          <span className="font-sql text-[10px] text-[#0078D4] dark:text-[#4FC1FF] tabular-nums">
            {passedCount}/{exercises.length}
          </span>
        </button>
        <button
          onClick={() => onTabChange('saved')}
          className={`flex-1 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors truncate ${
            activeTab === 'saved'
              ? 'bg-[#F3F3F3] dark:bg-[#252526] border-[#0078D4] text-[#1E1E1E] dark:text-white font-semibold'
              : 'border-transparent text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#1E1E1E] dark:hover:text-white'
          }`}
        >
          <span>Saved</span>
          {savedQueries.length > 0 && (
            <span className="font-sql text-[10px] text-[#5A5A5A] dark:text-[#9D9D9D] tabular-nums">
              ({savedQueries.length})
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: OBJECT EXPLORER */}
      {activeTab === 'explorer' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="h-[26px] shrink-0 px-2 border-b border-[#DCDCDC] dark:border-[#3C3C3C] flex items-center justify-between text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D]">
            <span className="truncate font-medium">Object Explorer</span>
            <button
              onClick={onRefreshSchema}
              title="Làm mới danh sách bảng (Refresh)"
              className="p-1 rounded-[2px] hover:bg-[#E0E0E0] dark:hover:bg-[#37373D] text-[#1E1E1E] dark:text-[#D4D4D4]"
            >
              <RefreshCw className="w-[12px] h-[12px]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-1 font-sans text-[12px]">
            {/* Server Root Node */}
            <div
              onClick={() => setServerExpanded(!serverExpanded)}
              className="flex items-center gap-1 px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer"
            >
              {serverExpanded ? (
                <ChevronDown className="w-[13px] h-[13px] shrink-0 text-[#5A5A5A]" />
              ) : (
                <ChevronRight className="w-[13px] h-[13px] shrink-0 text-[#5A5A5A]" />
              )}
              <Server className="w-[13px] h-[13px] shrink-0 text-[#2E7D32]" />
              <span className="font-sql text-[11px] font-semibold truncate">
                LOCALHOST\SQLEXPRESS (SQL 16.0)
              </span>
            </div>

            {serverExpanded && (
              <div className="pl-3">
                {/* Databases Folder */}
                <div
                  onClick={() => setDbsFolderExpanded(!dbsFolderExpanded)}
                  className="flex items-center gap-1 px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer"
                >
                  {dbsFolderExpanded ? (
                    <ChevronDown className="w-[13px] h-[13px] shrink-0 text-[#5A5A5A]" />
                  ) : (
                    <ChevronRight className="w-[13px] h-[13px] shrink-0 text-[#5A5A5A]" />
                  )}
                  {dbsFolderExpanded ? (
                    <FolderOpen className="w-[13px] h-[13px] shrink-0 text-[#D7BA7D]" />
                  ) : (
                    <Folder className="w-[13px] h-[13px] shrink-0 text-[#D7BA7D]" />
                  )}
                  <span>Databases</span>
                </div>

                {dbsFolderExpanded && (
                  <div className="pl-3">
                    {databaseList.map((dbItem) => {
                      const isActive = dbItem.id === selectedDb;
                      return (
                        <div key={dbItem.id}>
                          <div
                            onClick={() => {
                              if (!isActive) onSelectDb(dbItem.id);
                            }}
                            className={`flex items-center gap-1.5 px-1.5 py-0.5 cursor-pointer ${
                              isActive
                                ? 'bg-[#E5F1FB] dark:bg-[#094771] text-[#005A9E] dark:text-white font-semibold'
                                : 'hover:bg-[#E5E5E5] dark:hover:bg-[#37373D]'
                            }`}
                          >
                            {isActive ? (
                              <ChevronDown className="w-[12px] h-[12px] shrink-0" />
                            ) : (
                              <ChevronRight className="w-[12px] h-[12px] shrink-0 opacity-60" />
                            )}
                            <Database className="w-[13px] h-[13px] shrink-0 text-[#0078D4] dark:text-[#4FC1FF]" />
                            <span className="truncate font-sql text-[11px]">{dbItem.id}</span>
                          </div>

                          {/* Active Database Expanded Children */}
                          {isActive && (
                            <div className="pl-4">
                              {/* Tables Folder */}
                              <div
                                onClick={() => setTablesExpanded(!tablesExpanded)}
                                className="flex items-center gap-1 px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer"
                              >
                                {tablesExpanded ? (
                                  <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                ) : (
                                  <ChevronRight className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                )}
                                {tablesExpanded ? (
                                  <FolderOpen className="w-[13px] h-[13px] shrink-0 text-[#D7BA7D]" />
                                ) : (
                                  <Folder className="w-[13px] h-[13px] shrink-0 text-[#D7BA7D]" />
                                )}
                                <span>Tables ({tablesOnly.length})</span>
                              </div>

                              {tablesExpanded && (
                                <div className="pl-3">
                                  {tablesOnly.map((tbl) => {
                                    const isTblOpen = Boolean(expandedTables[tbl.name]);
                                    return (
                                      <div key={tbl.name}>
                                        <div className="group flex items-center justify-between px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D]">
                                          <div
                                            onClick={() => toggleTableExpand(tbl.name)}
                                            onDoubleClick={() => onPreviewTable(tbl.name)}
                                            title="Nhấp để mở rộng cột, nhấp đúp để chạy SELECT TOP 100"
                                            className="flex items-center gap-1 cursor-pointer min-w-0 flex-1"
                                          >
                                            {isTblOpen ? (
                                              <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                            ) : (
                                              <ChevronRight className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                            )}
                                            <Table2 className="w-[13px] h-[13px] shrink-0 text-[#0078D4] dark:text-[#4FC1FF]" />
                                            <span className="truncate font-sql text-[11px]">
                                              dbo.{tbl.name}
                                            </span>
                                          </div>

                                          <button
                                            onClick={() => onPreviewTable(tbl.name)}
                                            title={`SELECT TOP 100 * FROM ${tbl.name}`}
                                            className="opacity-60 group-hover:opacity-100 p-0.5 hover:bg-[#D4D4D4] dark:hover:bg-[#4F4F54] rounded-[2px]"
                                          >
                                            <Play className="w-[10px] h-[10px] fill-[#2E7D32] text-[#2E7D32]" />
                                          </button>
                                        </div>

                                        {/* Columns List */}
                                        {isTblOpen && (
                                          <div className="pl-5 border-l border-[#DCDCDC] dark:border-[#3C3C3C] ml-2">
                                            <div className="flex items-center gap-1 px-1 py-0.5 text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D]">
                                              <Columns3 className="w-[11px] h-[11px]" />
                                              <span>Columns ({tbl.columns.length})</span>
                                            </div>
                                            {tbl.columns.map((col) => (
                                              <div
                                                key={col.name}
                                                onClick={() => onInsertToken(col.name)}
                                                title={`Nhấp để chèn '${col.name}' vào Editor${
                                                  col.fk ? ` (FK -> ${col.fk.table}.${col.fk.column})` : ''
                                                }`}
                                                className="flex items-center gap-1.5 px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer font-sql text-[11px]"
                                              >
                                                {col.pk ? (
                                                  <KeyRound className="w-[11px] h-[11px] shrink-0 text-[#B26A00] dark:text-[#D7BA7D]" />
                                                ) : col.fk ? (
                                                  <Link2 className="w-[11px] h-[11px] shrink-0 text-[#0078D4] dark:text-[#4FC1FF]" />
                                                ) : (
                                                  <Columns3 className="w-[11px] h-[11px] shrink-0 text-[#7A7A7A]" />
                                                )}
                                                <span className="truncate">
                                                  {col.name}
                                                </span>
                                                <span className="text-[10px] text-[#5A5A5A] dark:text-[#9D9D9D] truncate ml-auto">
                                                  {col.pk ? 'PK, ' : col.fk ? 'FK, ' : ''}
                                                  {col.type}
                                                </span>
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Views Folder (if user created any Views) */}
                              {viewsOnly.length > 0 && (
                                <>
                                  <div
                                    onClick={() => setViewsExpanded(!viewsExpanded)}
                                    className="flex items-center gap-1 px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer"
                                  >
                                    {viewsExpanded ? (
                                      <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                    ) : (
                                      <ChevronRight className="w-[12px] h-[12px] shrink-0 text-[#5A5A5A]" />
                                    )}
                                    <FolderOpen className="w-[13px] h-[13px] shrink-0 text-[#D7BA7D]" />
                                    <span>Views ({viewsOnly.length})</span>
                                  </div>
                                  {viewsExpanded && (
                                    <div className="pl-3">
                                      {viewsOnly.map((vw) => (
                                        <div
                                          key={vw.name}
                                          onDoubleClick={() => onPreviewTable(vw.name)}
                                          className="group flex items-center justify-between px-1.5 py-0.5 hover:bg-[#E5E5E5] dark:hover:bg-[#37373D] cursor-pointer"
                                        >
                                          <div className="flex items-center gap-1.5 min-w-0">
                                            <Eye className="w-[12px] h-[12px] text-[#0078D4]" />
                                            <span className="truncate font-sql text-[11px]">
                                              dbo.{vw.name}
                                            </span>
                                          </div>
                                          <button
                                            onClick={() => onPreviewTable(vw.name)}
                                            className="opacity-60 group-hover:opacity-100 p-0.5"
                                          >
                                            <Play className="w-[10px] h-[10px] fill-[#2E7D32] text-[#2E7D32]" />
                                          </button>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CODE-FIRST EXERCISES */}
      {activeTab === 'exercises' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="p-2 border-b border-[#DCDCDC] dark:border-[#3C3C3C] flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#5A5A5A] dark:text-[#9D9D9D]">
              Hoàn thành: <strong className="font-sql text-[#1E1E1E] dark:text-white">{passedCount}/{exercises.length}</strong>
            </span>
            <button
              onClick={onClearExercise}
              className={`px-2 py-0.5 rounded-[3px] text-[11px] border transition-colors ${
                activeExerciseId === null
                  ? 'bg-[#0078D4] border-[#0078D4] text-white'
                  : 'bg-white dark:bg-[#1E1E1E] border-[#CCCCCC] dark:border-[#3C3C3C] hover:bg-[#E5E5E5]'
              }`}
            >
              Free Query
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E2E2E2] dark:divide-[#3C3C3C]">
            {EXERCISE_CATEGORIES.map((cat) => {
              const catExercises = exercises.filter((e) => e.category === cat);
              const catDone = catExercises.filter(
                (e) => progressMap[e.id]?.status === 'passed'
              ).length;
              const isOpen = expandedCats[cat];

              return (
                <div key={cat}>
                  <button
                    onClick={() =>
                      setExpandedCats((prev) => ({ ...prev, [cat]: !prev[cat] }))
                    }
                    className="w-full px-2 py-1.5 bg-[#EAEAEA] dark:bg-[#2D2D30] hover:bg-[#E0E0E0] dark:hover:bg-[#37373D] flex items-center justify-between text-left text-[11px] font-semibold"
                  >
                    <span className="flex items-center gap-1 min-w-0 truncate">
                      {isOpen ? (
                        <ChevronDown className="w-[12px] h-[12px] shrink-0" />
                      ) : (
                        <ChevronRight className="w-[12px] h-[12px] shrink-0" />
                      )}
                      <span className="truncate">{cat}</span>
                    </span>
                    <span className="font-sql text-[10px] text-[#5A5A5A] dark:text-[#9D9D9D] shrink-0 ml-1 tabular-nums">
                      {catDone}/{catExercises.length}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-[#EBEBEB] dark:divide-[#2D2D30]">
                      {catExercises.map((ex) => {
                        const isCur = ex.id === activeExerciseId;
                        const status = progressMap[ex.id]?.status;
                        return (
                          <button
                            key={ex.id}
                            onClick={() => onSelectExercise(ex)}
                            className={`w-full px-2.5 py-1.5 text-left flex items-start gap-2 transition-colors ${
                              isCur
                                ? 'bg-[#E5F1FB] dark:bg-[#094771] text-[#005A9E] dark:text-white'
                                : 'bg-[#F8F8F8] dark:bg-[#252526] hover:bg-[#E9E9E9] dark:hover:bg-[#2A2D2E]'
                            }`}
                          >
                            <span className="mt-0.5 shrink-0">
                              {status === 'passed' ? (
                                <Check className="w-[13px] h-[13px] text-[#2E7D32] dark:text-[#6A9955]" />
                              ) : status === 'attempted' ? (
                                <CircleDot className="w-[12px] h-[12px] text-[#0078D4] dark:text-[#4FC1FF]" />
                              ) : (
                                <Circle className="w-[12px] h-[12px] text-[#9E9E9E]" />
                              )}
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1 font-sql text-[10px]">
                                <span className="font-semibold">{ex.id}</span>
                                <span className="opacity-70">{ex.database}</span>
                              </div>
                              <div className="text-[11px] leading-snug line-clamp-2 font-medium mt-0.5">
                                {ex.title}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: SAVED QUERIES */}
      {activeTab === 'saved' && (
        <div className="flex-1 flex flex-col min-h-0">
          <form
            onSubmit={handleSaveSubmit}
            className="p-2 border-b border-[#DCDCDC] dark:border-[#3C3C3C] space-y-1.5 bg-[#EAEAEA] dark:bg-[#2D2D30]"
          >
            <label className="block text-[11px] font-medium text-[#5A5A5A] dark:text-[#9D9D9D]">
              Lưu truy vấn từ Editor ({selectedDb}):
            </label>
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={newQueryTitle}
                onChange={(e) => setNewQueryTitle(e.target.value)}
                placeholder="Tên file.sql..."
                className="flex-1 min-w-0 px-2 py-1 text-[11px] font-sql bg-white dark:bg-[#1E1E1E] border border-[#CCCCCC] dark:border-[#3C3C3C] rounded-[2px] outline-none focus:border-[#0078D4]"
              />
              <button
                type="submit"
                title="Lưu mã SQL đang mở"
                className="px-2 py-1 rounded-[3px] bg-[#0078D4] hover:bg-[#106EBE] text-white text-[11px] inline-flex items-center gap-1 shrink-0"
              >
                <Plus className="w-[12px] h-[12px]" />
                <span>Lưu</span>
              </button>
            </div>
          </form>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E2E2E2] dark:divide-[#3C3C3C]">
            {savedQueries.length === 0 ? (
              <div className="p-4 text-center text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D]">
                Chưa có câu truy vấn nào được lưu.
              </div>
            ) : (
              savedQueries.map((item) => (
                <div
                  key={item.id}
                  className="p-2 hover:bg-[#E9E9E9] dark:hover:bg-[#2A2D2E] space-y-1 group"
                >
                  <div className="flex items-start justify-between gap-1">
                    <button
                      onClick={() => onLoadSavedQuery(item)}
                      className="flex items-center gap-1.5 text-left min-w-0 flex-1 font-medium text-[12px] hover:text-[#0078D4]"
                    >
                      <FileCode2 className="w-[13px] h-[13px] shrink-0 text-[#0078D4] dark:text-[#4FC1FF]" />
                      <span className="truncate">{item.title}</span>
                    </button>
                    <button
                      onClick={() => onDeleteSavedQuery(item.id)}
                      title="Xóa truy vấn đã lưu"
                      className="opacity-50 group-hover:opacity-100 p-0.5 text-[#D32F2F] hover:bg-[#FDECEA] dark:hover:bg-[#3F2323] rounded-[2px]"
                    >
                      <Trash2 className="w-[12px] h-[12px]" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-sql text-[#5A5A5A] dark:text-[#9D9D9D]">
                    <span>{item.dbName}</span>
                    <span>{new Date(item.updatedAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <div className="font-sql text-[10px] text-[#5A5A5A] dark:text-[#9D9D9D] truncate bg-white dark:bg-[#1E1E1E] px-1.5 py-0.5 border border-[#E0E0E0] dark:border-[#3C3C3C] rounded-[2px]">
                    {item.sqlContent}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
