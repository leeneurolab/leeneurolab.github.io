#!/usr/bin/env node
/**
 * Lists unfinished content before launch:
 *   - content files with `placeholder: true`
 *   - "[Placeholder]" text inside content
 *   - `null` fields in src/config/contact.ts
 *   - missing hero image in src/config/site.ts
 *
 * Usage: npm run check:placeholders
 * Exits with code 1 if anything is found (useful in CI before launch).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const found = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (!name.startsWith('_') && /\.(md|ya?ml)$/.test(name)) check(p);
  }
}

function check(file) {
  const text = readFileSync(file, 'utf8');
  const rel = relative(root, file);
  if (/^placeholder:\s*true/m.test(text)) {
    const note = text.match(/^placeholderNote:\s*(.+)$/m)?.[1];
    found.push(`${rel}  — placeholder: true${note ? ` (${note})` : ''}`);
  } else if (/\[Placeholder\]/i.test(text)) {
    found.push(`${rel}  — contains [Placeholder] text`);
  }
}

walk(join(root, 'src/content'));

const contact = readFileSync(join(root, 'src/config/contact.ts'), 'utf8');
const contactBody = contact.slice(contact.indexOf('export const contact'));
for (const m of contactBody.matchAll(/^\s*(\w+):\s*null,/gm)) {
  // Optional fields (profile links, phone, map, office, directions) are not required for launch.
  // office, directions and mapUrl are not shown anywhere since the Contact page was removed.
  if (['googleScholar', 'orcid', 'github', 'x', 'linkedin', 'phone', 'mapUrl', 'office', 'directions'].includes(m[1])) continue;
  found.push(`src/config/contact.ts  — ${m[1]} is not set`);
}

const site = readFileSync(join(root, 'src/config/site.ts'), 'utf8');
if (/hero:\s*{\s*image:\s*null/.test(site)) found.push('src/config/site.ts  — hero.image is not set');

if (found.length === 0) {
  console.log('No placeholders found.');
} else {
  console.log(`${found.length} placeholder item(s) to finish before launch:\n`);
  for (const f of found) console.log(`  • ${f}`);
  process.exitCode = 1;
}
