// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcel Petrick
// Modified (C) 2026 PourLab 中文版 contributors: checks the Chinese overlay for gaps.
//
// Reports English UI strings that reach t() but have no Chinese entry, and Chinese entries that
// no longer match anything in the source. Run with `npx tsx scripts/check-i18n.ts`.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import * as ts from 'typescript';
import { ZH } from '../src/i18n/zh';

const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Keys the code asks for at runtime; dynamic arguments (variables) cannot be seen statically. */
function keysInSource(dir: string, out = new Set<string>()): Set<string> {
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.ts')) continue;
    const file = join(entry.parentPath ?? dir, entry.name);
    const text = readFileSync(file, 'utf8');
    const parsed = ts.createSourceFile(file, text, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TS);
    const walk = (node: ts.Node): void => {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === 't' &&
        node.arguments.length > 0
      ) {
        const arg = node.arguments[0];
        if (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg)) out.add(arg.text);
      }
      ts.forEachChild(node, walk);
    };
    walk(parsed);
  }
  return out;
}

/** Static text marked with data-i18n and the rich-block keys in index.html. */
function keysInHtml(file: string, out = new Set<string>()): Set<string> {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/data-i18n(?![-\w])[^>]*>\s*([^<]+?)\s*</g))
    out.add(m[1].replace(/&amp;/g, '&'));
  for (const m of html.matchAll(/data-i18n-rich="([^"]+)"/g)) out.add(m[1]);
  for (const m of html.matchAll(/aria-label="([^"]+)"\s+data-i18n-aria/g)) out.add(m[1]);
  for (const m of html.matchAll(/data-i18n-aria[^>]*aria-label="([^"]+)"/g)) out.add(m[1]);
  return out;
}

const sourceKeys = keysInSource('src');
const htmlKeys = keysInHtml('index.html');
const wanted = new Set([...sourceKeys, ...htmlKeys].map(normalize));

const table = new Map<string, string>();
const collisions: string[] = [];
for (const [key, value] of Object.entries(ZH)) {
  const k = normalize(key);
  if (table.has(k)) collisions.push(k);
  table.set(k, value);
}

const missing = [...wanted].filter((k) => !table.has(k));
const unused = [...table.keys()].filter(
  (k) => !wanted.has(k) && !/^(prompt|results|view3d|howto|footer)\./.test(k),
);

console.log(`source keys: ${wanted.size}, chinese entries: ${table.size}`);
if (collisions.length)
  console.log(`\ncollisions after normalisation (${collisions.length}):\n  ${collisions.join('\n  ')}`);
if (missing.length) console.log(`\nmissing Chinese entries (${missing.length}):\n  ${missing.join('\n  ')}`);
if (unused.length) console.log(`\nentries not found in source (${unused.length}):\n  ${unused.join('\n  ')}`);
if (!missing.length && !collisions.length) console.log('\nOK: every static t() key has a Chinese entry.');
process.exitCode = missing.length || collisions.length ? 1 : 0;
