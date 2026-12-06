// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcel Petrick
// Modified (C) 2026 PourLab 中文版 contributors: tests for the locale overlay.
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { detectLocale, getLocale, initI18n, list, normalize, setLocale, t } from '../src/i18n/index';
import { ZH } from '../src/i18n/zh';

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, '', '/');
  document.documentElement.lang = 'en';
  document.title = 'PourLab';
  document.body.innerHTML = '';
});

describe('normalize', () => {
  it('collapses whitespace and trims', () => {
    expect(normalize('  a\n   b\tc ')).toBe('a b c');
  });
});

describe('t', () => {
  it('returns the English source when the locale is English', () => {
    setLocale('en');
    expect(t('Answer so far')).toBe('Answer so far');
  });

  it('returns the Chinese overlay when the locale is Chinese', () => {
    setLocale('zh');
    expect(t('Answer so far')).toBe('目前的结果');
  });

  it('keeps the source spacing when no translation exists', () => {
    setLocale('zh');
    expect(t('untranslated trailing ', {})).toBe('untranslated trailing ');
  });

  it('falls back to the source for unknown strings', () => {
    setLocale('zh');
    expect(t('Some untranslated string')).toBe('Some untranslated string');
  });

  it('fills placeholders', () => {
    setLocale('zh');
    expect(t('Pour {ml} mL', { ml: 400 })).toBe('倒出 400 mL');
  });
});

describe('list', () => {
  it('uses the locale separator', () => {
    setLocale('en');
    expect(list(['a', 'b'])).toBe('a, b');
    setLocale('zh');
    expect(list(['a', 'b'])).toBe('a、b');
  });
});

describe('detectLocale', () => {
  it('prefers ?lang= and remembers it', () => {
    history.replaceState(null, '', '/?lang=zh');
    expect(detectLocale()).toBe('zh');
    expect(localStorage.getItem('pourlab.locale')).toBe('zh');
  });

  it('uses the stored locale next', () => {
    history.replaceState(null, '', '/');
    localStorage.setItem('pourlab.locale', 'zh');
    expect(detectLocale()).toBe('zh');
  });

  it('follows the browser language otherwise', () => {
    history.replaceState(null, '', '/');
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('zh-CN');
    expect(detectLocale()).toBe('zh');
  });

  it('defaults to English for other browsers', () => {
    history.replaceState(null, '', '/');
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
    expect(detectLocale()).toBe('en');
  });

  it('ignores an unsupported ?lang=', () => {
    history.replaceState(null, '', '/?lang=fr');
    expect(detectLocale()).toBe('en');
  });
});

describe('applyDom and setLocale', () => {
  it('translates text, aria labels, rich blocks and the title', () => {
    document.body.innerHTML = `
      <h2 data-i18n>Answer so far</h2>
      <p class="hint" data-i18n-rich="results.hint">Exploratory 2D model. Volumes are 2D-equivalent. <a href="#limits">Model limits</a>.</p>
      <canvas data-i18n-aria aria-label="Legend"></canvas>
    `;
    document.title = 'PourLab';
    setLocale('zh');
    expect(document.querySelector('h2')!.textContent).toBe('目前的结果');
    expect(document.querySelector('.hint')!.innerHTML).toContain('模型限制');
    expect(document.querySelector('canvas')!.getAttribute('aria-label')).toBe('图例');
    expect(document.documentElement.lang).toBe('zh-CN');
    expect(document.title).toContain('倒茶实验室');
  });

  it('restores English when switching back', () => {
    document.body.innerHTML = '<h2 data-i18n>Answer so far</h2>';
    setLocale('zh');
    setLocale('en');
    expect(document.querySelector('h2')!.textContent).toBe('Answer so far');
    expect(document.documentElement.lang).toBe('en');
  });

  it('dispatches a locale event and persists the choice', () => {
    const spy = vi.fn();
    document.addEventListener('pourlab:locale', spy);
    setLocale('zh');
    expect(spy).toHaveBeenCalled();
    expect(localStorage.getItem('pourlab.locale')).toBe('zh');
    expect(getLocale()).toBe('zh');
  });

  it('initI18n selects the environment locale and translates the page', () => {
    history.replaceState(null, '', '/?lang=zh');
    document.body.innerHTML = '<h1 data-i18n>PourLab</h1>';
    expect(initI18n()).toBe('zh');
    expect(document.querySelector('h1')!.textContent).toBe('倒茶实验室');
  });
});

describe('dictionary hygiene', () => {
  it('has no keys that collide after whitespace normalisation', () => {
    const keys = Object.keys(ZH).map(normalize);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('restores the English markup of rich blocks when switching back', () => {
    document.body.innerHTML =
      '<p class="hint" data-i18n-rich="results.hint">Exploratory 2D model. <a href="#limits">Model limits</a>.</p>';
    const p = document.querySelector('p')!;
    setLocale('zh');
    expect(p.innerHTML).toContain('模型限制');
    setLocale('en');
    expect(p.innerHTML).toContain('Model limits');
  });
});
