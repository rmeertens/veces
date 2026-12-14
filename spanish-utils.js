// Spanish text normalization, accent-aware grading, and on-screen accent bar.
(function (global) {
  'use strict';

  const ACCENT_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];

  function normalizeBase(str) {
    return String(str || '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[¿¡.,!?;:"'()—–\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripAccents(str) {
    // Preserve ñ as n only when stripping all diacritics for loose comparison
    return normalizeBase(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .normalize('NFC');
  }

  // Compare a typed Spanish answer against one or more accepted answers.
  // Returns { ok, exact, accentWarning, matched }
  function checkAnswer(typed, expectedList, opts) {
    const strict = !!(opts && opts.strictAccents);
    const list = Array.isArray(expectedList) ? expectedList : [expectedList];
    const tNorm = normalizeBase(typed);
    const tPlain = stripAccents(typed);

    for (const ans of list) {
      if (tNorm === normalizeBase(ans)) {
        return { ok: true, exact: true, accentWarning: false, matched: ans };
      }
    }
    for (const ans of list) {
      if (tPlain === stripAccents(ans)) {
        return {
          ok: !strict,
          exact: false,
          accentWarning: true,
          matched: ans,
        };
      }
    }
    return { ok: false, exact: false, accentWarning: false, matched: list[0] };
  }

  // Inserts a character at the input's cursor position and keeps focus.
  function insertAtCursor(input, ch) {
    if (!input || input.disabled) return;
    const start = input.selectionStart != null ? input.selectionStart : input.value.length;
    const end = input.selectionEnd != null ? input.selectionEnd : input.value.length;
    const before = input.value.slice(0, start);
    const after = input.value.slice(end);
    input.value = before + ch + after;
    const pos = start + ch.length;
    input.setSelectionRange(pos, pos);
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Attaches a compact row of Spanish accent buttons under an input element.
  function attachAccentBar(input, container) {
    if (!input || input.dataset.accentBar) return null;
    input.dataset.accentBar = 'on';
    const bar = document.createElement('div');
    bar.className = 'accent-bar';
    bar.setAttribute('aria-label', 'Insert Spanish character');
    for (const ch of ACCENT_CHARS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'accent-key';
      btn.textContent = ch;
      btn.tabIndex = -1;
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => insertAtCursor(input, ch));
      bar.appendChild(btn);
    }
    if (container) container.appendChild(bar);
    else input.insertAdjacentElement('afterend', bar);
    return bar;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
    }[c]));
  }

  global.SpanishUtils = {
    ACCENT_CHARS,
    normalizeBase,
    stripAccents,
    checkAnswer,
    insertAtCursor,
    attachAccentBar,
    escapeHtml,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.SpanishUtils;
  }
})(typeof window !== 'undefined' ? window : globalThis);
