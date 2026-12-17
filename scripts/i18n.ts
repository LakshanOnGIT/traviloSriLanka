// Translation report. Run with `npm run i18n` (npx tsx scripts/i18n.ts).
//   (no flag)  per language: English strings in the code with no translation, and unused translations
//   --todo     also write lib/i18n/todo/<locale>.json with the missing strings, to be translated
//   --merge    move the translated lib/i18n/todo/<locale>.json entries into lib/i18n/messages/
//   --prune    remove translations the code no longer uses
//   --strict   exit 1 when anything is missing
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { collectCatalog } from '../lib/i18n/catalog';
import { OTHER_LOCALES } from '../lib/i18n/config';
import { PLURAL_FORMS } from '../lib/i18n/translate';

const ROOT = process.cwd();
const MSG = (l: string) => join(ROOT, 'lib/i18n/messages', `${l}.json`);
const TODO = (l: string) => join(ROOT, 'lib/i18n/todo', `${l}.json`);
const PLURAL_HINT = 'PLURAL:';

const read = (p: string): Record<string, string> => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {});
const write = (p: string, obj: object) => writeFileSync(p, `${JSON.stringify(obj, null, 2)}\n`);
const sorted = (obj: Record<string, string>) => Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b)));
const args = new Set(process.argv.slice(2));

const { strings, plurals } = collectCatalog(ROOT);
console.log(`${strings.size} English strings in the code (${plurals.size} plural).`);

let missingTotal = 0;
for (const l of OTHER_LOCALES) {
  let messages = read(MSG(l));
  if (args.has('--merge')) {
    const todo = read(TODO(l));
    const done = Object.fromEntries(Object.entries(todo).filter(([, v]) => v.trim() && !v.startsWith(PLURAL_HINT)));
    messages = { ...messages, ...done };
    write(MSG(l), sorted(messages));
    if (existsSync(TODO(l))) rmSync(TODO(l));
    console.log(`${l}: merged ${Object.keys(done).length}`);
  }
  const unused = Object.keys(messages).filter((k) => !strings.has(k));
  if (args.has('--prune') && unused.length) {
    for (const k of unused) delete messages[k];
    write(MSG(l), sorted(messages));
  }
  const missing = [...strings.keys()].filter((k) => !messages[k]?.trim());
  missingTotal += missing.length;
  console.log(`${l}: ${missing.length} missing, ${args.has('--prune') ? 0 : unused.length} unused`);
  if (args.has('--todo') && missing.length) {
    mkdirSync(join(ROOT, 'lib/i18n/todo'), { recursive: true });
    const forms = PLURAL_FORMS[l].join(' | ');
    write(TODO(l), Object.fromEntries(missing.map((k) => [k, plurals.has(k) ? `${PLURAL_HINT} ${forms}` : ''])));
  }
}
process.exit(missingTotal && args.has('--strict') ? 1 : 0);
