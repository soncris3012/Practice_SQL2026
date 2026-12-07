'use client';

import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Normalize legacy ASCII/LaTeX math tokens into clean Unicode mathematical typography.
 * Intended strictly for UI prose, formulas, relational algebra, and normalization output
 * (never pass raw T-SQL code blocks to this helper).
 */
export function normalizeMathSymbols(input: string): string {
  if (!input) return '';

  return input
    // Relational algebra / LaTeX commands
    .replace(/\\sigma\b/g, 'σ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\rho\b/g, 'ρ')
    .replace(/\\theta\b/g, 'θ')
    .replace(/\\bowtie\b/g, '⋈')
    .replace(/\\times\b/g, '×')
    .replace(/\\div\b/g, '÷')
    .replace(/\\cup\b/g, '∪')
    .replace(/\\cap\b/g, '∩')
    .replace(/\\subseteq\b/g, '⊆')
    .replace(/\\subset\b/g, '⊂')
    .replace(/\\forall\b/g, '∀')
    .replace(/\\exists\b/g, '∃')
    .replace(/\\in\b/g, '∈')
    .replace(/\\neq\b/g, '≠')
    .replace(/\\leq\b/g, '≤')
    .replace(/\\geq\b/g, '≥')
    .replace(/\\Leftrightarrow\b/g, '⇔')
    .replace(/\\Rightarrow\b/g, '⇒')
    .replace(/\\rightarrow\b/g, '→')
    .replace(/\\vdash\b/g, '⊢')
    .replace(/\\models\b/g, '⊨')
    .replace(/\\equiv\b/g, '≡')
    .replace(/\\emptyset\b/g, '∅')
    .replace(/\\notin\b/g, '∉')
    // ASCII relational/logic operators
    .replace(/\|><\|/g, '⋈')
    .replace(/=\|></g, '⟕')
    .replace(/><\|=/g, '⟖')
    .replace(/=\|><\|=/g, '⟗')
    .replace(/<=>/g, '⇔')
    .replace(/!=>/g, '⇏')
    .replace(/=>/g, '⇒')
    .replace(/->/g, '→')
    // Unbraced Greek/relational subscripts like σ_P, π_A, π_MaNV, ⋈_θ, ℑ_F
    .replace(/([σπρ⋈⟕⟖⟗⋉⋊ℑ])_([A-Za-zÀ-ỹ0-9θ]+)(?!\{)/g, '$1_{$2}')
    // Standalone closure superscripts like X+, F+, K+, A+, (AC)+, (K')+
    .replace(
      /(^|[\s(=,:{])(\([A-Za-z0-9']+\)|[A-Z]\d?)\+(?=$|[\s,.;:)=≠⊆⊂∪∩∈\]])/g,
      '$1$2^{+}'
    );
}

/**
 * Scan matching closing brace index starting immediately after '{'.
 */
function findMatchingBrace(str: string, contentStart: number): number {
  let depth = 1;
  for (let i = contentStart; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Parse a normalized math string into React nodes supporting `_{...}` subscripts
 * and `^{...}` superscripts while preserving plain `{set}` braces untouched.
 */
function renderMathNodes(str: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let buffer = '';
  let idx = 0;
  let keyCounter = 0;

  const flushBuffer = () => {
    if (buffer) {
      nodes.push(buffer);
      buffer = '';
    }
  };

  while (idx < str.length) {
    const ch = str[idx];
    const next = str[idx + 1];

    if ((ch === '_' || ch === '^') && next === '{') {
      const closeIdx = findMatchingBrace(str, idx + 2);
      if (closeIdx !== -1) {
        flushBuffer();
        const inner = str.slice(idx + 2, closeIdx);
        const childNodes = renderMathNodes(inner, `${keyPrefix}-${keyCounter}`);
        if (ch === '_') {
          nodes.push(
            <sub
              key={`${keyPrefix}-sub-${keyCounter++}`}
              className="text-[0.78em] leading-none align-sub font-medium"
            >
              {childNodes}
            </sub>
          );
        } else {
          nodes.push(
            <sup
              key={`${keyPrefix}-sup-${keyCounter++}`}
              className="text-[0.75em] leading-none align-super font-semibold"
            >
              {childNodes}
            </sup>
          );
        }
        idx = closeIdx + 1;
        continue;
      }
    }

    // Handle concise unbraced exponent like 2^n
    if (ch === '^' && next && /[A-Za-z0-9+]/.test(next)) {
      flushBuffer();
      nodes.push(
        <sup
          key={`${keyPrefix}-supc-${keyCounter++}`}
          className="text-[0.75em] leading-none align-super font-semibold"
        >
          {next}
        </sup>
      );
      idx += 2;
      continue;
    }

    buffer += ch;
    idx++;
  }

  flushBuffer();
  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const normalized = normalizeMathSymbols(text);
  const content = renderMathNodes(normalized, 'm');

  if (className) {
    return <span className={className}>{content}</span>;
  }
  return <>{content}</>;
};
