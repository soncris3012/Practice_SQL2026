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
  userLabel: string;
  activeExerciseId: string | null;
}

// SSMS Classic Light exact syntax palette (Blue keywords, Red strings, Green comments)
const ssmsLightHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#0000FF', fontWeight: '600' },
  { tag: tags.operatorKeyword, color: '#0000FF', fontWeight: '600' },
  { tag: tags.typeName, color: '#0000FF' },
  { tag: tags.standard(tags.name), color: '#FF00FF' },
  { tag: tags.string, color: '#A31515' },
  { tag: tags.comment, color: '#008000', fontStyle: 'italic' },
  { tag: tags.lineComment, color: '#008000', fontStyle: 'italic' },
  { tag: tags.blockComment, color: '#008000', fontStyle: 'italic' },
  { tag: tags.number, color: '#098658' },
  { tag: tags.operator, color: '#797979' },
]);

// Azure Data Studio Dark exact syntax palette
const adsDarkHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#569CD6', fontWeight: '600' },
  { tag: tags.operatorKeyword, color: '#569CD6', fontWeight: '600' },
  { tag: tags.typeName, color: '#4EC9B0' },
  { tag: tags.string, color: '#CE9178' },
  { tag: tags.comment, color: '#6A9955', fontStyle: 'italic' },
  { tag: tags.lineComment, color: '#6A9955', fontStyle: 'italic' },
  { tag: tags.blockComment, color: '#6A9955', fontStyle: 'italic' },
  { tag: tags.number, color: '#B5CEA8' },
  { tag: tags.operator, color: '#D4D4D4' },
]);

const ssmsLightEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#FFFFFF',
      color: '#1E1E1E',
    },
    '.cm-gutters': {
      backgroundColor: '#F3F3F3',
      color: '#6E7681',
      borderRight: '1px solid #D4D4D4',
    },
    '.cm-activeLine': {
      backgroundColor: '#F0F6FC',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#E5EBF1',
    },
    '.cm-selectionBackground, ::selection': {
      backgroundColor: '#ADD6FF !important',
    },
  },
  { dark: false }
);

const adsDarkEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#1E1E1E',
      color: '#D4D4D4',
    },
    '.cm-gutters': {
      backgroundColor: '#252526',
      color: '#858585',
      borderRight: '1px solid #3C3C3C',
    },
    '.cm-activeLine': {
      backgroundColor: '#2A2D2E',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#2D2D30',
    },
    '.cm-cursor': {
      borderLeftColor: '#AEAFAD',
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
      userLabel,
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

    // Build live MSSQL schema dictionary for autocomplete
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
        darkMode ? adsDarkEditorTheme : ssmsLightEditorTheme,
        syntaxHighlighting(darkMode ? adsDarkHighlight : ssmsLightHighlight),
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
      <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-[#1E1E1E] overflow-hidden">
        {/* SSMS Document Query Tab Strip */}
        <div className="h-[26px] shrink-0 bg-[#EAEAEA] dark:bg-[#2D2D30] border-b border-[#CCCCCC] dark:border-[#3C3C3C] flex items-center justify-between gap-2 pr-2 select-none overflow-hidden">
          <div className="h-full px-3 bg-white dark:bg-[#1E1E1E] border-r border-[#CCCCCC] dark:border-[#3C3C3C] border-t-2 border-t-[#D7BA7D] flex items-center gap-1.5 text-[11px] font-sql text-[#1E1E1E] dark:text-[#D4D4D4] min-w-0 overflow-hidden">
            <FileCode2 className="w-[12px] h-[12px] shrink-0 text-[#0078D4] dark:text-[#4FC1FF]" />
            <span className="truncate whitespace-nowrap">
              {activeExerciseId ? `${activeExerciseId}.sql` : 'SQLQuery1.sql'} -{' '}
              LOCALHOST\SQLEXPRESS.{selectedDb} ({userLabel})
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#5A5A5A] dark:text-[#9D9D9D] shrink-0">
            <span className="hidden md:inline font-sql text-[10px]">
              Bôi đen đoạn lệnh để chỉ chạy vùng chọn
            </span>
            <button
              onClick={() => onChange('')}
              title="Xóa trắng trình soạn thảo"
              className="p-1 rounded-[2px] hover:bg-[#DCDCDC] dark:hover:bg-[#3C3C3C] text-[#5A5A5A] dark:text-[#9D9D9D] hover:text-[#D32F2F]"
            >
              <Trash2 className="w-[12px] h-[12px]" />
            </button>
          </div>
        </div>

        {/* CodeMirror 6 Editor Surface */}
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
            className="h-full font-sql"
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
