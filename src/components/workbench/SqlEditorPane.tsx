'use client';

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { Database } from 'sql.js';
import CodeMirror from '@uiw/react-codemirror';
import { MSSQL, SQLDialect, sql } from '@codemirror/lang-sql';

const TSQL_MSSQL_DIALECT = SQLDialect.define({
  ...MSSQL.spec,
  identifierQuotes: '["',
});
import { EditorView, keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import {
  forceLinting,
  lintGutter,
  linter,
  type Diagnostic,
} from '@codemirror/lint';
import { tags } from '@lezer/highlight';
import {
  AlertCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  FileCode2,
  Trash2,
} from 'lucide-react';
import { ConsoleMessage, DatabaseId, LiveTableInfo } from '@/types';
import { getActiveDatabase } from '@/engine/sqlEngine';
import {
  analyzeTSqlSyntax,
  extractRuntimeDiagnosticsFromMessages,
} from '@/engine/sqlLiveDiagnostics';
import { createSqlErrorLensExtension } from './sqlErrorLens';

const SQL_ERROR_LENS_STORAGE_KEY = 'sql_studio_error_lens';
const sqlErrorLensListeners = new Set<() => void>();

function subscribeSqlErrorLens(cb: () => void): () => void {
  sqlErrorLensListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SQL_ERROR_LENS_STORAGE_KEY) cb();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    sqlErrorLensListeners.delete(cb);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

function getSqlErrorLensSnapshot(): boolean {
  try {
    return window.localStorage.getItem(SQL_ERROR_LENS_STORAGE_KEY) !== '0';
  } catch {
    return true;
  }
}

function getSqlErrorLensServerSnapshot(): boolean {
  return true;
}

function useSqlErrorLensPreference(): [boolean, () => void] {
  const enabled = useSyncExternalStore(
    subscribeSqlErrorLens,
    getSqlErrorLensSnapshot,
    getSqlErrorLensServerSnapshot
  );

  const toggle = useCallback(() => {
    const next = !getSqlErrorLensSnapshot();
    try {
      window.localStorage.setItem(SQL_ERROR_LENS_STORAGE_KEY, next ? '1' : '0');
    } catch {}
    sqlErrorLensListeners.forEach((fn) => fn());
  }, []);

  return [enabled, toggle];
}

export interface SqlEditorHandle {
  getExecutableSql: () => { sql: string; isSelection: boolean };
  insertText: (text: string) => void;
}

interface SqlEditorPaneProps {
  value: string;
  onChange: (val: string) => void;
  selectedDb: DatabaseId;
  liveSchema: LiveTableInfo[];
  darkMode: boolean;
  onExecute: () => void;
  onSaveDb: () => void;
  onCursorChange: (pos: { line: number; col: number }) => void;
  activeExerciseId: string | null;
  runtimeMessages?: ConsoleMessage[];
  paperExamMode?: boolean;
}

const lightHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#2563EB', fontWeight: '600' },
  { tag: tags.operatorKeyword, color: '#2563EB', fontWeight: '600' },
  { tag: tags.typeName, color: '#0F766E' },
  { tag: tags.standard(tags.name), color: '#7C3AED' },
  { tag: tags.string, color: '#B91C1C' },
  { tag: tags.comment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.lineComment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.blockComment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.number, color: '#047857' },
  { tag: tags.operator, color: '#4B5563' },
]);

const darkHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#60A5FA', fontWeight: '600' },
  { tag: tags.operatorKeyword, color: '#60A5FA', fontWeight: '600' },
  { tag: tags.typeName, color: '#2DD4BF' },
  { tag: tags.string, color: '#FCA5A5' },
  { tag: tags.comment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.lineComment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.blockComment, color: '#6B7280', fontStyle: 'italic' },
  { tag: tags.number, color: '#6EE7B7' },
  { tag: tags.operator, color: '#D1D5DB' },
]);

const lightEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#FFFFFF',
      color: '#111827',
    },
    '.cm-gutters': {
      backgroundColor: '#F8F9FA',
      color: '#6B7280',
      borderRight: '1px solid #E5E7EB',
    },
    '.cm-activeLine': {
      backgroundColor: '#F8FAFC',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#EFF6FF',
    },
    '.cm-selectionBackground, ::selection': {
      backgroundColor: '#DBEAFE !important',
    },
  },
  { dark: false }
);

const darkEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#0B0D10',
      color: '#F3F4F6',
    },
    '.cm-gutters': {
      backgroundColor: '#14171D',
      color: '#6B7280',
      borderRight: '1px solid #242933',
    },
    '.cm-activeLine': {
      backgroundColor: '#14171D',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#172033',
    },
    '.cm-cursor': {
      borderLeftColor: '#F3F4F6',
    },
  },
  { dark: true }
);

export const SqlEditorPane = forwardRef<SqlEditorHandle, SqlEditorPaneProps>(
  (
    {
      value,
      onChange,
      selectedDb,
      liveSchema,
      darkMode,
      onExecute,
      onSaveDb,
      onCursorChange,
      activeExerciseId,
      runtimeMessages,
      paperExamMode = false,
    },
    ref
  ) => {
    const viewRef = useRef<EditorView | null>(null);
    const executeRef = useRef(onExecute);
    const saveRef = useRef(onSaveDb);

    useEffect(() => {
      executeRef.current = onExecute;
    }, [onExecute]);

    useEffect(() => {
      saveRef.current = onSaveDb;
    }, [onSaveDb]);

    useImperativeHandle(ref, () => ({
      getExecutableSql: () => {
        const view = viewRef.current;
        if (!view) return { sql: value, isSelection: false };
        const sel = view.state.selection.main;
        if (!sel.empty) {
          return {
            sql: view.state.sliceDoc(sel.from, sel.to),
            isSelection: true,
          };
        }
        return {
          sql: view.state.doc.toString(),
          isSelection: false,
        };
      },
      insertText: (token: string) => {
        const view = viewRef.current;
        if (!view) {
          onChange(value + (value.endsWith(' ') || value === '' ? '' : ' ') + token);
          return;
        }
        const sel = view.state.selection.main;
        view.dispatch({
          changes: { from: sel.from, to: sel.to, insert: token },
          selection: { anchor: sel.from + token.length },
        });
        view.focus();
      },
    }));

    const schemaDict = useMemo(() => {
      const dict: Record<string, string[]> = {};
      for (const tbl of liveSchema) {
        dict[tbl.name] = tbl.columns.map((c) => c.name);
      }
      return dict;
    }, [liveSchema]);

    const [errorLensEnabled, toggleErrorLens] = useSqlErrorLensPreference();
    const [diagMeta, setDiagMeta] = useState<{
      errorCount: number;
      warningCount: number;
      firstFrom: number | null;
    }>({ errorCount: 0, warningCount: 0, firstFrom: null });

    const liveSchemaRef = useRef(liveSchema);
    liveSchemaRef.current = liveSchema;
    const selectedDbRef = useRef(selectedDb);
    selectedDbRef.current = selectedDb;
    const runtimeMessagesRef = useRef<ConsoleMessage[]>(runtimeMessages ?? []);
    runtimeMessagesRef.current = runtimeMessages ?? [];
    const runtimeActiveRef = useRef(false);
    const dbRef = useRef<Database | null>(null);

    useEffect(() => {
      let cancelled = false;
      dbRef.current = null;
      getActiveDatabase(selectedDb)
        .then((db) => {
          if (cancelled) return;
          dbRef.current = db;
          if (viewRef.current) {
            forceLinting(viewRef.current);
          }
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }, [selectedDb, liveSchema]);

    useEffect(() => {
      runtimeActiveRef.current = Boolean(runtimeMessages && runtimeMessages.length > 0);
      if (viewRef.current) {
        forceLinting(viewRef.current);
      }
    }, [runtimeMessages]);

    useEffect(() => {
      if (viewRef.current) {
        forceLinting(viewRef.current);
      }
    }, [liveSchema, selectedDb]);

    const sqlLinterExtension = useMemo(
      () =>
        linter(
          (view): Diagnostic[] => {
            viewRef.current = view;
            const docText = view.state.doc.toString();
            const docLen = docText.length;
            const liveDiags = analyzeTSqlSyntax(
              docText,
              liveSchemaRef.current,
              dbRef.current,
              selectedDbRef.current
            );
            const runtimeDiags = runtimeActiveRef.current
              ? extractRuntimeDiagnosticsFromMessages(
                  runtimeMessagesRef.current,
                  docText
                )
              : [];

            const seenKey = new Set(
              liveDiags.map((d) => `${d.line}:${d.message.toLowerCase()}`)
            );
            const merged = [...liveDiags];
            for (const rt of runtimeDiags) {
              const key = `${rt.line}:${rt.message.toLowerCase()}`;
              if (!seenKey.has(key)) {
                seenKey.add(key);
                merged.push(rt);
              }
            }

            const cmDiags: Diagnostic[] = merged.map((d) => {
              const from = Math.max(0, Math.min(docLen, d.from));
              const to = Math.max(from, Math.min(docLen, d.to));
              return {
                from,
                to,
                severity: d.severity,
                source: d.source,
                message: d.message,
              };
            });

            const errorCount = cmDiags.filter((d) => d.severity === 'error').length;
            const warningCount = cmDiags.filter((d) => d.severity === 'warning').length;
            const firstTarget =
              cmDiags.find((d) => d.severity === 'error') ?? cmDiags[0] ?? null;
            const firstFrom = firstTarget ? firstTarget.from : null;

            setDiagMeta((prev) =>
              prev.errorCount === errorCount &&
              prev.warningCount === warningCount &&
              prev.firstFrom === firstFrom
                ? prev
                : { errorCount, warningCount, firstFrom }
            );

            return cmDiags;
          },
          { delay: 140 }
        ),
      []
    );

    const extensions = useMemo(() => {
      const base = [
        sql({
          dialect: TSQL_MSSQL_DIALECT,
          schema: paperExamMode ? undefined : schemaDict,
          upperCaseKeywords: true,
        }),
        darkMode ? darkEditorTheme : lightEditorTheme,
        syntaxHighlighting(darkMode ? darkHighlight : lightHighlight),
      ];

      if (!paperExamMode) {
        base.push(
          lintGutter(),
          sqlLinterExtension,
          createSqlErrorLensExtension(darkMode, errorLensEnabled)
        );
      }

      base.push(
        Prec.highest(
          keymap.of([
            {
              key: 'F5',
              run: () => {
                executeRef.current();
                return true;
              },
            },
            {
              key: 'Mod-Enter',
              run: () => {
                executeRef.current();
                return true;
              },
            },
            {
              key: 'Mod-s',
              run: () => {
                saveRef.current();
                return true;
              },
            },
          ])
        )
      );

      return base;
    }, [schemaDict, darkMode, sqlLinterExtension, errorLensEnabled, paperExamMode]);

    const handleJumpToFirstDiagnostic = useCallback(() => {
      const view = viewRef.current;
      if (!view || diagMeta.firstFrom === null) return;
      const targetPos = Math.max(0, Math.min(view.state.doc.length, diagMeta.firstFrom));
      view.dispatch({
        selection: { anchor: targetPos },
        scrollIntoView: true,
      });
      view.focus();
    }, [diagMeta.firstFrom]);

    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#FFFFFF] dark:bg-[#0B0D10] overflow-hidden">
        <div className="h-[30px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between gap-2 pr-2 select-none overflow-hidden">
          <div className="h-full px-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border-r border-[#E5E7EB] dark:border-[#242933] border-t-2 border-t-[#2563EB] flex items-center gap-1.5 text-[12px] font-mono text-[#111827] dark:text-[#F3F4F6] min-w-0">
            <FileCode2 className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
            <span className="truncate">
              {activeExerciseId ? `${activeExerciseId}.sql` : 'TruyVan.sql'} · {selectedDb}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {paperExamMode ? (
              <span className="h-[20px] px-2 rounded-[5px] border border-[#2563EB]/40 bg-[#2563EB]/10 text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] inline-flex items-center">
                Thi viết tay · Đã tắt gợi ý &amp; báo lỗi
              </span>
            ) : (
              <>
                {(diagMeta.errorCount > 0 || diagMeta.warningCount > 0) && (
                  <button
                    type="button"
                    onClick={handleJumpToFirstDiagnostic}
                    title="Nhảy tới dòng lỗi đầu tiên"
                    className={`h-[20px] px-2 rounded-[5px] border text-[11px] font-mono inline-flex items-center gap-1 cursor-pointer transition-colors ${
                      diagMeta.errorCount > 0
                        ? 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:border-[#F87171]/40 dark:bg-[#EF4444]/15 dark:text-[#FCA5A5] hover:bg-[#DC2626]/20'
                        : 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309] dark:border-[#FBBF24]/40 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D] hover:bg-[#D97706]/20'
                    }`}
                  >
                    {diagMeta.errorCount > 0 ? (
                      <AlertCircle className="w-[11px] h-[11px]" />
                    ) : (
                      <AlertTriangle className="w-[11px] h-[11px]" />
                    )}
                    <span>
                      {diagMeta.errorCount > 0
                        ? `${diagMeta.errorCount} lỗi`
                        : `${diagMeta.warningCount} cảnh báo`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleErrorLens}
                  title="Bật/tắt Error Lens (hiển thị lỗi ngay trên dòng SQL)"
                  className={`h-[20px] px-2 rounded-[5px] border text-[11px] font-sans inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    errorLensEnabled
                      ? 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:border-[#F87171]/40 dark:bg-[#EF4444]/15 dark:text-[#FCA5A5]'
                      : 'border-[#E5E7EB] dark:border-[#242933] bg-transparent text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {errorLensEnabled ? (
                    <Eye className="w-[11px] h-[11px]" />
                  ) : (
                    <EyeOff className="w-[11px] h-[11px]" />
                  )}
                  <span>Error Lens</span>
                </button>
              </>
            )}

            <button
              onClick={() => {
                runtimeActiveRef.current = false;
                onChange('');
              }}
              title="Xóa nội dung"
              className="p-1 rounded-[6px] hover:bg-[#E5E7EB] dark:hover:bg-[#1F242D] text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#DC2626]"
            >
              <Trash2 className="w-[13px] h-[13px]" />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden">
          <CodeMirror
            value={value}
            height="100%"
            extensions={extensions}
            theme={darkMode ? 'dark' : 'light'}
            onChange={(val) => {
              runtimeActiveRef.current = false;
              onChange(val);
            }}
            onCreateEditor={(view) => {
              viewRef.current = view;
            }}
            onUpdate={(vu) => {
              if (vu.selectionSet || vu.docChanged) {
                const head = vu.state.selection.main.head;
                const line = vu.state.doc.lineAt(head);
                onCursorChange({
                  line: line.number,
                  col: head - line.from + 1,
                });
              }
            }}
            className="h-full font-mono"
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              highlightActiveLine: true,
              foldGutter: true,
              autocompletion: !paperExamMode,
              bracketMatching: true,
              closeBrackets: true,
              indentOnInput: true,
            }}
          />
        </div>
      </div>
    );
  }
);

SqlEditorPane.displayName = 'SqlEditorPane';
