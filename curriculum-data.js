// The Veces learning path: A1 → A2 → B1 → B2, split into ordered units.
// Each unit bundles can-do goals, grammar notes, a vocabulary set, a grammar
// quiz, translation sentences and links to a matching verb drill and story.
// Unit content lives in curriculum-a1/a2/b1/b2.js; this file assembles it and
// derives the vocab sets, sentences and grammar points other pages reuse.
(function (global) {
  'use strict';

  if (!global.VecesUnitsRaw && typeof require !== 'undefined') {
    require('./curriculum-a1.js');
    require('./curriculum-a2.js');
    require('./curriculum-b1.js');
    require('./curriculum-b2.js');
  }

  const LEVELS = [
    {
      id: 'A1', name: 'Beginner', title: 'Survive and introduce yourself',
      desc: 'Present tense only. You learn to introduce yourself, describe your family and routine, order food, and find your way around town.',
      outcome: 'You can handle simple, predictable exchanges if the other person speaks slowly.',
      focus: ['ser, estar, tener, ir', 'Regular present tense', 'gustar & stem-changers', 'ir a + infinitive', 'Reflexive routine verbs'],
    },
    {
      id: 'A2', name: 'Elementary', title: 'Talk about the past and get things done',
      desc: 'The big step: three past tenses. You learn to tell what happened, describe how things used to be, shop, see a doctor and make plans.',
      outcome: 'You can tell a simple story about your weekend, your childhood or a trip, and manage everyday errands.',
      focus: ['Preterite (regular & irregular)', 'Imperfect', 'Preterite vs imperfect', 'Object pronouns (lo, le, se lo)', 'Commands, present perfect & future plans'],
    },
    {
      id: 'B1', name: 'Intermediate', title: 'Give opinions, wishes and advice',
      desc: 'The subjunctive arrives. You learn to express hopes, doubts and feelings, speculate about the future, give instructions and link ideas.',
      outcome: 'You can deal with most travel situations, explain your opinions and describe experiences and plans in connected speech.',
      focus: ['Future & conditional', 'Present subjunctive', 'Indicative vs subjunctive', 'Formal & negative commands', 'Relative clauses, por vs para'],
    },
    {
      id: 'B2', name: 'Upper intermediate', title: 'Argue, hypothesise and sound natural',
      desc: 'Past subjunctives and nuance. You learn to speculate about what might have been, report speech, build arguments and use idioms.',
      outcome: 'You can interact fluently with native speakers and defend a point of view on a wide range of topics.',
      focus: ['Imperfect & pluperfect subjunctive', 'All si-clauses', 'Passive & impersonal se', 'Reported speech', 'Verbs of change, periphrases & idioms'],
    },
  ];
  const LEVEL_ORDER = LEVELS.map((l) => l.id);

  const UNITS = (global.VecesUnitsRaw || []).slice()
    .sort((a, b) => (LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level)) || a.id.localeCompare(b.id))
    .map((u) => {
      const n = Number(u.id.split('-')[1]);
      return {
        id: u.id, level: u.level, n, title: u.title, es: u.es, goals: u.goals, links: u.links || {},
        vocabSetId: `u-${u.id}`,
        vocabTitle: u.vocabTitle,
        grammar: u.grammar.map(([pattern, summary, rule, examples]) => ({ level: u.level, unit: u.id, pattern, summary, rule, examples })),
        words: u.words.split(';').map((p) => {
          const i = p.indexOf('=');
          return { es: p.slice(0, i), en: p.slice(i + 1) };
        }),
        quiz: u.quiz.map(([q, en, choices, ans, why], i) => ({ id: `u:${u.id}:${i}`, q, en, choices: choices.split('|'), ans, why })),
        sentences: u.sent.map(([es, en, note], i) => ({ id: `u-${u.id}-${i}`, level: u.level, unit: u.id, topic: u.title, es, en, note })),
      };
    });

  const VOCAB_SETS = UNITS.map((u) => ({
    id: u.vocabSetId, title: u.vocabTitle, level: u.level, unit: u.id, words: u.words,
  }));
  const SENTENCES = UNITS.flatMap((u) => u.sentences);
  const GRAMMAR_POINTS = UNITS.flatMap((u) => u.grammar);

  function getUnit(id) { return UNITS.find((u) => u.id === id) || null; }
  function unitsForLevel(level) { return UNITS.filter((u) => u.level === level); }

  // Progress is derived from the shared SRS store: how many of a unit's quiz
  // questions, sentences and vocabulary cards have been reviewed at least once.
  function unitCardIds(u) {
    return {
      quiz: u.quiz.map((q) => q.id),
      sentences: u.sentences.map((s) => `s:${s.id}`),
      vocab: u.words.map((_, i) => `vq:${u.vocabSetId}:${i}`),
    };
  }
  function unitProgress(u, srs) {
    const ids = unitCardIds(u);
    const parts = {};
    let seen = 0;
    let total = 0;
    for (const k of Object.keys(ids)) {
      const s = ids[k].filter((id) => srs[id]).length;
      parts[k] = { seen: s, total: ids[k].length };
      seen += s;
      total += ids[k].length;
    }
    return { parts, seen, total, pct: total ? Math.round((seen / total) * 100) : 0 };
  }

  global.VecesCurriculum = {
    LEVELS, UNITS, VOCAB_SETS, SENTENCES, GRAMMAR_POINTS,
    getUnit, unitsForLevel, unitCardIds, unitProgress,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesCurriculum;
  }
})(typeof window !== 'undefined' ? window : globalThis);
