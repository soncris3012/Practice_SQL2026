'use client';

import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Database,
  Table2,
  Eye,
  KeyRound,
  Link2,
  Columns3,
  Play,
  RefreshCw,
  Check,
  Trash2,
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
  'Đề nghiệp vụ (Blind-Schema)',
  'Thủ tục, Hàm & Trigger (T-SQL)',
  'Sửa lỗi viết tay (Phòng thi)',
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
  const [tablesExpanded, setTablesExpanded] = useState(true);
  const [viewsExpanded, setViewsExpanded] = useState(true);
  const [expandedTables, setExpandedTables] = useState<Record<string, boolean>>({});
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    'SELECT & Lọc cơ bản': true,
    'JOIN & Đại số quan hệ': true,
    'GROUP BY, HAVING & Hàm T-SQL': true,
    'Subquery, CTE & Window': true,
    'DDL, DML, Chuẩn hóa & Giao dịch': true,
    'Đề nghiệp vụ (Blind-Schema)': true,
    'Thủ tục, Hàm & Trigger (T-SQL)': true,
    'Sửa lỗi viết tay (Phòng thi)': true,
  });
  const [newQueryTitle, setNewQueryTitle] = useState('');

  const tablesOnly = liveSchema.filter((o) => o.objectType === 'table');
  const viewsOnly = liveSchema.filter((o) => o.objectType === 'view');

  const passedCount = exercises.filter(
    (ex) => progressMap[ex.id]?.status === 'passed'
  ).length;
  const progressPct =
    exercises.length > 0 ? Math.round((passedCount / exercises.length) * 100) : 0;

  const toggleTableExpand = (name: string) => {
    setExpandedTables((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCurrentQuery(newQueryTitle);
    setNewQueryTitle('');
  };

  return (
    <aside className="h-full flex flex-col bg-[#F8F9FA] dark:bg-[#14171D] border-r border-[#E5E7EB] dark:border-[#242933] text-[12.5px] text-[#111827] dark:text-[#F3F4F6] overflow-hidden select-none">
      {/* Sidebar Mode Tabs */}
      <div className="h-[34px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-stretch text-[12px] font-medium">
        <button
          onClick={() => onTabChange('explorer')}
          className={`flex-1 px-2 flex items-center justify-center border-b-2 transition-colors truncate ${
            activeTab === 'explorer'
              ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
              : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
          }`}
        >
          Cấu trúc bảng
        </button>
        <button
          onClick={() => onTabChange('exercises')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 transition-colors truncate ${
            activeTab === 'exercises'
              ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
              : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
          }`}
        >
          <span>Bài tập</span>
          <span className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
            {passedCount}/{exercises.length}
          </span>
        </button>
        <button
          onClick={() => onTabChange('saved')}
          className={`flex-1 px-2 flex items-center justify-center gap-1 border-b-2 transition-colors truncate ${
            activeTab === 'saved'
              ? 'border-[#2563EB] text-[#111827] dark:text-[#FFFFFF] font-semibold'
              : 'border-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
          }`}
        >
          <span>Đã lưu</span>
          {savedQueries.length > 0 && (
            <span className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
              {savedQueries.length}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: SCHEMA EXPLORER */}
      {activeTab === 'explorer' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="h-[32px] shrink-0 px-3 border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
            <span>Cơ sở dữ liệu</span>
            <button
              onClick={onRefreshSchema}
              title="Làm mới lược đồ"
              className="p-1 rounded-[6px] hover:bg-[#E5E7EB] dark:hover:bg-[#1F242D] text-[#111827] dark:text-[#F3F4F6]"
            >
              <RefreshCw className="w-[12px] h-[12px]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-1.5 text-[12.5px]">
            {databaseList.map((dbItem) => {
              const isActive = dbItem.id === selectedDb;
              return (
                <div key={dbItem.id}>
                  <div
                    onClick={() => {
                      if (!isActive) onSelectDb(dbItem.id);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 cursor-pointer border-l-2 ${
                      isActive
                        ? 'border-l-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033] text-[#111827] dark:text-[#FFFFFF] font-semibold'
                        : 'border-l-transparent hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
                    }`}
                  >
                    {isActive ? (
                      <ChevronDown className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
                    ) : (
                      <ChevronRight className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
                    )}
                    <Database className="w-[13px] h-[13px] shrink-0 text-[#6B7280] dark:text-[#9CA3AF]" />
                    <span className="truncate font-mono text-[12px]">{dbItem.id}</span>
                  </div>

                  {isActive && (
                    <div className="pl-5 py-0.5">
                      <div
                        onClick={() => setTablesExpanded(!tablesExpanded)}
                        className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] cursor-pointer text-[12px] text-[#6B7280] dark:text-[#9CA3AF]"
                      >
                        {tablesExpanded ? (
                          <ChevronDown className="w-[12px] h-[12px] shrink-0" />
                        ) : (
                          <ChevronRight className="w-[12px] h-[12px] shrink-0" />
                        )}
                        <span className="font-mono tabular-nums">Bảng ({tablesOnly.length})</span>
                      </div>

                      {tablesExpanded && (
                        <div className="pl-2">
                          {tablesOnly.map((tbl) => {
                            const isTblOpen = Boolean(expandedTables[tbl.name]);
                            return (
                              <div key={tbl.name}>
                                <div className="group flex items-center justify-between px-2 py-1 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]">
                                  <div
                                    onClick={() => toggleTableExpand(tbl.name)}
                                    onDoubleClick={() => onPreviewTable(tbl.name)}
                                    className="flex items-center gap-1.5 cursor-pointer min-w-0 flex-1"
                                  >
                                    {isTblOpen ? (
                                      <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#6B7280]" />
                                    ) : (
                                      <ChevronRight className="w-[12px] h-[12px] shrink-0 text-[#6B7280]" />
                                    )}
                                    <Table2 className="w-[13px] h-[13px] shrink-0 text-[#6B7280] dark:text-[#9CA3AF]" />
                                    <span className="truncate font-mono text-[12px]">
                                      {tbl.name}
                                    </span>
                                  </div>

                                  <button
                                    onClick={() => onPreviewTable(tbl.name)}
                                    title={`Xem 100 dòng đầu bảng ${tbl.name}`}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#E5E7EB] dark:hover:bg-[#242933] rounded-[6px]"
                                  >
                                    <Play className="w-[10px] h-[10px] text-[#2563EB] fill-current" />
                                  </button>
                                </div>

                                {isTblOpen && (
                                  <div className="pl-5 border-l border-[#E5E7EB] dark:border-[#242933] ml-3 my-0.5">
                                    {tbl.columns.map((col) => (
                                      <div
                                        key={col.name}
                                        onClick={() => onInsertToken(`[${col.name}]`)}
                                        title={`Chèn [${col.name}]${
                                          col.fk ? ` (FK -> ${col.fk.table}.${col.fk.column})` : ''
                                        }`}
                                        className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] cursor-pointer font-mono text-[11.5px]"
                                      >
                                        {col.pk ? (
                                          <KeyRound className="w-[11px] h-[11px] shrink-0 text-[#111827] dark:text-[#F3F4F6]" />
                                        ) : col.fk ? (
                                          <Link2 className="w-[11px] h-[11px] shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                                        ) : (
                                          <Columns3 className="w-[11px] h-[11px] shrink-0 text-[#6B7280]" />
                                        )}
                                        <span className="truncate">{col.name}</span>
                                        <span className="text-[10.5px] text-[#6B7280] dark:text-[#9CA3AF] truncate ml-auto tabular-nums">
                                          {col.pk ? 'PK · ' : col.fk ? 'FK · ' : ''}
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

                      {viewsOnly.length > 0 && (
                        <>
                          <div
                            onClick={() => setViewsExpanded(!viewsExpanded)}
                            className="flex items-center gap-1.5 px-2 py-1 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] cursor-pointer text-[12px] text-[#6B7280] dark:text-[#9CA3AF]"
                          >
                            {viewsExpanded ? (
                              <ChevronDown className="w-[12px] h-[12px] shrink-0" />
                            ) : (
                              <ChevronRight className="w-[12px] h-[12px] shrink-0" />
                            )}
                            <span className="font-mono tabular-nums">
                              View ({viewsOnly.length})
                            </span>
                          </div>
                          {viewsExpanded && (
                            <div className="pl-2">
                              {viewsOnly.map((vw) => (
                                <div
                                  key={vw.name}
                                  onDoubleClick={() => onPreviewTable(vw.name)}
                                  className="group flex items-center justify-between px-2 py-1 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] cursor-pointer"
                                >
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <Eye className="w-[12px] h-[12px] text-[#6B7280]" />
                                    <span className="truncate font-mono text-[12px]">
                                      {vw.name}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => onPreviewTable(vw.name)}
                                    className="opacity-0 group-hover:opacity-100 p-1 rounded-[6px]"
                                  >
                                    <Play className="w-[10px] h-[10px] text-[#2563EB] fill-current" />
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
        </div>
      )}

      {/* TAB 2: EXERCISES */}
      {activeTab === 'exercises' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-3 py-2.5 border-b border-[#E5E7EB] dark:border-[#242933] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Đã giải{' '}
                <strong className="font-mono tabular-nums text-[#111827] dark:text-[#F3F4F6]">
                  {passedCount}/{exercises.length}
                </strong>{' '}
                <span className="font-mono tabular-nums text-[11px]">({progressPct}%)</span>
              </span>
              <button
                onClick={onClearExercise}
                className={`h-[26px] px-2.5 rounded-[6px] text-[11.5px] font-medium border transition-colors ${
                  activeExerciseId === null
                    ? 'bg-[#2563EB] border-[#2563EB] text-white'
                    : 'bg-[#FFFFFF] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#242933] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27]'
                }`}
              >
                Truy vấn tự do
              </button>
            </div>
            <div
              className="h-[5px] w-full bg-[#E5E7EB] dark:bg-[#242933] overflow-hidden"
              role="progressbar"
              aria-label="Tiến độ bài tập SQL"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-[#2563EB] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#242933]">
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
                    className="w-full px-3 py-2 bg-[#F8F9FA] dark:bg-[#14171D] hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] flex items-center justify-between text-left text-[12px] font-semibold"
                  >
                    <span className="flex items-center gap-1.5 min-w-0 truncate">
                      {isOpen ? (
                        <ChevronDown className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
                      ) : (
                        <ChevronRight className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
                      )}
                      <span className="truncate">{cat}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF] shrink-0 ml-1 tabular-nums">
                      {catDone}/{catExercises.length}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-[#E5E7EB] dark:divide-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10]">
                      {catExercises.map((ex) => {
                        const isCur = ex.id === activeExerciseId;
                        const status = progressMap[ex.id]?.status;
                        return (
                          <button
                            key={ex.id}
                            onClick={() => onSelectExercise(ex)}
                            className={`w-full px-3 py-2 text-left flex items-start gap-2.5 transition-colors border-l-2 ${
                              isCur
                                ? 'border-l-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033]'
                                : 'border-l-transparent hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]'
                            }`}
                          >
                            <span className="mt-1 shrink-0">
                              {status === 'passed' ? (
                                <Check className="w-[13px] h-[13px] text-[#16A34A] dark:text-[#4ADE80]" />
                              ) : (
                                <span
                                  className={`block w-1.5 h-1.5 mt-0.5 rounded-full ${
                                    status === 'attempted'
                                      ? 'bg-[#2563EB]'
                                      : 'bg-[#D1D5DB] dark:bg-[#374151]'
                                  }`}
                                />
                              )}
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1 font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                                <span className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                                  {ex.id}
                                </span>
                                <span>{ex.database}</span>
                              </div>
                              <div className="text-[12.5px] leading-[1.4] line-clamp-2 mt-0.5 text-[#111827] dark:text-[#E5E7EB]">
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
            className="p-3 border-b border-[#E5E7EB] dark:border-[#242933] space-y-2"
          >
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={newQueryTitle}
                onChange={(e) => setNewQueryTitle(e.target.value)}
                placeholder="Tên truy vấn..."
                className="flex-1 min-w-0 h-[30px] px-2.5 text-[12px] font-mono bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] outline-none focus:border-[#2563EB]"
              />
              <button
                type="submit"
                className="h-[30px] px-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium inline-flex items-center gap-1 shrink-0"
              >
                <Plus className="w-[12px] h-[12px]" />
                <span>Lưu</span>
              </button>
            </div>
          </form>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#242933]">
            {savedQueries.length === 0 ? (
              <div className="p-4 text-center text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                Chưa có truy vấn đã lưu.
              </div>
            ) : (
              savedQueries.map((item) => (
                <div
                  key={item.id}
                  className="px-3 py-2.5 hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] space-y-1 group"
                >
                  <div className="flex items-start justify-between gap-1">
                    <button
                      onClick={() => onLoadSavedQuery(item)}
                      className="flex items-center gap-1.5 text-left min-w-0 flex-1 font-medium text-[12.5px] hover:text-[#2563EB]"
                    >
                      <FileCode2 className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
                      <span className="truncate">{item.title}</span>
                    </button>
                    <button
                      onClick={() => onDeleteSavedQuery(item.id)}
                      title="Xóa truy vấn"
                      className="opacity-0 group-hover:opacity-100 p-1 text-[#DC2626] rounded-[6px]"
                    >
                      <Trash2 className="w-[12px] h-[12px]" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                    <span>{item.dbName}</span>
                    <span>{new Date(item.updatedAt).toLocaleDateString('vi-VN')}</span>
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
