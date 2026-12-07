'use client';

import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useEffect,
} from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { MSSQL, sql } from '@codemirror/lang-sql';
import { EditorView, keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { FileCode2, Trash2 } from 'lucide-react';
import { DatabaseId, LiveTableInfo } from '@/types';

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

    const extensions = useMemo(
      () => [
        sql({
          dialect: MSSQL,
          schema: schemaDict,
          upperCaseKeywords: true,
        }),
        darkMode ? darkEditorTheme : lightEditorTheme,
        syntaxHighlighting(darkMode ? darkHighlight : lightHighlight),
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
        ),
      ],
      [schemaDict, darkMode]
    );

    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#FFFFFF] dark:bg-[#0B0D10] overflow-hidden">
        <div className="h-[30px] shrink-0 bg-[#F8F9FA] dark:bg-[#14171D] border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between gap-2 pr-2 select-none overflow-hidden">
          <div className="h-full px-3 bg-[#FFFFFF] dark:bg-[#0B0D10] border-r border-[#E5E7EB] dark:border-[#242933] border-t-2 border-t-[#2563EB] flex items-center gap-1.5 text-[12px] font-mono text-[#111827] dark:text-[#F3F4F6] min-w-0">
            <FileCode2 className="w-[13px] h-[13px] shrink-0 text-[#6B7280]" />
            <span className="truncate">
              {activeExerciseId ? `${activeExerciseId}.sql` : 'TruyVan.sql'} · {selectedDb}
            </span>
          </div>

          <button
            onClick={() => onChange('')}
            title="Xóa nội dung"
            className="p-1 rounded-[6px] hover:bg-[#E5E7EB] dark:hover:bg-[#1F242D] text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#DC2626]"
          >
            <Trash2 className="w-[13px] h-[13px]" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden">
          <CodeMirror
            value={value}
            height="100%"
            extensions={extensions}
            theme={darkMode ? 'dark' : 'light'}
            onChange={(val) => onChange(val)}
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
              autocompletion: true,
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
