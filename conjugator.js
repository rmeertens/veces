// Algorithmic Spanish verb conjugator supporting regular -ar/-er/-ir verbs,
// orthographic changes, stem-changers (e->ie, o->ue, e->i, u->ue), reflexives,
// and all high-frequency irregulars across 7 tenses/moods.
(function (global) {
  'use strict';

  const PRONOUNS = [
    { id: 'yo', label: 'yo', en: 'I' },
    { id: 'tu', label: 'tú', en: 'you (informal)' },
    { id: 'el', label: 'él / ella / usted', short: 'él / ella', en: 'he / she / you (formal)' },
    { id: 'nosotros', label: 'nosotros', en: 'we' },
    { id: 'vosotros', label: 'vosotros', en: 'you all (Spain)' },
    { id: 'ellos', label: 'ellos / ellas / ustedes', short: 'ellos / ellas', en: 'they / you all' },
  ];

  const TENSES = [
    { id: 'present', name: 'Presente', en: 'Present', level: 'A1' },
    { id: 'preterite', name: 'Pretérito indefinido', en: 'Preterite', level: 'A2' },
    { id: 'imperfect', name: 'Imperfecto', en: 'Imperfect', level: 'A2' },
    { id: 'future', name: 'Futuro simple', en: 'Future', level: 'B1' },
    { id: 'conditional', name: 'Condicional', en: 'Conditional', level: 'B1' },
    { id: 'subjunctive', name: 'Subjuntivo (presente)', en: 'Present Subjunctive', level: 'B2' },
    { id: 'imperative', name: 'Imperativo (tú)', en: 'Affirmative tú Command', level: 'A2' },
  ];

  const REFLEXIVE_PRONOUNS = ['me', 'te', 'se', 'nos', 'os', 'se'];

  // Regular endings
  const PRESENT = {
    ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
  };

  const PRETERITE = {
    ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
  };

  const IMPERFECT = {
    ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
  };

  const FUTURE_ENDINGS = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
  const CONDITIONAL_ENDINGS = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];

  const SUBJUNCTIVE = {
    ar: ['e', 'es', 'e', 'emos', 'éis', 'en'],
    er: ['a', 'as', 'a', 'amos', 'áis', 'an'],
    ir: ['a', 'as', 'a', 'amos', 'áis', 'an'],
  };

  // Strong preterite endings (no accent marks)
  const STRONG_PRET = ['e', 'iste', 'o', 'imos', 'isteis', 'ieron'];
  const STRONG_PRET_J = ['e', 'iste', 'o', 'imos', 'isteis', 'eron'];

  // Irregular stems and full overrides for high-frequency verbs
  const IRREGULARS = {
    ser: {
      present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      subjunctive: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
      imperativeTu: 'sé',
    },
    ir: {
      present: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      subjunctive: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      imperativeTu: 've',
    },
    estar: {
      present: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      pretStem: 'estuv',
      subjunctive: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
      imperativeTu: 'está',
    },
    tener: {
      present: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      pretStem: 'tuv',
      futStem: 'tendr',
      imperativeTu: 'ten',
    },
    hacer: {
      presentYo: 'hago',
      preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      futStem: 'har',
      imperativeTu: 'haz',
    },
    poder: {
      stemChange: 'o>ue',
      pretStem: 'pud',
      futStem: 'podr',
    },
    poner: {
      presentYo: 'pongo',
      pretStem: 'pus',
      futStem: 'pondr',
      imperativeTu: 'pon',
    },
    salir: {
      presentYo: 'salgo',
      futStem: 'saldr',
      imperativeTu: 'sal',
    },
    venir: {
      present: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      pretStem: 'vin',
      futStem: 'vendr',
      imperativeTu: 'ven',
    },
    decir: {
      present: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      pretStemJ: 'dij',
      futStem: 'dir',
      imperativeTu: 'di',
    },
    traer: {
      presentYo: 'traigo',
      pretStemJ: 'traj',
    },
    dar: {
      present: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
      subjunctive: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
      imperativeTu: 'da',
    },
    ver: {
      present: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      subjunctive: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
      imperativeTu: 've',
    },
    saber: {
      presentYo: 'sé',
      pretStem: 'sup',
      futStem: 'sabr',
      subjunctive: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
    },
    querer: {
      stemChange: 'e>ie',
      pretStem: 'quis',
      futStem: 'querr',
    },
    haber: {
      present: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
      pretStem: 'hub',
      futStem: 'habr',
      subjunctive: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
    },
    oír: {
      present: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
      preterite: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
      imperativeTu: 'oye',
    },
    caer: {
      presentYo: 'caigo',
      preterite: ['caí', 'caíste', 'cayó', 'caímos', 'caísteis', 'cayeron'],
    },
    andar: {
      pretStem: 'anduv',
    },
    conducir: {
      presentYo: 'conduzco',
      pretStemJ: 'conduj',
    },
    traducir: {
      presentYo: 'traduzco',
      pretStemJ: 'traduj',
    },
    producir: {
      presentYo: 'produzco',
      pretStemJ: 'produj',
    },
    valer: {
      presentYo: 'valgo',
      futStem: 'valdr',
    },
    caber: {
      presentYo: 'quepo',
      pretStem: 'cup',
      futStem: 'cabr',
    },
    reír: {
      present: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
      preterite: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
      subjunctive: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
      imperativeTu: 'ríe',
    },
    sonreír: {
      present: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
      preterite: ['sonreí', 'sonreíste', 'sonrio', 'sonreímos', 'sonreísteis', 'sonrieron'],
      subjunctive: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriais', 'sonrían'],
      imperativeTu: 'sonríe',
    },
    jugar: {
      stemChange: 'u>ue',
    },
    // Common stem-changers
    pensar: { stemChange: 'e>ie' },
    cerrar: { stemChange: 'e>ie' },
    empezar: { stemChange: 'e>ie' },
    comenzar: { stemChange: 'e>ie' },
    entender: { stemChange: 'e>ie' },
    perder: { stemChange: 'e>ie' },
    preferir: { stemChange: 'e>ie', irPret: 'e>i' },
    sentir: { stemChange: 'e>ie', irPret: 'e>i' },
    mentir: { stemChange: 'e>ie', irPret: 'e>i' },
    divertir: { stemChange: 'e>ie', irPret: 'e>i' },
    sugerir: { stemChange: 'e>ie', irPret: 'e>i' },
    advertir: { stemChange: 'e>ie', irPret: 'e>i' },
    convertir: { stemChange: 'e>ie', irPret: 'e>i' },
    invertir: { stemChange: 'e>ie', irPret: 'e>i' },
    despertar: { stemChange: 'e>ie' },
    sentar: { stemChange: 'e>ie' },
    recomendar: { stemChange: 'e>ie' },
    volver: { stemChange: 'o>ue' },
    encontrar: { stemChange: 'o>ue' },
    recordar: { stemChange: 'o>ue' },
    costar: { stemChange: 'o>ue' },
    contar: { stemChange: 'o>ue' },
    almorzar: { stemChange: 'o>ue' },
    acostar: { stemChange: 'o>ue' },
    mostrar: { stemChange: 'o>ue' },
    probar: { stemChange: 'o>ue' },
    llover: { stemChange: 'o>ue' },
    mover: { stemChange: 'o>ue' },
    resolver: { stemChange: 'o>ue' },
    dormir: { stemChange: 'o>ue', irPret: 'o>u' },
    morir: { stemChange: 'o>ue', irPret: 'o>u' },
    pedir: { stemChange: 'e>i', irPret: 'e>i' },
    servir: { stemChange: 'e>i', irPret: 'e>i' },
    repetir: { stemChange: 'e>i', irPret: 'e>i' },
    seguir: { stemChange: 'e>i', irPret: 'e>i' },
    conseguir: { stemChange: 'e>i', irPret: 'e>i' },
    vestir: { stemChange: 'e>i', irPret: 'e>i' },
    elegir: { stemChange: 'e>i', irPret: 'e>i' },
    corregir: { stemChange: 'e>i', irPret: 'e>i' },
    competir: { stemChange: 'e>i', irPret: 'e>i' },
    medir: { stemChange: 'e>i', irPret: 'e>i' },
    // Compound irregulars
    suponer: { base: 'poner', prefix: 'su' },
    proponer: { base: 'poner', prefix: 'pro' },
    mantener: { base: 'tener', prefix: 'man' },
    obtener: { base: 'tener', prefix: 'ob' },
    detener: { base: 'tener', prefix: 'de' },
    devolver: { stemChange: 'o>ue' },
    deshacer: { base: 'hacer', prefix: 'des' },
  };

  function replaceLastVowel(stem, from, to) {
    const idx = stem.lastIndexOf(from);
    if (idx === -1) return stem;
    return stem.slice(0, idx) + to + stem.slice(idx + from.length);
  }

  function applyStemChange(stem, rule) {
    if (!rule) return stem;
    const [from, to] = rule.split('>');
    return replaceLastVowel(stem, from, to);
  }

  function endsWithVowelPlusCerCir(base) {
    return /[aeiouáéíóú](cer|cir)$/.test(base) && !['hacer', 'deshacer', 'decir'].includes(base);
  }

  function isUirVerb(base) {
    return /uir$/.test(base) && !/guir$/.test(base);
  }

  function isVowelEerAerOer(base) {
    return /(eer|aer|oer)$/.test(base);
  }

  function adjustStemBeforeE(stem, base) {
    if (base.endsWith('car')) return stem.slice(0, -1) + 'qu';
    if (base.endsWith('gar')) return stem + 'u';
    if (base.endsWith('zar')) return stem.slice(0, -1) + 'c';
    return stem;
  }

  function adjustStemBeforeOA(stem, base) {
    if (base.endsWith('ger') || base.endsWith('gir')) return stem.slice(0, -1) + 'j';
    if (base.endsWith('guir')) return stem.slice(0, -1); // gu -> g
    if (endsWithVowelPlusCerCir(base)) return stem.slice(0, -1) + 'zc';
    return stem;
  }

  // Add an acute accent to the stressed syllable of a tú imperative before attaching "te"
  // e.g. levanta + te -> levántate, ducha + te -> dúchate, siente + te -> siéntete, pon + te -> ponte
  function attachTeToImperative(form) {
    // 1-syllable imperatives (ve, pon, sal, ten, ven, haz, di, sé, da) take no accent when adding "te"
    const vowels = form.match(/[aeiouáéíóúü]/gi) || [];
    if (vowels.length <= 1) return form + 'te';
    // Already accented? (e.g., está, ríe)
    if (/[áéíóú]/.test(form)) return form + 'te';
    // Otherwise stress falls on the penultimate syllable of `form` (now antepenultimate with `te`).
    // Find the vowel cluster of the penultimate syllable.
    const ACCENT_MAP = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
    // Split into vowel groups from right to left (simple Spanish syllabification for imperatives)
    const groups = [];
    const re = /[aeiouü]+/gi;
    let m;
    while ((m = re.exec(form)) !== null) {
      groups.push({ start: m.index, text: m[0] });
    }
    if (groups.length < 2) return form + 'te';
    const target = groups[groups.length - 2];
    // In a diphthong (ie, ue, ai, ei, oi, au, eu), accent the strong vowel (a, e, o), else the second vowel
    let offset = 0;
    if (target.text.length > 1) {
      const strong = target.text.search(/[aeo]/i);
      offset = strong !== -1 ? strong : target.text.length - 1;
    }
    const idx = target.start + offset;
    const ch = form[idx].toLowerCase();
    const accented = ACCENT_MAP[ch] || form[idx];
    return form.slice(0, idx) + accented + form.slice(idx + 1) + 'te';
  }

  function conjugateBase(infinitive, tense) {
    const base = infinitive.toLowerCase().trim();
    const spec = IRREGULARS[base] || {};

    // Compound verbs like suponer -> su + poner
    if (spec.base) {
      const parentForms = conjugateBase(spec.base, tense);
      return parentForms.map(f => (f ? spec.prefix + f : null));
    }

    const ending = base.slice(-2); // ar, er, ir, ír
    const type = ending === 'ír' ? 'ir' : ending;
    const stem = base.slice(0, -2);

    if (tense === 'present') {
      if (spec.present) return spec.present.slice();
      const ends = PRESENT[type];
      return ends.map((e, i) => {
        const inBoot = i === 0 || i === 1 || i === 2 || i === 5;
        let s = inBoot && spec.stemChange ? applyStemChange(stem, spec.stemChange) : stem;
        if (i === 0 && spec.presentYo) return spec.presentYo;
        if (i === 0) s = adjustStemBeforeOA(s, base);
        if (inBoot && isUirVerb(base)) s += 'y';
        return s + e;
      });
    }

    if (tense === 'preterite') {
      if (spec.preterite) return spec.preterite.slice();
      if (spec.pretStem) return STRONG_PRET.map(e => spec.pretStem + e);
      if (spec.pretStemJ) return STRONG_PRET_J.map(e => spec.pretStemJ + e);
      const ends = PRETERITE[type];
      return ends.map((e, i) => {
        let s = stem;
        if (type === 'ar' && i === 0) {
          s = adjustStemBeforeE(s, base);
        }
        if (type === 'ir' && spec.irPret && (i === 2 || i === 5)) {
          s = applyStemChange(s, spec.irPret);
        }
        if (isUirVerb(base)) {
          if (i === 1) return s + 'iste';
          if (i === 2) return s + 'yó';
          if (i === 3) return s + 'imos';
          if (i === 4) return s + 'isteis';
          if (i === 5) return s + 'yeron';
        }
        if (isVowelEerAerOer(base)) {
          if (i === 1) return s + 'íste';
          if (i === 2) return s + 'yó';
          if (i === 3) return s + 'ímos';
          if (i === 4) return s + 'ísteis';
          if (i === 5) return s + 'yeron';
        }
        return s + e;
      });
    }

    if (tense === 'imperfect') {
      if (spec.imperfect) return spec.imperfect.slice();
      const ends = IMPERFECT[type];
      return ends.map(e => stem + e);
    }

    if (tense === 'future') {
      const fStem = spec.futStem || base;
      return FUTURE_ENDINGS.map(e => fStem + e);
    }

    if (tense === 'conditional') {
      const cStem = spec.futStem || base;
      return CONDITIONAL_ENDINGS.map(e => cStem + e);
    }

    if (tense === 'subjunctive') {
      if (spec.subjunctive) return spec.subjunctive.slice();
      const ends = SUBJUNCTIVE[type];
      // Derive from yo present stem when irregular yo exists
      const yoPresent = conjugateBase(base, 'present')[0];
      const yoStem = yoPresent.endsWith('o') ? yoPresent.slice(0, -1) : stem;
      return ends.map((e, i) => {
        const inBoot = i === 0 || i === 1 || i === 2 || i === 5;
        let s;
        let fromYo = false;
        if (spec.presentYo || spec.present || endsWithVowelPlusCerCir(base) || isUirVerb(base)) {
          s = yoStem;
          fromYo = true;
          if (!inBoot && spec.stemChange && !spec.presentYo && !spec.present) {
            s = spec.irPret ? applyStemChange(stem, spec.irPret) : stem;
            fromYo = false;
          }
        } else if (inBoot && spec.stemChange) {
          s = applyStemChange(stem, spec.stemChange);
        } else if (!inBoot && type === 'ir' && spec.irPret) {
          s = applyStemChange(stem, spec.irPret);
        } else {
          s = stem;
        }
        if (type === 'ar') s = adjustStemBeforeE(s, base);
        else if (!fromYo) s = adjustStemBeforeOA(s, base);
        return s + e;
      });
    }

    if (tense === 'imperative') {
      const tuForm = spec.imperativeTu || conjugateBase(base, 'present')[2];
      const subj = conjugateBase(base, 'subjunctive');
      const vosForm = base.slice(0, -1) + 'd';
      return [null, tuForm, subj[2], subj[3], vosForm, subj[5]];
    }

    throw new Error(`Unknown tense: ${tense}`);
  }

  function conjugate(infinitive, tense) {
    const raw = String(infinitive || '').trim().toLowerCase();
    const reflexive = raw.endsWith('se');
    const base = reflexive ? raw.slice(0, -2) : raw;
    const forms = conjugateBase(base, tense);
    if (!reflexive) return forms;
    if (tense === 'imperative') {
      return forms.map((f, i) => {
        if (!f) return null;
        if (i === 1) return attachTeToImperative(f);
        if (i === 4) return base.slice(0, -1) + 'os';
        return REFLEXIVE_PRONOUNS[i] + ' ' + f;
      });
    }
    return forms.map((f, i) => (f ? `${REFLEXIVE_PRONOUNS[i]} ${f}` : null));
  }

  function conjugatePerson(infinitive, tense, personIndex) {
    return conjugate(infinitive, tense)[personIndex];
  }

  global.SpanishConjugator = {
    PRONOUNS,
    TENSES,
    conjugate,
    conjugatePerson,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.SpanishConjugator;
  }
})(typeof window !== 'undefined' ? window : globalThis);
