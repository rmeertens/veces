const assert = require('assert');
const fs = require('fs');
const path = require('path');

const Grammar = require('./grammar-data.js');
const Sentences = require('./sentences-data.js');
const Stories = require('./stories-data.js');
const Phrases = require('./phrases-data.js');
const Vocab = require('./vocabulary-data.js');

// Validate grammar quizzes
for (const [name, list] of [
  ['SER_ESTAR', Grammar.SER_ESTAR],
  ['POR_PARA', Grammar.POR_PARA],
  ['PRETERITE_IMPERFECT', Grammar.PRETERITE_IMPERFECT],
  ['GENDER', Grammar.GENDER],
]) {
  assert.ok(list.length >= 12, `${name} should have at least 12 items`);
  for (const item of list) {
    assert.ok(item.q.includes('___'), `${name}: missing blank in "${item.q}"`);
    assert.ok(item.choices.includes(item.ans), `${name}: answer "${item.ans}" not in choices`);
    assert.ok(item.why && item.why.length > 5, `${name}: missing explanation`);
  }
}

assert.ok(Grammar.CHEATSHEET.length >= 15);
assert.ok(Sentences.SENTENCES.length >= 25);

// Validate stories
assert.ok(Stories.STORIES.length >= 6);
for (const st of Stories.STORIES) {
  assert.ok(st.lines.length >= 5, `Story ${st.id} too short`);
  assert.strictEqual(st.quiz.length, 3, `Story ${st.id} should have 3 quiz questions`);
  for (const q of st.quiz) {
    assert.ok(q.ans >= 0 && q.ans < q.choices.length, `Story ${st.id} invalid quiz ans`);
  }
}


// Validate the learning path
const Curriculum = require('./curriculum-data.js');
const Verbs = require('./verbs-data.js');
assert.deepStrictEqual(Curriculum.LEVELS.map(l => l.id), ['A1', 'A2', 'B1', 'B2']);
for (const lv of Curriculum.LEVELS) {
  assert.ok(Curriculum.unitsForLevel(lv.id).length >= 6, `${lv.id} needs at least 6 units`);
}
const seenIds = new Set();
for (const u of Curriculum.UNITS) {
  assert.ok(!seenIds.has(u.id), `duplicate unit ${u.id}`);
  seenIds.add(u.id);
  assert.ok(u.goals.length >= 3, `${u.id}: goals`);
  assert.ok(u.grammar.length >= 3, `${u.id}: grammar points`);
  for (const g of u.grammar) assert.ok(g.pattern && g.rule && g.examples.length >= 2, `${u.id}: grammar "${g.pattern}"`);
  assert.strictEqual(u.words.length, 16, `${u.id}: 16 words`);
  for (const w of u.words) assert.ok(w.es && w.en, `${u.id}: bad word`);
  assert.strictEqual(u.quiz.length, 8, `${u.id}: 8 quiz items`);
  for (const q of u.quiz) {
    assert.strictEqual(q.q.split('___').length, 2, `${q.id}: exactly one blank`);
    assert.ok(q.choices.includes(q.ans), `${q.id}: answer not in choices`);
    assert.strictEqual(new Set(q.choices).size, q.choices.length, `${q.id}: duplicate choices`);
    assert.ok(q.why.length > 5, `${q.id}: explanation`);
  }
  assert.strictEqual(u.sentences.length, 8, `${u.id}: 8 sentences`);
  if (u.links.verbs) assert.ok(Verbs.VERB_CHAPTERS.some(c => c.id === u.links.verbs), `${u.id}: unknown verb chapter`);
  if (u.links.story) assert.ok(Stories.STORIES.some(s => s.id === u.links.story), `${u.id}: unknown story`);
  if (u.links.drill) assert.ok(fs.existsSync(path.join(__dirname, u.links.drill[0])), `${u.id}: unknown drill page`);
  assert.ok(Vocab.VOCAB_SETS.some(s => s.id === u.vocabSetId), `${u.id}: vocab set not merged`);
}
assert.strictEqual(new Set(Sentences.SENTENCES.map(s => s.id)).size, Sentences.SENTENCES.length, 'duplicate sentence ids');
assert.strictEqual(new Set(Stories.STORIES.map(s => s.id)).size, Stories.STORIES.length, 'duplicate story ids');
// Every story word gloss must point at a word that actually occurs in the story
for (const st of Stories.STORIES) {
  const text = st.lines.map(l => l.es).join(' ').toLowerCase();
  const words = new Set(text.match(/[a-záéíóúüñ]+/g));
  for (const k of Object.keys(st.gloss)) assert.ok(words.has(k), `Story ${st.id}: gloss "${k}" not in text`);
}

// Validate phrases & vocab
assert.ok(Phrases.PHRASE_TOPICS.length >= 8);
assert.ok(Vocab.VOCAB_SETS.length >= 8);

// Validate every local script/stylesheet/href in every HTML file exists
const root = __dirname;
const htmlFiles = fs.readdirSync(root).filter(f => f.endsWith('.html'));
assert.ok(htmlFiles.length >= 14);
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|#|\.\/|\$\{)/.test(ref)) continue;
    const clean = ref.split('?')[0].split('#')[0];
    if (!clean) continue;
    assert.ok(fs.existsSync(path.join(root, clean)), `${file}: missing referenced file "${clean}"`);
  }
}

console.log(`test_data.js: PASS (${htmlFiles.length} HTML pages and all datasets verified)`);
