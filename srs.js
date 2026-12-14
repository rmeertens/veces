// SM-2 Spaced Repetition engine, daily stats, settings, and personal flashcards
// for Veces. Everything persists in localStorage with zero login required.
(function (global) {
  'use strict';

  const SRS_KEY = 'veces_srs';
  const STATS_KEY = 'veces_stats';
  const SETTINGS_KEY = 'veces_settings';
  const DECK_KEY = 'veces_flashcards';

  function readJSON(key, fallback) {
    try {
      const raw = global.localStorage && global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage full or private mode */ }
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function yesterdayISO() {
    const d = new Date(Date.now() - 86400000);
    return d.toISOString().slice(0, 10);
  }

  function loadSRS() {
    return readJSON(SRS_KEY, {});
  }

  function saveSRS(data) {
    writeJSON(SRS_KEY, data);
  }

  function loadStats() {
    const defaults = {
      totalReviews: 0,
      totalCorrect: 0,
      streak: 0,
      lastStudyDate: null,
      todayReviews: 0,
      todayCorrect: 0,
    };
    const saved = { ...defaults, ...readJSON(STATS_KEY, {}) };
    const today = todayISO();
    if (saved.lastStudyDate !== today) {
      saved.todayReviews = 0;
      saved.todayCorrect = 0;
    }
    return saved;
  }

  function saveStats(stats) {
    writeJSON(STATS_KEY, stats);
  }

  function getCardState(srs, id) {
    return srs[id] || {
      easeFactor: 2.5,
      interval: 0,
      repetitions: 0,
      nextReview: 0,
    };
  }

  // grade: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
  function gradeCard(state, grade, now) {
    const ts = typeof now === 'number' ? now : Date.now();
    const next = { ...state };
    if (grade === 1) {
      next.repetitions = 0;
      next.interval = 0;
      next.nextReview = ts;
    } else if (grade === 2) {
      if (next.repetitions === 0) {
        next.interval = 1;
      } else {
        next.interval = Math.max(1, Math.round(next.interval * 1.2));
      }
      next.repetitions += 1;
      next.easeFactor = Math.max(1.3, Math.round((next.easeFactor - 0.15) * 100) / 100);
      next.nextReview = ts + next.interval * 86400000;
    } else {
      if (next.repetitions === 0) {
        next.interval = grade === 4 ? 3 : 1;
      } else if (next.repetitions === 1) {
        next.interval = grade === 4 ? 6 : 3;
      } else {
        const mult = grade === 3 ? next.easeFactor : next.easeFactor * 1.3;
        next.interval = Math.round(next.interval * mult);
      }
      next.repetitions += 1;
      const efDelta = 0.1 - (4 - grade) * (0.08 + (4 - grade) * 0.02);
      next.easeFactor = Math.max(1.3, Math.round((next.easeFactor + efDelta) * 100) / 100);
      next.nextReview = ts + next.interval * 86400000;
    }
    return next;
  }

  function isDue(state, now) {
    const ts = typeof now === 'number' ? now : Date.now();
    return ts >= (state.nextReview || 0);
  }

  function isLearned(state) {
    return (state.repetitions || 0) >= 1 && (state.interval || 0) >= 1;
  }

  let srsData = loadSRS();
  let statsData = loadStats();

  function recordReview(correct) {
    const today = todayISO();
    if (statsData.lastStudyDate !== today) {
      if (statsData.lastStudyDate === yesterdayISO()) {
        statsData.streak = (statsData.streak || 0) + 1;
      } else {
        statsData.streak = 1;
      }
      statsData.lastStudyDate = today;
      statsData.todayReviews = 0;
      statsData.todayCorrect = 0;
    }
    statsData.totalReviews += 1;
    statsData.todayReviews += 1;
    if (correct) {
      statsData.totalCorrect += 1;
      statsData.todayCorrect += 1;
    }
    saveStats(statsData);
  }

  function grade(id, gradeVal) {
    srsData = loadSRS();
    const prevSaved = srsData[id] ? { ...srsData[id] } : null;
    const prev = getCardState(srsData, id);
    const prevStats = { ...statsData };
    srsData[id] = gradeCard(prev, gradeVal);
    saveSRS(srsData);
    recordReview(gradeVal >= 2);
    return { id, prevSaved, prevStats };
  }

  function undo(token) {
    if (!token) return;
    srsData = loadSRS();
    if (token.prevSaved) srsData[token.id] = token.prevSaved;
    else delete srsData[token.id];
    saveSRS(srsData);
    if (token.prevStats) {
      statsData = token.prevStats;
      saveStats(statsData);
    }
  }

  function countDue(ids) {
    srsData = loadSRS();
    const now = Date.now();
    let due = 0;
    let learned = 0;
    for (const id of ids) {
      const st = srsData[id];
      if (!st || isDue(st, now)) due += 1;
      if (st && isLearned(st)) learned += 1;
    }
    return { due, learned, total: ids.length };
  }

  function nextIntervalLabel(id, gradeVal) {
    srsData = loadSRS();
    const prev = getCardState(srsData, id);
    const next = gradeCard(prev, gradeVal);
    if (next.interval === 0) return 'now';
    if (next.interval === 1) return '1d';
    if (next.interval < 30) return `${next.interval}d`;
    const mo = Math.round(next.interval / 30);
    return `${mo}mo`;
  }

  // ─── Settings ────────────────────────────────────────────────────────────────

  const DEFAULT_SETTINGS = {
    typingMode: true,
    includeVosotros: false,
    strictAccents: false,
    esToEn: false,
    showHint: true,
  };

  function loadSettings() {
    return { ...DEFAULT_SETTINGS, ...readJSON(SETTINGS_KEY, {}) };
  }

  function saveSettings(patch) {
    const merged = { ...loadSettings(), ...patch };
    writeJSON(SETTINGS_KEY, merged);
    return merged;
  }

  // ─── Personal Flashcards Deck ────────────────────────────────────────────────

  function loadDeck() {
    return readJSON(DECK_KEY, []);
  }

  function saveDeck(cards) {
    writeJSON(DECK_KEY, cards);
  }

  function hasInDeck(es) {
    const key = String(es || '').trim().toLowerCase();
    return loadDeck().some(c => c.es.trim().toLowerCase() === key);
  }

  function addToDeck(card) {
    const es = String(card.es || '').trim();
    const en = String(card.en || '').trim();
    if (!es || !en) return false;
    const deck = loadDeck();
    if (deck.some(c => c.es.trim().toLowerCase() === es.toLowerCase())) return false;
    deck.unshift({
      id: 'fc:' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      es,
      en,
      note: String(card.note || '').trim(),
      tag: String(card.tag || '').trim(),
      added: todayISO(),
    });
    saveDeck(deck);
    return true;
  }

  function removeFromDeck(id) {
    const deck = loadDeck().filter(c => c.id !== id);
    saveDeck(deck);
    srsData = loadSRS();
    delete srsData[id];
    saveSRS(srsData);
  }

  function resetAll() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(SRS_KEY);
        global.localStorage.removeItem(STATS_KEY);
      }
    } catch { /* ignore */ }
    srsData = {};
    statsData = loadStats();
  }

  global.VecesSRS = {
    getCardState,
    gradeCard,
    isDue,
    isLearned,
    grade,
    undo,
    countDue,
    nextIntervalLabel,
    loadSRS,
    loadStats,
    loadSettings,
    saveSettings,
    loadDeck,
    saveDeck,
    hasInDeck,
    addToDeck,
    removeFromDeck,
    resetAll,
    card: id => loadSRS()[id] || null,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesSRS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
