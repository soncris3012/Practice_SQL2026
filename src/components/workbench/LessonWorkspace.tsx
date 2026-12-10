'use client';

import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Check,
  Search,
  Play,
  ArrowLeft,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { courseChapters } from '@/data/courseData';
import { DatabaseId, Exercise } from '@/types';
import { MathText } from './MathText';

interface LessonWorkspaceProps {
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  completedLessons: Record<string, boolean>;
  onToggleLessonComplete: (lessonId: string) => void;
  exercises: Exercise[];
  passedExerciseIds: Record<string, boolean>;
  onOpenExerciseInSql: (exercise: Exercise) => void;
  onRunSqlSnippet: (sql: string, dbId?: DatabaseId) => void;
  isSidebarVisible: boolean;
}

function mapLegacyDbId(legacy?: string): DatabaseId {
  if (legacy === 'qlbh') return 'QL_BanHang';
  if (legacy === 'qlda') return 'QL_NhanSu';
  if (legacy === 'qltv') return 'QL_ThuVien';
  return 'QL_SinhVien';
}

function inferDatabaseFromSql(sql: string, fallback: DatabaseId): DatabaseId {
  if (/\b(?:SinhVien|KetQua|MonHoc|Lop|Khoa)\b/i.test(sql)) return 'QL_SinhVien';
  if (/\b(?:NhanVien|PhongBan|DeAn|PhanCong|ThanNhan)\b/i.test(sql)) return 'QL_NhanSu';
  if (/\b(?:SanPham|HoaDon|ChiTietHD|KhachHang|DanhMuc)\b/i.test(sql)) return 'QL_BanHang';
  if (/\b(?:Sach|DocGia|PhieuMuon|TheLoai)\b/i.test(sql)) return 'QL_ThuVien';
  return fallback;
}

function looksLikeExecutableSql(text: string): boolean {
  const trimmed = text.trim();
  return /^(?:--.*\n\s*)*(?:SELECT|WITH|CREATE\s+TABLE|CREATE\s+VIEW|CREATE\s+INDEX|INSERT\s+INTO|UPDATE\s+|DELETE\s+FROM)\b/i.test(
    trimmed
  );
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  activeLessonId,
  onSelectLesson,
  completedLessons,
  onToggleLessonComplete,
  exercises,
  passedExerciseIds,
  onOpenExerciseInSql,
  onRunSqlSnippet,
  isSidebarVisible,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const ch of courseChapters) {
      init[ch.id] = ch.chapterNumber <= 4 || ch.lessons.some((l) => l.id === activeLessonId);
    }
    return init;
  });
  const [selfCheckAnswers, setSelfCheckAnswers] = useState<Record<string, string>>({});
  const [revealedTasks, setRevealedTasks] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const allLessonsFlat = useMemo(() => {
    const list: Array<{ chapterIndex: number; chapterId: string; lessonId: string }> = [];
    courseChapters.forEach((ch, ci) => {
      ch.lessons.forEach((les) => {
        list.push({ chapterIndex: ci, chapterId: ch.id, lessonId: les.id });
      });
    });
    return list;
  }, []);

  const currentSelection = useMemo(() => {
    for (const ch of courseChapters) {
      const lesson = ch.lessons.find((l) => l.id === activeLessonId);
      if (lesson) return { chapter: ch, lesson };
    }
    return { chapter: courseChapters[0], lesson: courseChapters[0].lessons[0] };
  }, [activeLessonId]);

  const { chapter, lesson } = currentSelection;

  useEffect(() => {
    setExpandedChapters((prev) => ({ ...prev, [chapter.id]: true }));
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [lesson.id, chapter.id]);

  const flatIdx = allLessonsFlat.findIndex((item) => item.lessonId === lesson.id);
  const prevLessonId = flatIdx > 0 ? allLessonsFlat[flatIdx - 1].lessonId : null;
  const nextLessonId =
    flatIdx >= 0 && flatIdx < allLessonsFlat.length - 1
      ? allLessonsFlat[flatIdx + 1].lessonId
      : null;

  const chapterExercises = useMemo(
    () => exercises.filter((ex) => ex.chapterId === chapter.id),
    [exercises, chapter.id]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courseChapters;
    return courseChapters
      .map((ch) => {
        const chMatch =
          ch.title.toLowerCase().includes(q) || ch.shortTitle.toLowerCase().includes(q);
        const matchedLessons = ch.lessons.filter(
          (l) =>
            chMatch ||
            l.title.toLowerCase().includes(q) ||
            l.definitions.some((d) => d.term.toLowerCase().includes(q)) ||
            l.theorySections.some((s) => s.sectionTitle.toLowerCase().includes(q))
        );
        if (matchedLessons.length === 0) return null;
        return { ...ch, lessons: matchedLessons };
      })
      .filter(Boolean) as typeof courseChapters;
  }, [searchQuery]);

  const totalLessonsCount = allLessonsFlat.length;
  const completedLessonsCount = allLessonsFlat.filter(
    (item) => completedLessons[item.lessonId]
  ).length;
  const lessonProgressPct =
    totalLessonsCount > 0
      ? Math.round((completedLessonsCount / totalLessonsCount) * 100)
      : 0;
  const isCurrentCompleted = Boolean(completedLessons[lesson.id]);
  const defaultChapterDb = mapLegacyDbId(chapter.comprehensiveProject?.database);

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden bg-[#FFFFFF] dark:bg-[#0B0D10] text-[#111827] dark:text-[#F3F4F6]">
      {/* Left Chapter & Lesson Navigation */}
      {isSidebarVisible && (
        <aside className="w-[290px] shrink-0 h-full flex flex-col bg-[#F8F9FA] dark:bg-[#14171D] border-r border-[#E5E7EB] dark:border-[#242933] select-none">
          <div className="p-3 border-b border-[#E5E7EB] dark:border-[#242933] space-y-2">
            <div className="flex items-center justify-between text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
              <span>Tiến độ bài học</span>
              <span className="font-mono tabular-nums text-[#111827] dark:text-[#F3F4F6] font-medium">
                {completedLessonsCount}/{totalLessonsCount} ({lessonProgressPct}%)
              </span>
            </div>
            <div
              className="h-[5px] w-full bg-[#E5E7EB] dark:bg-[#242933] overflow-hidden"
              role="progressbar"
              aria-label="Tiến độ bài học"
              aria-valuenow={lessonProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-[#2563EB] transition-all duration-200"
                style={{ width: `${lessonProgressPct}%` }}
              />
            </div>
            <div className="relative">
              <Search className="w-[14px] h-[14px] text-[#6B7280] dark:text-[#9CA3AF] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm chương hoặc bài học..."
                className="w-full h-[32px] pl-8 pr-2.5 text-[12.5px] bg-[#FFFFFF] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#242933] rounded-[6px] text-[#111827] dark:text-[#F3F4F6] placeholder-[#6B7280] dark:placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#242933]">
            {filteredChapters.map((ch) => {
              const isOpen = searchQuery.trim() ? true : Boolean(expandedChapters[ch.id]);
              const doneInCh = ch.lessons.filter((l) => completedLessons[l.id]).length;

              return (
                <div key={ch.id}>
                  <button
                    onClick={() =>
                      setExpandedChapters((prev) => ({ ...prev, [ch.id]: !isOpen }))
                    }
                    className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#EFEFF1] dark:hover:bg-[#1B1F27] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-[14px] h-[14px] shrink-0 text-[#6B7280]" />
                      ) : (
                        <ChevronRight className="w-[14px] h-[14px] shrink-0 text-[#6B7280]" />
                      )}
                      <span className="text-[12.5px] font-semibold truncate text-[#111827] dark:text-[#F3F4F6]">
                        Chương {ch.chapterNumber}. {ch.shortTitle}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
                      {doneInCh}/{ch.lessons.length}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-1">
                      {ch.lessons.map((les) => {
                        const isActive = les.id === lesson.id;
                        const isDone = Boolean(completedLessons[les.id]);
                        return (
                          <button
                            key={les.id}
                            onClick={() => onSelectLesson(les.id)}
                            className={`w-full pl-7 pr-3 py-2 text-left flex items-start gap-2 text-[12.5px] leading-[1.45] transition-colors border-l-2 ${
                              isActive
                                ? 'border-l-[#2563EB] bg-[#EFF6FF] dark:bg-[#172033] text-[#111827] dark:text-[#FFFFFF] font-medium'
                                : 'border-l-transparent text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6] hover:bg-[#F1F3F5] dark:hover:bg-[#1A1E26]'
                            }`}
                          >
                            <span className="mt-1.5 shrink-0">
                              <span
                                className={`block w-1.5 h-1.5 rounded-full ${
                                  isDone
                                    ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                                    : isActive
                                    ? 'bg-[#2563EB]'
                                    : 'bg-[#D1D5DB] dark:bg-[#374151]'
                                }`}
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <MathText text={les.title} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      )}

      {/* Main Academic Lesson Document Surface */}
      <main ref={scrollContainerRef} className="flex-1 h-full overflow-y-auto">
        <article className="max-w-[880px] mx-auto px-6 py-7 space-y-8">
          {/* Lesson Header */}
          <header className="pb-6 border-b border-[#E5E7EB] dark:border-[#242933] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#6B7280] dark:text-[#9CA3AF]">
              <span>
                Chương {chapter.chapterNumber}: {chapter.shortTitle}
              </span>
              <span className="font-mono tabular-nums">
                {lesson.source.pdf} · {lesson.source.slides}
              </span>
            </div>

            <h1 className="text-[21px] font-semibold leading-[1.35] text-[#111827] dark:text-[#F3F4F6]">
              <MathText text={lesson.title} />
            </h1>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => onToggleLessonComplete(lesson.id)}
                className={`h-[32px] px-3 rounded-[6px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors ${
                  isCurrentCompleted
                    ? 'border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] text-[#16A34A] dark:text-[#4ADE80]'
                    : 'border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]'
                }`}
              >
                <Check className="w-[14px] h-[14px]" />
                <span>{isCurrentCompleted ? 'Đã học xong' : 'Đánh dấu đã học'}</span>
              </button>

              {chapterExercises.length > 0 && (
                <button
                  onClick={() => onOpenExerciseInSql(chapterExercises[0])}
                  className="h-[32px] px-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <Code2 className="w-[14px] h-[14px]" />
                  <span>Thực hành SQL ({chapterExercises.length} bài)</span>
                </button>
              )}
            </div>
          </header>

          {/* Objectives & Prerequisites (Flat 2-column divided grid, zero nested cards) */}
          {(lesson.objectives.length > 0 || lesson.prerequisites.length > 0) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#E5E7EB] dark:border-[#242933]">
              {lesson.objectives.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[14px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                    Mục tiêu cần đạt
                  </h2>
                  <ul className="space-y-1.5 text-[13.5px] leading-[1.65] text-[#374151] dark:text-[#D1D5DB]">
                    {lesson.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#6B7280] shrink-0" />
                        <span>
                          <MathText text={obj} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.prerequisites.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[14px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                    Kiến thức nền tảng
                  </h2>
                  <ul className="space-y-1.5 text-[13.5px] leading-[1.65] text-[#374151] dark:text-[#D1D5DB]">
                    {lesson.prerequisites.map((pre, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#6B7280] shrink-0" />
                        <span>
                          <MathText text={pre} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Core Theory Sections & Subsections */}
          <section className="space-y-7">
            {lesson.theorySections.map((sec, si) => (
              <div key={si} className="space-y-4">
                <h2 className="text-[16px] font-semibold leading-[1.4] text-[#111827] dark:text-[#F3F4F6]">
                  <MathText text={sec.sectionTitle} />
                </h2>
                {sec.content && (
                  <p className="text-[14px] leading-[1.7] text-[#374151] dark:text-[#D1D5DB]">
                    <MathText text={sec.content} />
                  </p>
                )}

                {sec.subsections && sec.subsections.length > 0 && (
                  <div className="space-y-5 pl-3.5 border-l border-[#E5E7EB] dark:border-[#242933]">
                    {sec.subsections.map((sub, subIdx) => (
                      <div key={subIdx} className="space-y-2.5">
                        <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                          <MathText text={sub.title} />
                        </h3>
                        <p className="text-[14px] leading-[1.7] text-[#374151] dark:text-[#D1D5DB] whitespace-pre-line">
                          <MathText text={sub.body} />
                        </p>

                        {sub.table && (
                          <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
                            <table className="w-full border-collapse text-left text-[13px] leading-[1.55]">
                              <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                                <tr>
                                  {sub.table.headers.map((h, hi) => (
                                    <th
                                      key={hi}
                                      className="px-3 py-2 font-semibold text-[#111827] dark:text-[#F3F4F6]"
                                    >
                                      <MathText text={h} />
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                                {sub.table.rows.map((row, ri) => (
                                  <tr key={ri}>
                                    {row.map((cell, ci) => (
                                      <td
                                        key={ci}
                                        className={`px-3 py-2 text-[#374151] dark:text-[#D1D5DB] ${
                                          ci === 0 ? 'font-medium text-[#111827] dark:text-[#F3F4F6]' : ''
                                        }`}
                                      >
                                        <MathText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {sub.code && (
                          <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-hidden">
                            <div className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between">
                              <span className="font-mono text-[11.5px] text-[#6B7280] dark:text-[#9CA3AF]">
                                T-SQL
                              </span>
                              {looksLikeExecutableSql(sub.code) && (
                                <button
                                  onClick={() =>
                                    onRunSqlSnippet(
                                      sub.code!,
                                      inferDatabaseFromSql(sub.code!, defaultChapterDb)
                                    )
                                  }
                                  className="h-[26px] px-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11.5px] font-medium inline-flex items-center gap-1"
                                >
                                  <Play className="w-[11px] h-[11px] fill-current" />
                                  <span>Chạy thử</span>
                                </button>
                              )}
                            </div>
                            <pre className="p-3 bg-[#FFFFFF] dark:bg-[#0B0D10] font-mono text-[12.5px] leading-[1.6] overflow-x-auto whitespace-pre-wrap text-[#111827] dark:text-[#E5E7EB]">
                              {sub.code}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Definitions Table (Single flat table container, zero nested cards) */}
          {lesson.definitions.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Thuật ngữ & Định nghĩa trọng tâm
              </h2>
              <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13.5px] leading-[1.6]">
                  <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                    <tr>
                      <th className="px-3.5 py-2 font-semibold w-[220px]">Thuật ngữ</th>
                      <th className="px-3.5 py-2 font-semibold">Định nghĩa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                    {lesson.definitions.map((d, di) => (
                      <tr key={di}>
                        <td className="px-3.5 py-2.5 font-medium text-[#111827] dark:text-[#F3F4F6] align-top">
                          <MathText text={d.term} />
                        </td>
                        <td className="px-3.5 py-2.5 text-[#374151] dark:text-[#D1D5DB] align-top">
                          <MathText text={d.definition} />
                          {d.note && (
                            <span className="ml-2 font-mono text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                              (<MathText text={d.note} />)
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Formulas & Rules (Flat divided container, zero nested cards) */}
          {lesson.formulasAndRules.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Công thức & Quy tắc cốt lõi
              </h2>
              <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] divide-y divide-[#E5E7EB] dark:divide-[#242933] overflow-hidden">
                {lesson.formulasAndRules.map((f, fi) => (
                  <div key={fi} className="p-3.5 space-y-1.5 bg-[#F8F9FA] dark:bg-[#14171D]">
                    <div className="text-[13px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                      <MathText text={f.name} />
                    </div>
                    <div className="font-mono text-[13.5px] font-medium text-[#2563EB] dark:text-[#60A5FA] leading-[1.6]">
                      <MathText text={f.formula} />
                    </div>
                    {f.explanation && (
                      <p className="text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9CA3AF]">
                        <MathText text={f.explanation} />
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Worked Examples */}
          {lesson.examples.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Ví dụ minh họa từng bước
              </h2>
              <div className="space-y-6 divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                {lesson.examples.map((ex, ei) => {
                  const runnable = looksLikeExecutableSql(ex.solution);
                  return (
                    <div key={ei} className={ei > 0 ? 'pt-5 space-y-2.5' : 'space-y-2.5'}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                          Ví dụ {ei + 1}: <MathText text={ex.title} />
                        </h3>
                        {runnable && (
                          <button
                            onClick={() =>
                              onRunSqlSnippet(
                                ex.solution,
                                inferDatabaseFromSql(ex.solution, defaultChapterDb)
                              )
                            }
                            className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#F8F9FA] dark:bg-[#14171D] hover:border-[#2563EB] text-[12px] font-medium inline-flex items-center gap-1.5"
                          >
                            <Play className="w-[11px] h-[11px] text-[#2563EB] fill-current" />
                            <span>Chạy trong SQL Editor</span>
                          </button>
                        )}
                      </div>
                      <p className="text-[13.5px] leading-[1.65] text-[#374151] dark:text-[#D1D5DB]">
                        <strong className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                          Bài toán:{' '}
                        </strong>
                        <MathText text={ex.problem} />
                      </p>
                      <pre className="p-3.5 bg-[#F8F9FA] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] font-mono text-[12.5px] leading-[1.65] whitespace-pre-wrap overflow-x-auto text-[#111827] dark:text-[#E5E7EB]">
                        {runnable ? ex.solution : <MathText text={ex.solution} />}
                      </pre>
                      {ex.explanation && (
                        <p className="text-[13px] leading-[1.6] text-[#6B7280] dark:text-[#9CA3AF]">
                          <MathText text={ex.explanation} />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Common Mistakes Table */}
          {lesson.commonMistakes.length > 0 && (
            <section className="space-y-3 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Lỗi thường gặp & Cách khắc phục
              </h2>
              <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px] leading-[1.6]">
                  <thead className="bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933]">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Lỗi sai</th>
                      <th className="px-3 py-2 font-semibold">Hệ quả</th>
                      <th className="px-3 py-2 font-semibold">Cách khắc phục</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                    {lesson.commonMistakes.map((m, mi) => (
                      <tr key={mi}>
                        <td className="px-3 py-2.5 align-top font-medium text-[#111827] dark:text-[#F3F4F6]">
                          <MathText text={m.mistake} />
                        </td>
                        <td className="px-3 py-2.5 align-top text-[#6B7280] dark:text-[#9CA3AF]">
                          <MathText text={m.consequence} />
                        </td>
                        <td className="px-3 py-2.5 align-top text-[#374151] dark:text-[#D1D5DB]">
                          <MathText text={m.howToFix} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Self-Check Questions */}
          {lesson.selfCheckQuestions.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Câu hỏi tự kiểm tra
              </h2>
              <div className="space-y-5">
                {lesson.selfCheckQuestions.map((q, qi) => {
                  const qKey = `${lesson.id}-sc-${qi}`;
                  const chosen = selfCheckAnswers[qKey];
                  return (
                    <div key={qKey} className="space-y-2.5">
                      <div className="text-[14px] font-medium leading-[1.6]">
                        {qi + 1}. <MathText text={q.question} />
                      </div>
                      <div className="space-y-1.5">
                        {q.options?.map((opt, oi) => {
                          const isSelected = chosen === opt;
                          const isAnswer = opt === q.answer;
                          let borderCls =
                            'border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]';
                          if (chosen) {
                            if (isAnswer) {
                              borderCls =
                                'border-[#16A34A] dark:border-[#4ADE80] bg-[#F8F9FA] dark:bg-[#14171D] font-medium';
                            } else if (isSelected) {
                              borderCls = 'border-[#DC2626] dark:border-[#F87171]';
                            }
                          }
                          return (
                            <button
                              key={oi}
                              onClick={() =>
                                setSelfCheckAnswers((prev) => ({ ...prev, [qKey]: opt }))
                              }
                              className={`w-full px-3 py-2 rounded-[6px] border text-left text-[13.5px] leading-[1.55] flex items-start gap-2.5 transition-colors ${borderCls}`}
                            >
                              <span className="font-mono font-semibold text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
                                {String.fromCharCode(65 + oi)}.
                              </span>
                              <span>
                                <MathText text={opt} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {chosen && (
                        <div className="text-[13px] leading-[1.6] text-[#4B5563] dark:text-[#9CA3AF] pl-3 border-l-2 border-[#2563EB]">
                          <strong className="text-[#111827] dark:text-[#F3F4F6]">
                            {chosen === q.answer ? 'Chính xác: ' : `Đáp án đúng (${q.answer}): `}
                          </strong>
                          <MathText text={q.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Chapter Practice Exercises & Comprehensive Case Study */}
          {(chapterExercises.length > 0 || chapter.comprehensiveProject) && (
            <section className="space-y-4 pt-6 border-t border-[#E5E7EB] dark:border-[#242933]">
              <h2 className="text-[16px] font-semibold text-[#111827] dark:text-[#F3F4F6]">
                Bài tập thực hành chương {chapter.chapterNumber}
              </h2>

              {chapterExercises.length > 0 && (
                <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] divide-y divide-[#E5E7EB] dark:divide-[#242933] overflow-hidden">
                  {chapterExercises.map((ex) => {
                    const passed = Boolean(passedExerciseIds[ex.id]);
                    return (
                      <div
                        key={ex.id}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F8F9FA] dark:hover:bg-[#14171D]"
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              passed
                                ? 'bg-[#16A34A] dark:bg-[#4ADE80]'
                                : 'bg-[#D1D5DB] dark:bg-[#374151]'
                            }`}
                          />
                          <span className="font-mono text-[12px] text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
                            {ex.id}
                          </span>
                          <span className="text-[13.5px] font-medium truncate">
                            <MathText text={ex.title} />
                          </span>
                          <span className="text-[12px] text-[#6B7280] dark:text-[#9CA3AF] hidden sm:inline shrink-0">
                            · {ex.level}
                          </span>
                        </div>
                        <button
                          onClick={() => onOpenExerciseInSql(ex)}
                          className="h-[28px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] bg-[#FFFFFF] dark:bg-[#0B0D10] hover:border-[#2563EB] text-[12px] font-medium shrink-0"
                        >
                          Làm bài
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {chapter.comprehensiveProject && (
                <div className="space-y-3 pt-2">
                  <div className="text-[14px] font-semibold">
                    <MathText text={chapter.comprehensiveProject.title} />
                  </div>
                  <p className="text-[13.5px] leading-[1.65] text-[#4B5563] dark:text-[#9CA3AF]">
                    <MathText text={chapter.comprehensiveProject.scenario} />
                  </p>
                  <div className="border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                    {chapter.comprehensiveProject.tasks.map((task) => {
                      const tKey = `${chapter.id}-${task.id}`;
                      const isShown = Boolean(revealedTasks[tKey]);
                      const runnable = looksLikeExecutableSql(task.solution);
                      return (
                        <div key={task.id} className="p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-[13.5px] font-medium">
                              <MathText text={task.title} />
                            </div>
                            <button
                              onClick={() =>
                                setRevealedTasks((prev) => ({ ...prev, [tKey]: !isShown }))
                              }
                              className="h-[26px] px-2.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] text-[12px] text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]"
                            >
                              {isShown ? 'Ẩn lời giải' : 'Xem lời giải'}
                            </button>
                          </div>
                          <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF]">
                            <MathText text={task.instruction} />
                          </p>
                          {isShown && (
                            <div className="space-y-2 pt-1">
                              <pre className="p-3 bg-[#F8F9FA] dark:bg-[#14171D] border border-[#E5E7EB] dark:border-[#242933] rounded-[8px] font-mono text-[12.5px] leading-[1.6] whitespace-pre-wrap overflow-x-auto">
                                {runnable ? task.solution : <MathText text={task.solution} />}
                              </pre>
                              {runnable && (
                                <button
                                  onClick={() =>
                                    onRunSqlSnippet(
                                      task.solution,
                                      inferDatabaseFromSql(task.solution, defaultChapterDb)
                                    )
                                  }
                                  className="h-[28px] px-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium inline-flex items-center gap-1.5"
                                >
                                  <Play className="w-[11px] h-[11px] fill-current" />
                                  <span>Chạy trong SQL Editor</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Previous / Next Lesson Footer Navigation */}
          <footer className="pt-6 border-t border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between gap-3">
            {prevLessonId ? (
              <button
                onClick={() => onSelectLesson(prevLessonId)}
                className="h-[34px] px-3.5 rounded-[6px] border border-[#E5E7EB] dark:border-[#242933] hover:bg-[#F8F9FA] dark:hover:bg-[#14171D] text-[13px] font-medium inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-[14px] h-[14px]" />
                <span>Bài trước</span>
              </button>
            ) : (
              <span />
            )}

            {nextLessonId && (
              <button
                onClick={() => onSelectLesson(nextLessonId)}
                className="h-[34px] px-3.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-medium inline-flex items-center gap-1.5"
              >
                <span>Bài tiếp theo</span>
                <ArrowRight className="w-[14px] h-[14px]" />
              </button>
            )}
          </footer>
        </article>
      </main>
    </div>
  );
};
