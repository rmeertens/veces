// Character diff between a typed Spanish answer and the expected one,
// highlighting wrong, extra, or missing letters and accents.
(function (global) {
  'use strict';

  const IGNORED = /[\s¿¡.,!?;:"'()—–\-]/;

  function fold(ch) {
    return ch.normalize('NFC').toLowerCase();
  }

  function diff(typed, expected) {
    const a = Array.from(String(typed || '').normalize('NFC'));
    const b = Array.from(String(expected || '').normalize('NFC'));
    const ai = a.map((_, i) => i).filter(i => !IGNORED.test(a[i]));
    const bi = b.map((_, i) => i).filter(i => !IGNORED.test(b[i]));
    const ak = ai.map(i => fold(a[i]));
    const bk = bi.map(i => fold(b[i]));

    const n = ak.length;
    const m = bk.length;
    const lcs = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        lcs[i][j] = ak[i] === bk[j]
          ? lcs[i + 1][j + 1] + 1
          : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
      }
    }

    const typedSide = a.map(ch => ({ ch, ok: true }));
    const expectedSide = b.map(ch => ({ ch, ok: true }));
    ai.forEach(i => { typedSide[i].ok = false; });
    bi.forEach(j => { expectedSide[j].ok = false; });
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (ak[i] === bk[j]) {
        typedSide[ai[i]].ok = true;
        expectedSide[bi[j]].ok = true;
        i++;
        j++;
      } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
    return { typed: typedSide, expected: expectedSide, common: lcs[0][0] };
  }

  function closest(typed, answers) {
    const list = Array.isArray(answers) ? answers : [answers];
    let best = list[0];
    let bestScore = -Infinity;
    for (const ans of list) {
      const d = diff(typed, ans);
      const misses = d.typed.filter(c => !c.ok).length + d.expected.filter(c => !c.ok).length;
      if (-misses > bestScore) {
        bestScore = -misses;
        best = ans;
      }
    }
    return best;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function toHtml(side, cls) {
    let html = '';
    let run = '';
    let runOk = true;
    const flush = () => {
      if (!run) return;
      html += runOk ? escapeHtml(run) : `<span class="${cls}">${escapeHtml(run)}</span>`;
      run = '';
    };
    for (const { ch, ok } of side) {
      if (ok !== runOk) {
        flush();
        runOk = ok;
      }
      run += ch;
    }
    flush();
    return html;
  }

  global.AnswerDiff = { diff, closest, toHtml };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.AnswerDiff;
  }
})(typeof window !== 'undefined' ? window : globalThis);
