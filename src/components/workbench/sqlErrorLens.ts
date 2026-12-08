'use client';

import type { Extension, Range } from '@codemirror/state';
import { RangeSetBuilder } from '@codemirror/state';
import {
  Decoration,
  type DecorationSet,
  EditorView,
  ViewPlugin,
  type ViewUpdate,
  WidgetType,
} from '@codemirror/view';
import {
  forEachDiagnostic,
  setDiagnosticsEffect,
  type Diagnostic,
} from '@codemirror/lint';

interface LineDiagSummary {
  severity: 'error' | 'warning';
  message: string;
  targetFrom: number;
}

class ErrorLensInlineWidget extends WidgetType {
  constructor(
    private readonly severity: 'error' | 'warning',
    private readonly message: string,
    private readonly targetFrom: number
  ) {
    super();
  }

  eq(other: ErrorLensInlineWidget): boolean {
    return (
      other.severity === this.severity &&
      other.message === this.message &&
      other.targetFrom === this.targetFrom
    );
  }

  toDOM(view: EditorView): HTMLElement {
    const wrapper = document.createElement('span');
    wrapper.className = 'cm-error-lens-anchor';

    const pill = document.createElement('span');
    pill.className =
      this.severity === 'error'
        ? 'cm-error-lens-pill'
        : 'cm-warning-lens-pill';
    pill.textContent = `${this.severity === 'error' ? '✕' : '⚠'} ${this.message}`;
    pill.title = 'Nhấp để đưa con trỏ tới vị trí lỗi';

    pill.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const clampedPos = Math.max(0, Math.min(view.state.doc.length, this.targetFrom));
      view.dispatch({
        selection: { anchor: clampedPos },
        scrollIntoView: true,
      });
      view.focus();
    });

    wrapper.appendChild(pill);
    return wrapper;
  }

  ignoreEvent(event: Event): boolean {
    return event.type !== 'mousedown';
  }
}

function buildErrorLensDecorations(view: EditorView): DecorationSet {
  const doc = view.state.doc;
  const byLine = new Map<number, { diags: Diagnostic[]; fromPositions: number[] }>();

  forEachDiagnostic(view.state, (diag, from) => {
    const safePos = Math.max(0, Math.min(doc.length, from));
    const lineObj = doc.lineAt(safePos);
    const entry = byLine.get(lineObj.number);
    if (entry) {
      entry.diags.push(diag);
      entry.fromPositions.push(safePos);
    } else {
      byLine.set(lineObj.number, { diags: [diag], fromPositions: [safePos] });
    }
  });

  if (byLine.size === 0) {
    return Decoration.none;
  }

  const builder = new RangeSetBuilder<Decoration>();
  const sortedLines = Array.from(byLine.keys()).sort((a, b) => a - b);

  for (const lineNumber of sortedLines) {
    const group = byLine.get(lineNumber)!;
    const lineObj = doc.line(lineNumber);
    const indexed = group.diags.map((d, idx) => ({
      diag: d,
      pos: group.fromPositions[idx],
    }));

    indexed.sort((a, b) => {
      const rank = (s: Diagnostic['severity']) => (s === 'error' ? 0 : s === 'warning' ? 1 : 2);
      const diff = rank(a.diag.severity) - rank(b.diag.severity);
      return diff !== 0 ? diff : a.pos - b.pos;
    });

    const primary = indexed[0];
    const isError = primary.diag.severity === 'error';
    const summary: LineDiagSummary = {
      severity: isError ? 'error' : 'warning',
      message: '',
      targetFrom: primary.pos,
    };

    const uniqueMsgs = Array.from(
      new Set(
        indexed
          .map((item) => item.diag.message.replace(/\s+/g, ' ').trim())
          .filter(Boolean)
      )
    );
    if (uniqueMsgs.length === 0) continue;

    const joined = uniqueMsgs.join('  •  ');
    if (joined.length > 115) {
      summary.message =
        uniqueMsgs.length > 1
          ? `${uniqueMsgs[0].slice(0, 95)}${uniqueMsgs[0].length > 95 ? '...' : ''} (+${uniqueMsgs.length - 1})`
          : `${uniqueMsgs[0].slice(0, 112)}...`;
    } else {
      summary.message = joined;
    }

    // Line highlight decoration first (`startSide = -1`)
    const lineDec: Range<Decoration> = Decoration.line({
      attributes: {
        class: isError ? 'cm-error-lens-line' : 'cm-warning-lens-line',
      },
    }).range(lineObj.from);
    builder.add(lineDec.from, lineDec.to, lineDec.value);

    // Inline message widget at end of line (`side = 1`)
    const widgetDec: Range<Decoration> = Decoration.widget({
      widget: new ErrorLensInlineWidget(
        summary.severity,
        summary.message,
        summary.targetFrom
      ),
      side: 1,
    }).range(lineObj.to);
    builder.add(widgetDec.from, widgetDec.to, widgetDec.value);
  }

  return builder.finish();
}

const errorLensViewPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = buildErrorLensDecorations(view);
    }

    update(update: ViewUpdate) {
      const hasDiagEffect = update.transactions.some((tr) =>
        tr.effects.some((e) => e.is(setDiagnosticsEffect))
      );
      if (update.docChanged || hasDiagEffect || update.viewportChanged) {
        this.decorations = buildErrorLensDecorations(update.view);
      }
    }
  },
  {
    decorations: (plugin) => plugin.decorations,
  }
);

function buildErrorLensTheme(darkMode: boolean): Extension {
  return EditorView.theme(
    {
      '.cm-line.cm-error-lens-line': {
        backgroundColor: darkMode
          ? 'rgba(228, 84, 84, 0.14)'
          : 'rgba(220, 38, 38, 0.09)',
      },
      '.cm-line.cm-warning-lens-line': {
        backgroundColor: darkMode
          ? 'rgba(229, 160, 13, 0.12)'
          : 'rgba(217, 119, 6, 0.09)',
      },
      '.cm-error-lens-anchor': {
        display: 'inline-block',
        marginLeft: '2.2em',
        userSelect: 'none',
        verticalAlign: 'baseline',
      },
      '.cm-error-lens-pill': {
        display: 'inline',
        fontSize: '0.92em',
        fontStyle: 'italic',
        cursor: 'pointer',
        color: darkMode ? 'rgba(244, 113, 116, 0.92)' : 'rgba(185, 28, 28, 0.9)',
      },
      '.cm-warning-lens-pill': {
        display: 'inline',
        fontSize: '0.92em',
        fontStyle: 'italic',
        cursor: 'pointer',
        color: darkMode ? 'rgba(235, 179, 62, 0.92)' : 'rgba(180, 83, 9, 0.9)',
      },
      '.cm-lintRange-error': {
        backgroundImage: 'none',
        textDecoration: darkMode
          ? 'underline wavy #f87171 1.5px'
          : 'underline wavy #dc2626 1.5px',
        textUnderlineOffset: '2px',
      },
      '.cm-lintRange-warning': {
        backgroundImage: 'none',
        textDecoration: darkMode
          ? 'underline wavy #fbbf24 1.5px'
          : 'underline wavy #d97706 1.5px',
        textUnderlineOffset: '2px',
      },
    },
    { dark: darkMode }
  );
}

/**
 * CodeMirror 6 Error Lens extension: full-line tint + inline end-of-line diagnostic pill.
 */
export function createSqlErrorLensExtension(
  darkMode: boolean,
  enabled = true
): Extension {
  if (!enabled) {
    return [buildErrorLensTheme(darkMode)];
  }
  return [buildErrorLensTheme(darkMode), errorLensViewPlugin];
}
