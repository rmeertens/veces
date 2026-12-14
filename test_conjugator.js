const assert = require('assert');
const { conjugate, conjugatePerson, TENSES } = require('./conjugator.js');
const { ALL_VERBS, VERB_CHAPTERS } = require('./verbs-data.js');

// Regular -ar, -er, -ir
assert.deepStrictEqual(conjugate('hablar', 'present'), ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
assert.deepStrictEqual(conjugate('comer', 'present'), ['como', 'comes', 'come', 'comemos', 'coméis', 'comen']);
assert.deepStrictEqual(conjugate('vivir', 'present'), ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven']);

assert.deepStrictEqual(conjugate('hablar', 'preterite'), ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron']);
assert.deepStrictEqual(conjugate('comer', 'preterite'), ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron']);
assert.deepStrictEqual(conjugate('hablar', 'imperfect'), ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban']);
assert.deepStrictEqual(conjugate('comer', 'imperfect'), ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían']);
assert.deepStrictEqual(conjugate('hablar', 'future'), ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán']);
assert.deepStrictEqual(conjugate('hablar', 'conditional'), ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían']);
assert.deepStrictEqual(conjugate('hablar', 'subjunctive'), ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen']);
assert.strictEqual(conjugatePerson('hablar', 'imperative', 1), 'habla');

// High-frequency irregulars
assert.deepStrictEqual(conjugate('ser', 'present'), ['soy', 'eres', 'es', 'somos', 'sois', 'son']);
assert.deepStrictEqual(conjugate('ser', 'preterite'), ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron']);
assert.deepStrictEqual(conjugate('ser', 'imperfect'), ['era', 'eras', 'era', 'éramos', 'erais', 'eran']);
assert.deepStrictEqual(conjugate('ser', 'subjunctive'), ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean']);
assert.strictEqual(conjugatePerson('ser', 'imperative', 1), 'sé');

assert.deepStrictEqual(conjugate('estar', 'present'), ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están']);
assert.deepStrictEqual(conjugate('estar', 'preterite'), ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron']);
assert.deepStrictEqual(conjugate('estar', 'subjunctive'), ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén']);

assert.deepStrictEqual(conjugate('ir', 'present'), ['voy', 'vas', 'va', 'vamos', 'vais', 'van']);
assert.deepStrictEqual(conjugate('ir', 'imperfect'), ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban']);
assert.deepStrictEqual(conjugate('ir', 'subjunctive'), ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan']);
assert.strictEqual(conjugatePerson('ir', 'imperative', 1), 've');

assert.deepStrictEqual(conjugate('tener', 'present'), ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen']);
assert.deepStrictEqual(conjugate('tener', 'preterite'), ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron']);
assert.deepStrictEqual(conjugate('tener', 'future'), ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán']);
assert.deepStrictEqual(conjugate('tener', 'subjunctive'), ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan']);
assert.strictEqual(conjugatePerson('tener', 'imperative', 1), 'ten');

assert.deepStrictEqual(conjugate('hacer', 'preterite'), ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron']);
assert.strictEqual(conjugatePerson('hacer', 'future', 0), 'haré');
assert.strictEqual(conjugatePerson('hacer', 'imperative', 1), 'haz');

assert.deepStrictEqual(conjugate('decir', 'preterite'), ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron']);
assert.strictEqual(conjugatePerson('decir', 'conditional', 0), 'diría');
assert.strictEqual(conjugatePerson('decir', 'imperative', 1), 'di');

// Stem-changers & spelling changes
assert.deepStrictEqual(conjugate('querer', 'present'), ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren']);
assert.deepStrictEqual(conjugate('poder', 'present'), ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden']);
assert.deepStrictEqual(conjugate('dormir', 'preterite'), ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron']);
assert.deepStrictEqual(conjugate('dormir', 'subjunctive'), ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman']);
assert.deepStrictEqual(conjugate('pedir', 'preterite'), ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron']);
assert.deepStrictEqual(conjugate('pedir', 'subjunctive'), ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan']);
assert.deepStrictEqual(conjugate('jugar', 'present'), ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan']);
assert.strictEqual(conjugatePerson('jugar', 'preterite', 0), 'jugué');
assert.strictEqual(conjugatePerson('buscar', 'preterite', 0), 'busqué');
assert.strictEqual(conjugatePerson('llegar', 'preterite', 0), 'llegué');
assert.strictEqual(conjugatePerson('empezar', 'preterite', 0), 'empecé');
assert.strictEqual(conjugatePerson('empezar', 'subjunctive', 0), 'empiece');
assert.strictEqual(conjugatePerson('conocer', 'present', 0), 'conozco');
assert.strictEqual(conjugatePerson('conocer', 'subjunctive', 0), 'conozca');
assert.strictEqual(conjugatePerson('leer', 'preterite', 2), 'leyó');
assert.strictEqual(conjugatePerson('leer', 'preterite', 5), 'leyeron');
assert.strictEqual(conjugatePerson('conducir', 'preterite', 0), 'conduje');
assert.strictEqual(conjugatePerson('conducir', 'preterite', 5), 'condujeron');
assert.strictEqual(conjugatePerson('seguir', 'present', 0), 'sigo');
assert.strictEqual(conjugatePerson('seguir', 'preterite', 2), 'siguió');

// Reflexive verbs & imperative accents
assert.deepStrictEqual(conjugate('levantarse', 'present'), [
  'me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan',
]);
assert.strictEqual(conjugatePerson('levantarse', 'imperative', 1), 'levántate');
assert.strictEqual(conjugatePerson('ducharse', 'imperative', 1), 'dúchate');
assert.strictEqual(conjugatePerson('acostarse', 'imperative', 1), 'acuéstate');
assert.strictEqual(conjugatePerson('vestirse', 'imperative', 1), 'vístete');
assert.strictEqual(conjugatePerson('irse', 'imperative', 1), 'vete');
assert.strictEqual(conjugatePerson('ponerse', 'imperative', 1), 'ponte');

// Every verb in VERB_CHAPTERS conjugates cleanly across every tense
assert.ok(VERB_CHAPTERS.length >= 6);
for (const v of ALL_VERBS) {
  for (const t of TENSES) {
    const forms = conjugate(v.inf, t.id);
    assert.strictEqual(forms.length, 6, `${v.inf} ${t.id} should have 6 slots`);
    for (let i = 0; i < 6; i++) {
      if (t.id === 'imperative' && i === 0) continue;
      assert.ok(typeof forms[i] === 'string' && forms[i].length > 0, `Empty form for ${v.inf} ${t.id} [${i}]`);
    }
  }
}

console.log(`test_conjugator.js: PASS (${ALL_VERBS.length} verbs × ${TENSES.length} tenses verified)`);

// Added with the learning path
assert.deepStrictEqual(conjugate('sugerir', 'subjunctive'), ['sugiera', 'sugieras', 'sugiera', 'sugiramos', 'sugiráis', 'sugieran']);
assert.deepStrictEqual(conjugate('sugerir', 'preterite'), ['sugerí', 'sugeriste', 'sugirió', 'sugerimos', 'sugeristeis', 'sugirieron']);
assert.deepStrictEqual(conjugate('proponer', 'conditional'), ['propondría', 'propondrías', 'propondría', 'propondríamos', 'propondríais', 'propondrían']);
assert.deepStrictEqual(conjugate('creer', 'preterite'), ['creí', 'creíste', 'creyó', 'creímos', 'creísteis', 'creyeron']);
