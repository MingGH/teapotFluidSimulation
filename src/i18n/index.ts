// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcel Petrick
// Modified (C) 2026 PourLab 中文版 contributors: added locale handling and Simplified Chinese overlay.
//
// Minimal gettext-style i18n: the English UI string is the lookup key, the Chinese overlay in
// `zh.ts` replaces it. A missing translation falls back to English, so the app is never blank.

import { ZH } from './zh';

export type Locale = 'en' | 'zh';

const STORAGE_KEY = 'pourlab.locale';
const LOCALES: readonly Locale[] = ['en', 'zh'];

let locale: Locale = 'en';

// Look dictionaries up by normalised key so `' - finished'` and `'- finished'` are the same entry.
let table: Record<string, string> | null = null;

/** Collapse whitespace so indented HTML text and TS literals share one key. */
export function normalize(source: string): string {
  return source.replace(/\s+/g, ' ').trim();
}

function storage(): Storage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

/** `?lang=` beats the stored choice, which beats the browser language. */
export function detectLocale(): Locale {
  const search = typeof location === 'undefined' ? '' : location.search;
  const asked = new URLSearchParams(search).get('lang');
  if (asked && LOCALES.includes(asked as Locale)) {
    try {
      storage()?.setItem(STORAGE_KEY, asked);
    } catch {
      /* private mode: keep the in-memory choice only */
    }
    return asked as Locale;
  }
  const stored = storage()?.getItem(STORAGE_KEY);
  if (stored && LOCALES.includes(stored as Locale)) return stored as Locale;
  const language = typeof navigator === 'undefined' ? '' : navigator.language;
  return language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function getLocale(): Locale {
  return locale;
}

function lookup(key: string): string | undefined {
  if (!table)
    table = Object.fromEntries(
      Object.entries(ZH).map(([source, text]) => [normalize(source), text]),
    );
  return table[key];
}

/** Translate an English source string, filling `{name}` placeholders when given. */
export function t(source: string, vars?: Record<string, string | number>): string {
  const key = normalize(source);
  const translated = locale === 'zh' ? lookup(key) : undefined;
  // Fall back to the original source (not the normalised key) so spacing survives.
  let out = translated ?? source;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) out = out.split(`{${name}}`).join(String(value));
  }
  return out;
}

/**
 * Translate the marked DOM in place.
 * - `data-i18n` marks plain-text blocks (no element children).
 * - `data-i18n-rich="key"` marks blocks with inline markup; `key` indexes an HTML string in `zh.ts`.
 */
export function applyDom(root: ParentNode = document): void {
  const doc = typeof document === 'undefined' ? undefined : document;
  if (doc) doc.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';

  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const source = el.dataset.i18nSource ?? normalize(el.textContent ?? '');
    el.dataset.i18nSource = source;
    el.textContent = t(source);
  }

  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n-aria]')) {
    const source = el.dataset.i18nAriaSource ?? el.getAttribute('aria-label') ?? '';
    el.dataset.i18nAriaSource = source;
    el.setAttribute('aria-label', t(source));
  }

  if (doc) doc.title = locale === 'zh' ? '倒茶实验室 · PourLab 中文版' : 'PourLab';

  if (locale !== 'zh') return;
  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n-rich]')) {
    const key = el.dataset.i18nRich;
    const html = key ? ZH[`${key}`] : undefined;
    if (html) el.innerHTML = html;
  }
}


/** Join list items with the separator that reads naturally in the current locale. */
export function list(items: string[]): string {
  return items.join(locale === 'zh' ? '、' : ', ');
}

/** Pick a locale, translate the page and tell listeners (the app re-renders its dynamic text). */
export function setLocale(next: Locale): void {
  locale = next;
  try {
    storage()?.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  applyDom();
  const doc = typeof document === 'undefined' ? undefined : document;
  if (doc) doc.dispatchEvent(new CustomEvent('pourlab:locale', { detail: next }));
}

/** Choose the locale from the environment and translate the static page before the app starts. */
export function initI18n(): Locale {
  locale = detectLocale();
  applyDom();
  return locale;
}
