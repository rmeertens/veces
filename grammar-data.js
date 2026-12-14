// Curated Spanish grammar datasets: Ser vs Estar, Por vs Para,
// Preterite vs Imperfect, Gender & Articles, and the A1–B2 Grammar Cheatsheet.
(function (global) {
  'use strict';

  const SER_ESTAR = [
    { q: 'Mi hermana ___ arquitecta.', en: 'My sister is an architect.', choices: ['es', 'está'], ans: 'es', why: 'Occupation / profession uses ser (DOCTOR).' },
    { q: '¿Dónde ___ el Museo del Prado?', en: 'Where is the Prado Museum?', choices: ['es', 'está'], ans: 'está', why: 'Physical location of a person or building always uses estar (PLACE).' },
    { q: 'La fiesta ___ en mi casa el sábado.', en: 'The party is at my house on Saturday.', choices: ['es', 'está'], ans: 'es', why: 'Where an event takes place uses ser ("takes place at"), not estar!' },
    { q: 'Hoy ___ muy cansado porque dormí poco.', en: 'Today I am very tired because I slept little.', choices: ['soy', 'estoy'], ans: 'estoy', why: 'Temporary physical or emotional condition uses estar.' },
    { q: '___ las tres y media de la tarde.', en: 'It is 3:30 in the afternoon.', choices: ['Son', 'Están'], ans: 'Son', why: 'Time and dates always use ser.' },
    { q: 'Esta sopa ___ riquísima.', en: 'This soup tastes delicious.', choices: ['es', 'está'], ans: 'está', why: 'estar rico = tastes delicious; ser rico = to be wealthy.' },
    { q: 'El libro ___ encima de la mesa.', en: 'The book is on top of the table.', choices: ['es', 'está'], ans: 'está', why: 'Position / physical location uses estar.' },
    { q: 'Nosotros ___ de Colombia.', en: 'We are from Colombia.', choices: ['somos', 'estamos'], ans: 'somos', why: 'Origin and nationality always use ser.' },
    { q: '¿Ya ___ listo para salir?', en: 'Are you ready to leave yet?', choices: ['eres', 'estás'], ans: 'estás', why: 'estar listo = to be ready; ser listo = to be clever.' },
    { q: 'Mi perro ___ muy listo; aprende todo rápido.', en: 'My dog is very clever; he learns everything fast.', choices: ['es', 'está'], ans: 'es', why: 'ser listo = clever/smart (inherent characteristic).' },
    { q: 'La puerta ___ abierta.', en: 'The door is open.', choices: ['es', 'está'], ans: 'está', why: 'Resulting state / condition (abierto, cerrado, roto) uses estar.' },
    { q: 'Esta mesa ___ de madera.', en: 'This table is made of wood.', choices: ['es', 'está'], ans: 'es', why: 'Material something is made of uses ser + de.' },
    { q: '___ lloviendo mucho hoy.', en: 'It is raining a lot today.', choices: ['Es', 'Está'], ans: 'Está', why: 'Present progressive (estar + gerundio) always uses estar.' },
    { q: 'Esa película ___ muy aburrida.', en: 'That movie is very boring.', choices: ['es', 'está'], ans: 'es', why: 'ser aburrido = to be boring; estar aburrido = to feel bored.' },
    { q: 'Los niños ___ aburridos porque no pueden salir.', en: 'The kids are bored because they cannot go out.', choices: ['son', 'están'], ans: 'están', why: 'estar aburrido = feeling bored right now.' },
    { q: '¿De quién ___ estas llaves?', en: 'Whose keys are these?', choices: ['son', 'están'], ans: 'son', why: 'Possession (ser de) always uses ser.' },
    { q: 'El café ___ frío; lo voy a calentar.', en: 'The coffee is cold; I am going to heat it up.', choices: ['es', 'está'], ans: 'está', why: 'Temperature as a changeable state uses estar.' },
    { q: 'Ana y Luis ___ casados desde 2021.', en: 'Ana and Luis have been married since 2021.', choices: ['son', 'están'], ans: 'están', why: 'Marital status (casado, soltero, divorciado) uses estar.' },
  ];

  const POR_PARA = [
    { q: 'Gracias ___ tu ayuda.', en: 'Thanks for your help.', choices: ['por', 'para'], ans: 'por', why: 'Gratitude and cause/reason use por (gracias por).' },
    { q: 'Este regalo es ___ mi madre.', en: 'This gift is for my mother.', choices: ['por', 'para'], ans: 'para', why: 'Recipient ("intended for someone") uses para.' },
    { q: 'Necesito el informe ___ el viernes.', en: 'I need the report by Friday.', choices: ['por', 'para'], ans: 'para', why: 'Deadlines ("by Friday") always use para.' },
    { q: 'Caminamos ___ el parque todas las mañanas.', en: 'We walk through the park every morning.', choices: ['por', 'para'], ans: 'por', why: 'Movement through / along / around a place uses por.' },
    { q: 'El tren sale ___ Barcelona a las ocho.', en: 'The train leaves for Barcelona at eight.', choices: ['por', 'para'], ans: 'para', why: 'Destination ("headed for") uses para.' },
    { q: 'Pagué veinte euros ___ esta camisa.', en: 'I paid twenty euros for this shirt.', choices: ['por', 'para'], ans: 'por', why: 'Exchange, price, and trade use por.' },
    { q: 'Estudio español ___ viajar por Latinoamérica.', en: 'I study Spanish in order to travel around Latin America.', choices: ['por', 'para'], ans: 'para', why: 'Goal or purpose before an infinitive ("in order to") uses para.' },
    { q: 'Vivimos en Valencia ___ tres años.', en: 'We lived in Valencia for three years.', choices: ['por', 'para'], ans: 'por', why: 'Duration of time uses por.' },
    { q: '___ mí, la tortilla con cebolla es mejor.', en: 'In my opinion, tortilla with onion is better.', choices: ['Por', 'Para'], ans: 'Para', why: 'Personal opinion ("for me / in my view") uses para.' },
    { q: 'Te llamo ___ teléfono esta noche.', en: 'I will call you by phone tonight.', choices: ['por', 'para'], ans: 'por', why: 'Means of communication or transport (por teléfono, por correo, por avión) uses por.' },
    { q: 'Trabajo ___ una empresa pequeña.', en: 'I work for a small company.', choices: ['por', 'para'], ans: 'para', why: 'Employer ("working for a company") uses para.' },
    { q: 'Hoy trabajo ___ mi compañero porque está enfermo.', en: 'Today I am working on behalf of my coworker because he is sick.', choices: ['por', 'para'], ans: 'por', why: '"Instead of / on behalf of" someone uses por.' },
    { q: 'El cuadro fue pintado ___ Velázquez.', en: 'The painting was painted by Velázquez.', choices: ['por', 'para'], ans: 'por', why: 'The agent in a passive sentence ("by") uses por.' },
    { q: '___ ser principiante, hablas muy bien.', en: 'For a beginner, you speak very well.', choices: ['Por', 'Para'], ans: 'Para', why: 'Comparison against a standard ("for a beginner") uses para.' },
    { q: 'No salimos ___ la lluvia.', en: 'We did not go out because of the rain.', choices: ['por', 'para'], ans: 'por', why: 'Cause or reason ("because of") uses por.' },
    { q: 'Prefiero estudiar ___ la mañana.', en: 'I prefer to study in the morning.', choices: ['por', 'para'], ans: 'por', why: 'Parts of the day (por la mañana, por la tarde, por la noche) use por.' },
  ];

  const PRETERITE_IMPERFECT = [
    { q: 'Ayer ___ una paella increíble.', en: 'Yesterday I ate an incredible paella.', choices: ['comí', 'comía'], ans: 'comí', why: 'Single completed action at a specific time (ayer) → preterite.' },
    { q: 'Cuando era niño, ___ fútbol todos los días.', en: 'When I was a child, I used to play football every day.', choices: ['jugué', 'jugaba'], ans: 'jugaba', why: 'Habitual / repeated past action ("used to") → imperfect.' },
    { q: '___ las ocho cuando sonó el teléfono.', en: 'It was eight o’clock when the phone rang.', choices: ['Fueron', 'Eran'], ans: 'Eran', why: 'Telling time in the past always uses the imperfect (eran las ocho).' },
    { q: 'Mientras ___ la cena, llegó mi amigo.', en: 'While I was cooking dinner, my friend arrived.', choices: ['cociné', 'cocinaba'], ans: 'cocinaba', why: 'Ongoing background action interrupted by another event → imperfect.' },
    { q: 'Mientras cocinaba la cena, ___ mi amigo.', en: 'While I was cooking dinner, my friend arrived.', choices: ['llegó', 'llegaba'], ans: 'llegó', why: 'Sudden interrupting event → preterite.' },
    { q: 'Mi abuela ___ setenta años en esa foto.', en: 'My grandmother was seventy years old in that photo.', choices: ['tuvo', 'tenía'], ans: 'tenía', why: 'Age in the past uses the imperfect (tenía X años).' },
    { q: 'El verano pasado ___ a Granada una semana.', en: 'Last summer we went to Granada for a week.', choices: ['fuimos', 'íbamos'], ans: 'fuimos', why: 'Completed trip with a clear start and end → preterite.' },
    { q: 'La casa ___ grande y tenía un jardín bonito.', en: 'The house was big and had a pretty garden.', choices: ['fue', 'era'], ans: 'era', why: 'Physical description in the past → imperfect.' },
    { q: 'De repente ___ a llover muy fuerte.', en: 'Suddenly it started to rain very hard.', choices: ['empezó', 'empezaba'], ans: 'empezó', why: 'Sudden change / beginning (de repente) → preterite.' },
    { q: 'Siempre ___ café después de comer.', en: 'We always used to drink coffee after lunch.', choices: ['tomamos', 'tomábamos'], ans: 'tomábamos', why: 'Habitual past routine (siempre) → imperfect.' },
    { q: 'Anoche no ___ dormir bien.', en: 'Last night I could not sleep well.', choices: ['pude', 'podía'], ans: 'pude', why: 'Specific completed attempt last night (no pude = failed to) → preterite.' },
    { q: 'En 2019 ___ a mi mejor amigo en Madrid.', en: 'In 2019 I met my best friend in Madrid.', choices: ['conocí', 'conocía'], ans: 'conocí', why: 'conocer in preterite = met for the first time; imperfect = already knew.' },
    { q: 'Hacía sol y los pájaros ___.', en: 'It was sunny and the birds were singing.', choices: ['cantaron', 'cantaban'], ans: 'cantaban', why: 'Setting the scene / weather and background → imperfect.' },
    { q: 'Me levanté, me duché y ___ de casa.', en: 'I got up, showered, and left the house.', choices: ['salí', 'salía'], ans: 'salí', why: 'Sequence of completed actions in a chain → preterite.' },
  ];

  const GENDER = [
    { q: '___ problema', en: 'the problem', choices: ['el', 'la'], ans: 'el', why: 'Greek-origin nouns ending in -ma (el problema, el tema, el sistema, el clima) are masculine!' },
    { q: '___ mano', en: 'the hand', choices: ['el', 'la'], ans: 'la', why: 'Classic exception: la mano ends in -o but is feminine.' },
    { q: '___ canción', en: 'the song', choices: ['el', 'la'], ans: 'la', why: 'Nouns ending in -ción and -sión are always feminine.' },
    { q: '___ ciudad', en: 'the city', choices: ['el', 'la'], ans: 'la', why: 'Nouns ending in -dad and -tad (la ciudad, la verdad, la libertad) are feminine.' },
    { q: '___ mapa', en: 'the map', choices: ['el', 'la'], ans: 'el', why: 'el mapa is masculine (un mapa grande).' },
    { q: '___ día', en: 'the day', choices: ['el', 'la'], ans: 'el', why: 'el día is masculine (¡buenos días!).' },
    { q: '___ foto', en: 'the photo', choices: ['el', 'la'], ans: 'la', why: 'Short for la fotografía, so la foto stays feminine.' },
    { q: '___ idioma', en: 'the language', choices: ['el', 'la'], ans: 'el', why: 'Greek -ma noun: el idioma is masculine (un idioma nuevo).' },
    { q: '___ agua fría', en: 'the cold water', choices: ['el', 'la'], ans: 'el', why: 'agua is feminine (agua fría, las aguas), but takes "el" in the singular before stressed "a-"!' },
    { q: '___ moto', en: 'the motorbike', choices: ['el', 'la'], ans: 'la', why: 'Short for la motocicleta, so la moto is feminine.' },
    { q: '___ planeta', en: 'the planet', choices: ['el', 'la'], ans: 'el', why: 'Greek -ta noun: el planeta is masculine.' },
    { q: '___ costumbre', en: 'the custom / habit', choices: ['el', 'la'], ans: 'la', why: 'Nouns ending in -umbre (la costumbre, la legumbre) are feminine.' },
    { q: '___ sofá', en: 'the sofa', choices: ['el', 'la'], ans: 'el', why: 'el sofá is masculine (un sofá cómodo).' },
    { q: '___ radio', en: 'the radio (broadcast)', choices: ['el', 'la'], ans: 'la', why: 'Short for la radiodifusión; la radio is feminine in standard Spanish.' },
    { q: '___ viaje', en: 'the trip', choices: ['el', 'la'], ans: 'el', why: 'Nouns ending in -aje (el viaje, el equipaje, el paisaje) are masculine.' },
    { q: '___ universidad', en: 'the university', choices: ['el', 'la'], ans: 'la', why: 'Ends in -dad → feminine.' },
    { q: '___ clima', en: 'the climate', choices: ['el', 'la'], ans: 'el', why: 'Greek -ma noun → masculine (el clima cálido).' },
    { q: '___ noche', en: 'the night', choices: ['el', 'la'], ans: 'la', why: 'la noche is feminine (buenas noches).' },
  ];

  const CHEATSHEET = [
    {
      level: 'A1',
      pattern: 'ser vs estar',
      summary: 'Essence & identity (DOCTOR) vs state & location (PLACE)',
      rule: 'Use ser for Description, Occupation, Characteristic, Time, Origin, Relationship — plus where events take place. Use estar for Position, Location, Action (-ndo), Condition, Emotion.',
      examples: [
        ['Soy profesor y soy de Sevilla.', 'I am a teacher and I am from Seville.'],
        ['Estoy en Sevilla pero estoy cansado.', 'I am in Seville but I am tired.'],
      ],
      note: 'Watch meaning-changers: ser listo (clever) vs estar listo (ready); ser aburrido (boring) vs estar aburrido (bored).',
    },
    {
      level: 'A1',
      pattern: 'gustar (me gusta / me gustan)',
      summary: 'The thing liked is the subject, not the person',
      rule: 'Literally "it pleases me". Use gusta with a singular noun or infinitive, and gustan with a plural noun. Pronouns: me, te, le, nos, os, les.',
      examples: [
        ['Me gusta el café y me gusta caminar.', 'I like coffee and I like walking.'],
        ['¿Te gustan las tapas?', 'Do you like tapas?'],
      ],
      note: 'Same pattern works for encantar (love), interesar (interest), doler (hurt), importar (matter).',
    },
    {
      level: 'A1',
      pattern: 'ir a + infinitive',
      summary: 'Immediate future ("going to do")',
      rule: 'Conjugate ir in the present (voy, vas, va, vamos, vais, van) + a + infinitive. Used more often than the simple future in everyday speech.',
      examples: [
        ['Voy a estudiar esta tarde.', 'I am going to study this afternoon.'],
        ['Vamos a pedir la cuenta.', 'We are going to ask for the bill.'],
      ],
    },
    {
      level: 'A1',
      pattern: 'hay vs está(n)',
      summary: '"There is/are" (existence) vs "is located" (specific)',
      rule: 'Use hay (invariant!) with indefinite nouns (un, una, muchos, no article). Use está/están with definite nouns (el, la, mi, proper names).',
      examples: [
        ['Hay una farmacia cerca de aquí.', 'There is a pharmacy near here.'],
        ['La farmacia está en la esquina.', 'The pharmacy is on the corner.'],
      ],
    },
    {
      level: 'A1',
      pattern: 'tener que + infinitive',
      summary: 'Personal obligation ("have to")',
      rule: 'Conjugate tener + que + infinitive for what someone has to do. For general "one must", use hay que + infinitive.',
      examples: [
        ['Tengo que trabajar mañana.', 'I have to work tomorrow.'],
        ['Hay que reservar mesa los sábados.', 'You have to book a table on Saturdays.'],
      ],
    },
    {
      level: 'A1',
      pattern: 'Noun gender (el / la)',
      summary: '-o/-aje/-ma → masculine; -a/-ción/-dad → feminine',
      rule: 'Most nouns follow their endings, with a small set of high-frequency exceptions worth memorizing.',
      examples: [
        ['el problema, el idioma, el mapa, el día', 'Masculine nouns ending in -a'],
        ['la mano, la foto, la moto, la radio', 'Feminine nouns ending in -o'],
      ],
      note: 'Feminine nouns starting with stressed a-/ha- take "el" in singular (el agua fría, el águila), but stay feminine in adjectives and plural (las aguas).',
    },
    {
      level: 'A2',
      pattern: 'Reflexive verbs (me / te / se / nos)',
      summary: 'Subject acts on itself (daily routines & emotional shifts)',
      rule: 'Put the reflexive pronoun before a conjugated verb (me levanto), or attach it to an infinitive / gerund / affirmative command (voy a levantarme, levántate).',
      examples: [
        ['Me ducho antes de salir.', 'I shower before leaving.'],
        ['¿A qué hora te acuestas?', 'What time do you go to bed?'],
      ],
    },
    {
      level: 'A2',
      pattern: 'Direct & indirect object pronouns',
      summary: 'lo / la / los / las (direct) · me / te / le / nos / les (indirect)',
      rule: 'Pronouns go before the conjugated verb. When indirect + direct appear together, indirect comes first (me lo da). "le/les" before "lo/la/los/las" turns into "se" (se lo doy)!',
      examples: [
        ['¿Tienes el libro? — Sí, lo tengo.', 'Do you have the book? — Yes, I have it.'],
        ['Se lo envié ayer.', 'I sent it to him/her yesterday.'],
      ],
    },
    {
      level: 'A2',
      pattern: 'Pretérito perfecto (he hablado)',
      summary: 'Recent past connected to now ("have done")',
      rule: 'Present of haber (he, has, ha, hemos, habéis, han) + past participle (-ado / -ido). In Spain, standard for "today / this week / ever".',
      examples: [
        ['Hoy he desayunado tostadas.', 'Today I had toast for breakfast.'],
        ['¿Alguna vez has estado en México?', 'Have you ever been to Mexico?'],
      ],
      note: 'Key irregular participles: hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto, muerto.',
    },
    {
      level: 'A2',
      pattern: 'saber vs conocer',
      summary: 'Facts & skills (saber) vs people & places (conocer)',
      rule: 'Use saber for facts, information, and saber + infinitive (know how to). Use conocer for being familiar with a person, place, or work.',
      examples: [
        ['Sé nadar, pero no sé dónde está la piscina.', 'I know how to swim, but I do not know where the pool is.'],
        ['¿Conoces a Marta? Conozco bien Bilbao.', 'Do you know Marta? I know Bilbao well.'],
      ],
    },
    {
      level: 'A2',
      pattern: 'Comparatives (más / menos ... que)',
      summary: 'Comparing qualities & quantities',
      rule: 'más/menos + adjective/noun + que; tan + adjective + como (as ... as). Before a number, use "más de" (más de diez euros).',
      examples: [
        ['Madrid es más grande que Valencia.', 'Madrid is bigger than Valencia.'],
        ['Este bar es tan bueno como el otro.', 'This bar is as good as the other one.'],
      ],
      note: 'Irregulars: mejor (better), peor (worse), mayor (older), menor (younger).',
    },
    {
      level: 'B1',
      pattern: 'Pretérito indefinido vs Imperfecto',
      summary: 'Completed events (indefinido) vs background & habits (imperfecto)',
      rule: 'Think of a movie: imperfect paints the scenery, weather, age, time, and ongoing actions; preterite moves the plot forward with completed events.',
      examples: [
        ['Llovía mucho cuando salí de casa.', 'It was raining hard when I left the house.'],
        ['De pequeño iba a la playa cada verano.', 'As a kid I used to go to the beach every summer.'],
      ],
    },
    {
      level: 'B1',
      pattern: 'por vs para',
      summary: 'Cause, exchange, duration, path (por) vs goal, deadline, recipient (para)',
      rule: 'por looks back at the cause/means/duration; para points forward toward the destination, recipient, deadline, or purpose.',
      examples: [
        ['Compré flores para ti por tu cumpleaños.', 'I bought flowers for you because of your birthday.'],
        ['Estudio para aprender; caminé por la plaza.', 'I study in order to learn; I walked through the square.'],
      ],
    },
    {
      level: 'B1',
      pattern: 'acabar de + infinitive',
      summary: 'Just finished doing something',
      rule: 'Present of acabar + de + infinitive = "have just done". Imperfect (acababa de) = "had just done".',
      examples: [
        ['Acabo de llegar a casa.', 'I just got home.'],
        ['Acabábamos de cenar cuando llamaste.', 'We had just finished dinner when you called.'],
      ],
    },
    {
      level: 'B1',
      pattern: 'llevar + gerundio / tiempo',
      summary: '"Have been doing for X time"',
      rule: 'llevar + duration + gerundio expresses how long an ongoing action has lasted without using "he estado".',
      examples: [
        ['Llevo dos años estudiando español.', 'I have been studying Spanish for two years.'],
        ['¿Cuánto tiempo llevas viviendo aquí?', 'How long have you been living here?'],
      ],
    },
    {
      level: 'B1',
      pattern: 'Impersonal "se"',
      summary: '"One / people / you" in general',
      rule: 'se + 3rd-person singular (or plural if the noun is plural) expresses general rules, signs, and passive-like statements.',
      examples: [
        ['Aquí se habla español.', 'Spanish is spoken here.'],
        ['Se venden pisos en este barrio.', 'Apartments are sold in this neighbourhood.'],
      ],
    },
    {
      level: 'B2',
      pattern: 'Presente de subjuntivo (WEIRDO)',
      summary: 'Wishes, Emotions, Impersonal, Requests, Doubt, Ojalá',
      rule: 'Triggered when the main clause expresses desire, emotion, doubt, or recommendation AND the subject changes after "que".',
      examples: [
        ['Espero que tengas buen viaje.', 'I hope you have a good trip.'],
        ['No creo que sea una buena idea.', 'I do not think it is a good idea.'],
      ],
      note: 'If the subject stays the same, use an infinitive instead: "Quiero ir" (not *Quiero que vaya).',
    },
    {
      level: 'B2',
      pattern: 'cuando + subjuntivo (future)',
      summary: 'Future time clauses require the subjunctive',
      rule: 'Use indicative after cuando for habits or past events, but present subjunctive when referring to a future event that has not happened yet.',
      examples: [
        ['Cuando tengo tiempo, leo.', 'When(ever) I have time, I read. (habit → indicative)'],
        ['Cuando tengas tiempo, llámame.', 'When you have time, call me. (future → subjunctive)'],
      ],
    },
    {
      level: 'B2',
      pattern: 'si + imperfecto de subjuntivo → condicional',
      summary: 'Hypothetical "if I were / had ..., I would ..."',
      rule: 'Imperfect subjunctive (-ra / -se, built from 3rd-person plural preterite: tuvieron → tuviera) in the si-clause, conditional in the result clause.',
      examples: [
        ['Si tuviera más tiempo, aprendería guitarra.', 'If I had more time, I would learn guitar.'],
        ['Si fuera tú, aceptaría el trabajo.', 'If I were you, I would accept the job.'],
      ],
    },
    {
      level: 'B2',
      pattern: 'pero vs sino (que)',
      summary: '"but" (addition) vs "but rather" (correction)',
      rule: 'Use sino after a negative statement to replace/correct it. Use sino que when a conjugated verb follows.',
      examples: [
        ['No es café, sino té.', 'It is not coffee, but rather tea.'],
        ['No solo habla español, sino que también escribe poemas.', 'She not only speaks Spanish, but also writes poems.'],
      ],
    },
  ];

  const Curriculum = global.VecesCurriculum || (typeof require !== 'undefined' ? require('./curriculum-data.js') : null);
  if (Curriculum) {
    const have = new Set(CHEATSHEET.map((c) => c.pattern.toLowerCase()));
    for (const g of Curriculum.GRAMMAR_POINTS) {
      if (!have.has(g.pattern.toLowerCase())) CHEATSHEET.push(g);
    }
    const LV = { A1: 0, A2: 1, B1: 2, B2: 3 };
    CHEATSHEET.sort((a, b) => LV[a.level] - LV[b.level]);
  }

  global.VecesGrammarData = {
    SER_ESTAR,
    POR_PARA,
    PRETERITE_IMPERFECT,
    GENDER,
    CHEATSHEET,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesGrammarData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
