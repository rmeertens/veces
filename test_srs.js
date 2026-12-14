const assert = require('assert');
const SRS = require('./srs.js');
const Utils = require('./spanish-utils.js');
const Diff = require('./answer-diff.js');

// SRS grade progression
const s0 = SRS.getCardState({}, 'card:1');
assert.strictEqual(s0.interval, 0);
assert.strictEqual(s0.repetitions, 0);

const now = 1_700_000_000_000;
const s1 = SRS.gradeCard(s0, 3, now); // Good
assert.strictEqual(s1.interval, 1);
assert.strictEqual(s1.repetitions, 1);
assert.strictEqual(SRS.isDue(s1, now + 1000), false);
assert.strictEqual(SRS.isDue(s1, now + 86400000), true);

const s2 = SRS.gradeCard(s1, 3, now + 86400000);
assert.strictEqual(s2.interval, 3);
assert.strictEqual(s2.repetitions, 2);

const sReset = SRS.gradeCard(s2, 1, now + 2 * 86400000); // Again
assert.strictEqual(sReset.interval, 0);
assert.strictEqual(sReset.repetitions, 0);
assert.strictEqual(SRS.isDue(sReset, now + 2 * 86400000), true);

// SpanishUtils accent checks
const exact = Utils.checkAnswer('habló', 'habló');
assert.strictEqual(exact.ok, true);
assert.strictEqual(exact.exact, true);
assert.strictEqual(exact.accentWarning, false);

const missingAccent = Utils.checkAnswer('hablo', 'habló', { strictAccents: false });
assert.strictEqual(missingAccent.ok, true);
assert.strictEqual(missingAccent.exact, false);
assert.strictEqual(missingAccent.accentWarning, true);

const strictAccent = Utils.checkAnswer('hablo', 'habló', { strictAccents: true });
assert.strictEqual(strictAccent.ok, false);
assert.strictEqual(strictAccent.accentWarning, true);

const wrong = Utils.checkAnswer('habla', 'habló');
assert.strictEqual(wrong.ok, false);

// AnswerDiff highlights accent/letter mismatches
const d = Diff.diff('hablo', 'habló');
assert.ok(Diff.toHtml(d.typed, 'diff-wrong').includes('diff-wrong'));
assert.ok(Diff.toHtml(d.expected, 'diff-miss').includes('diff-miss'));

console.log('test_srs.js: PASS');
