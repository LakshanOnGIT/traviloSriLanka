// Finds every English string the site translates: the first argument of t('…'), rich('…') and
// m('…'), and the plural form of plural(n, '…', '…'), in app/, components/ and lib/.
// Used by scripts/i18n.ts and lib/i18n/i18n.test.ts.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIRS = ['app', 'components', 'lib'];
// A '…', "…" or `…` literal (no ${} inside).
const LIT = /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\$])*`)/.source;
const CALL = new RegExp(String.raw`(?<![\w.$])(?:t|m|rich)\(\s*` + LIT + String.raw`\s*[,)]`, 'g');
// plural(count, 'one form', 'other form'): keyed by the other form.
const PLURAL = new RegExp(String.raw`(?<![\w.$])plural\(\s*[^,]+?,\s*` + LIT + String.raw`\s*,\s*` + LIT, 'g');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    // lib/i18n holds the machinery itself; its comments are examples, not site text.
    if (statSync(p).isDirectory()) return name === 'node_modules' || /lib[\\/]i18n$/.test(p) ? [] : files(p);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [p] : [];
  });
}

/** The string a JavaScript string literal stands for. */
function unquote(literal: string): string {
  return literal.slice(1, -1).replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|.)/g, (_, c: string) => {
    if (c[0] === 'u' && c.length > 1) return String.fromCodePoint(parseInt(c.replace(/[u{}]/g, ''), 16));
    return ({ n: '\n', t: '\t' } as Record<string, string>)[c] ?? c;
  });
}

export type Catalog = {
  /** English string -> files that use it. */
  strings: Map<string, string[]>;
  /** Strings used with plural(): their translation holds the forms separated by "|". */
  plurals: Set<string>;
};

export function collectCatalog(root: string): Catalog {
  const strings = new Map<string, string[]>();
  const plurals = new Set<string>();
  const add = (text: string, where: string) => {
    if (text.trim()) strings.set(text, [...new Set([...(strings.get(text) ?? []), where])]);
  };
  for (const dir of DIRS) {
    for (const file of files(join(root, dir))) {
      const src = readFileSync(file, 'utf8');
      const where = relative(root, file).replace(/\\/g, '/');
      for (const match of src.matchAll(CALL)) add(unquote(match[1]), where);
      for (const match of src.matchAll(PLURAL)) {
        const other = unquote(match[2]);
        plurals.add(other);
        add(other, where);
      }
    }
  }
  return { strings, plurals };
}

/** Placeholders such as {count} in a message. */
export const placeholders = (text: string) => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((x) => x[1]))].sort();

/** Tags such as <b>…</b> in a rich message. */
export const tags = (text: string) => [...text.matchAll(/<(\w+)>/g)].map((x) => x[1]).sort();
