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
    if (/^(https?:|mailto:|#|\.\/)/.test(ref)) continue;
    const clean = ref.split('?')[0].split('#')[0];
    if (!clean) continue;
    assert.ok(fs.existsSync(path.join(root, clean)), `${file}: missing referenced file "${clean}"`);
  }
}

console.log(`test_data.js: PASS (${htmlFiles.length} HTML pages and all datasets verified)`);
