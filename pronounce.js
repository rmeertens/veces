// Spanish pronunciation using the browser's Web Speech API.
// Provides 🔊 (normal) and 🐢 (slow) buttons, click-to-speak toggle, and
// sequential speakAll() for reading graded stories aloud.
(function (global) {
  'use strict';

  const synth = 'speechSynthesis' in global ? global.speechSynthesis : null;
  const AUTO_KEY = 'veces-speak-on-click';
  const VOICE_KEY = 'veces-voice-uri';

  function voiceScore(v) {
    const n = v.name || '';
    let score = 0;
    if (/natural|neural/i.test(n)) score += 50;
    if (/premium/i.test(n)) score += 45;
    if (/enhanced|siri/i.test(n)) score += 35;
    if (/google/i.test(n)) score += 25;
    if (/online/i.test(n)) score += 10;
    if (!v.localService) score += 5;
    if (/^es[-_]ES$/i.test(v.lang)) score += 4;
    else if (/^es[-_](MX|US|419|AR|CO)/i.test(v.lang)) score += 3;
    if (/compact|espeak/i.test(n)) score -= 20;
    return score;
  }

  function spanishVoices() {
    if (!synth) return [];
    return synth.getVoices()
      .filter(v => /^es\b|^es[-_]/i.test(v.lang))
      .sort((a, b) => voiceScore(b) - voiceScore(a));
  }

  function chosenVoice() {
    const voices = spanishVoices();
    let want = '';
    try { want = localStorage.getItem(VOICE_KEY) || ''; } catch { /* ignore */ }
    return voices.find(v => v.voiceURI === want) || voices[0] || null;
  }

  let current = null;
  let sequence = null;

  function utterance(text, slow) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    const voice = chosenVoice();
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    }
    u.rate = slow ? 0.62 : 0.95;
    return u;
  }

  const clean = text => String(text || '').replace(/[_~]/g, '').trim();

  function endSequence(finished) {
    const run = sequence;
    if (!run) return;
    sequence = null;
    if (run.onDone) run.onDone(finished);
  }

  function speak(text, slow) {
    if (!synth) return;
    text = clean(text);
    if (!text) return;
    endSequence(false);
    try {
      synth.cancel();
      const u = utterance(text, slow);
      current = u;
      setTimeout(() => {
        if (current === u) synth.speak(u);
      }, 50);
    } catch { /* speech unavailable */ }
  }

  function speakAll(texts, opts) {
    const o = opts || {};
    if (!synth) return;
    stop();
    const run = {
      texts: texts.map(clean),
      i: -1,
      slow: !!o.slow,
      onStart: o.onStart,
      onDone: o.onDone,
    };
    sequence = run;
    const next = () => {
      if (sequence !== run) return;
      run.i++;
      while (run.i < run.texts.length && !run.texts[run.i]) run.i++;
      if (run.i >= run.texts.length) {
        endSequence(true);
        return;
      }
      if (run.onStart) run.onStart(run.i);
      try {
        const u = utterance(run.texts[run.i], run.slow);
        u.onend = next;
        u.onerror = () => { if (sequence === run) endSequence(false); };
        current = u;
        synth.speak(u);
      } catch {
        endSequence(false);
      }
    };
    setTimeout(next, 50);
  }

  function stop() {
    endSequence(false);
    current = null;
    try { if (synth) synth.cancel(); } catch { /* ignore */ }
  }

  function isAutoSpeak() {
    try { return localStorage.getItem(AUTO_KEY) === '1'; } catch { return false; }
  }

  function setAutoSpeak(on) {
    try { localStorage.setItem(AUTO_KEY, on ? '1' : '0'); } catch { /* ignore */ }
  }

  function onClick(text) {
    if (isAutoSpeak()) speak(text, false);
  }

  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  const SPEAKER_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>'
    + '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

  function buttonsHtml(text, extraClass) {
    if (!synth || !text) return '';
    const cls = extraClass ? `pronounce-btns ${extraClass}` : 'pronounce-btns';
    const t = esc(text);
    return `<span class="${cls}">`
      + `<button type="button" class="pronounce-btn" data-speak="${t}" title="Listen in Spanish" aria-label="Listen">${SPEAKER_SVG}</button>`
      + `<button type="button" class="pronounce-btn pronounce-btn-slow" data-speak="${t}" data-slow="1" title="Listen slowly" aria-label="Listen slowly">0.6×</button>`
      + `</span>`;
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest && e.target.closest('.pronounce-btn[data-speak]');
      if (!btn) return;
      e.stopPropagation();
      e.preventDefault();
      speak(btn.dataset.speak, btn.dataset.slow === '1');
    });

    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('[data-speak-toggle]').forEach((btn) => {
        const sync = () => {
          const on = isAutoSpeak();
          btn.classList.toggle('active', on);
          btn.setAttribute('aria-pressed', String(on));
        };
        sync();
        btn.addEventListener('click', () => {
          setAutoSpeak(!isAutoSpeak());
          sync();
        });
      });
    });
  }

  global.Pronounce = {
    supported: !!synth,
    speak,
    speakAll,
    stop,
    onClick,
    buttonsHtml,
    isAutoSpeak,
    setAutoSpeak,
    spanishVoices,
  };
})(typeof window !== 'undefined' ? window : globalThis);
