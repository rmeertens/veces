// Curated Spanish verb library grouped into CEFR A1–B2 themed chunks,
// each with English meaning, verb pattern tag, and a natural example sentence.
(function (global) {
  'use strict';

  const VERB_CHAPTERS = [
    {
      id: 'a1-essentials',
      title: 'A1 · Essential Verbs',
      sub: 'ser, estar, tener, ir, hacer, hablar, comer, vivir',
      level: 'A1',
      defaultTenses: ['present'],
      verbs: [
        { inf: 'ser', en: 'to be (essence / identity)', group: 'irregular', ex: 'Soy de Madrid.', exEn: 'I am from Madrid.' },
        { inf: 'estar', en: 'to be (state / location)', group: 'irregular', ex: '¿Dónde está la estación?', exEn: 'Where is the station?' },
        { inf: 'tener', en: 'to have', group: 'irregular', ex: 'Tengo dos hermanos.', exEn: 'I have two brothers.' },
        { inf: 'ir', en: 'to go', group: 'irregular', ex: 'Vamos al mercado.', exEn: 'We are going to the market.' },
        { inf: 'hacer', en: 'to do / to make', group: 'irregular', ex: '¿Qué haces hoy?', exEn: 'What are you doing today?' },
        { inf: 'hablar', en: 'to speak / to talk', group: '-ar', ex: 'Hablo un poco de español.', exEn: 'I speak a little Spanish.' },
        { inf: 'comer', en: 'to eat', group: '-er', ex: 'Comemos tapas los viernes.', exEn: 'We eat tapas on Fridays.' },
        { inf: 'vivir', en: 'to live', group: '-ir', ex: 'Viven cerca del mar.', exEn: 'They live near the sea.' },
      ],
    },
    {
      id: 'a1-daily',
      title: 'A1 · Regular Daily Verbs',
      sub: 'trabajar, estudiar, beber, leer, escribir, abrir, comprar, escuchar',
      level: 'A1',
      defaultTenses: ['present'],
      verbs: [
        { inf: 'trabajar', en: 'to work', group: '-ar', ex: 'Trabajo desde casa.', exEn: 'I work from home.' },
        { inf: 'estudiar', en: 'to study', group: '-ar', ex: 'Estudias español cada día.', exEn: 'You study Spanish every day.' },
        { inf: 'comprar', en: 'to buy', group: '-ar', ex: 'Compramos pan fresco.', exEn: 'We buy fresh bread.' },
        { inf: 'escuchar', en: 'to listen to', group: '-ar', ex: 'Escucho música en el tren.', exEn: 'I listen to music on the train.' },
        { inf: 'beber', en: 'to drink', group: '-er', ex: 'Bebe café sin azúcar.', exEn: 'She drinks coffee without sugar.' },
        { inf: 'leer', en: 'to read', group: '-er', ex: 'Leo una novela corta.', exEn: 'I read a short novel.' },
        { inf: 'escribir', en: 'to write', group: '-ir', ex: 'Escribo una postal.', exEn: 'I write a postcard.' },
        { inf: 'abrir', en: 'to open', group: '-ir', ex: 'La tienda abre a las nueve.', exEn: 'The shop opens at nine.' },
      ],
    },
    {
      id: 'a2-stem-changers',
      title: 'A2 · Stem-Changing Verbs',
      sub: 'querer, poder, pensar, volver, dormir, pedir, empezar, jugar',
      level: 'A2',
      defaultTenses: ['present', 'preterite'],
      verbs: [
        { inf: 'querer', en: 'to want / to love', group: 'e→ie', ex: 'Quiero un café con leche.', exEn: 'I want a coffee with milk.' },
        { inf: 'poder', en: 'to be able to / can', group: 'o→ue', ex: '¿Puedes ayudarme?', exEn: 'Can you help me?' },
        { inf: 'pensar', en: 'to think', group: 'e→ie', ex: 'Pienso que tienes razón.', exEn: 'I think you are right.' },
        { inf: 'empezar', en: 'to start / to begin', group: 'e→ie', ex: 'La película empieza ahora.', exEn: 'The movie starts now.' },
        { inf: 'volver', en: 'to return / to come back', group: 'o→ue', ex: 'Volvemos el domingo.', exEn: 'We come back on Sunday.' },
        { inf: 'dormir', en: 'to sleep', group: 'o→ue', ex: 'Duermo ocho horas.', exEn: 'I sleep eight hours.' },
        { inf: 'pedir', en: 'to ask for / to order', group: 'e→i', ex: 'Pido unas patatas bravas.', exEn: 'I order some patatas bravas.' },
        { inf: 'jugar', en: 'to play (a game/sport)', group: 'u→ue', ex: 'Juegan al fútbol los sábados.', exEn: 'They play football on Saturdays.' },
      ],
    },
    {
      id: 'a2-irregulars',
      title: 'A2 · High-Frequency Irregulars',
      sub: 'decir, venir, poner, salir, dar, ver, saber, conocer',
      level: 'A2',
      defaultTenses: ['present', 'preterite'],
      verbs: [
        { inf: 'decir', en: 'to say / to tell', group: 'irregular', ex: 'Siempre dices la verdad.', exEn: 'You always tell the truth.' },
        { inf: 'venir', en: 'to come', group: 'irregular', ex: '¿Vienes a la cena?', exEn: 'Are you coming to dinner?' },
        { inf: 'poner', en: 'to put / to set', group: 'irregular', ex: 'Pongo la mesa.', exEn: 'I set the table.' },
        { inf: 'salir', en: 'to go out / to leave', group: 'irregular', ex: 'Salgo de casa a las ocho.', exEn: 'I leave home at eight.' },
        { inf: 'dar', en: 'to give', group: 'irregular', ex: 'Te doy mi número.', exEn: 'I give you my number.' },
        { inf: 'ver', en: 'to see / to watch', group: 'irregular', ex: 'Vemos una serie juntos.', exEn: 'We watch a series together.' },
        { inf: 'saber', en: 'to know (facts / how to)', group: 'irregular', ex: 'No sé dónde están las llaves.', exEn: 'I do not know where the keys are.' },
        { inf: 'conocer', en: 'to know (people / places)', group: '-cer', ex: 'Conozco un bar estupendo.', exEn: 'I know a great bar.' },
      ],
    },
    {
      id: 'a2-reflexives',
      title: 'A2 · Daily Reflexive Verbs',
      sub: 'llamarse, levantarse, ducharse, acostarse, vestirse, sentirse, quedarse',
      level: 'A2',
      defaultTenses: ['present', 'preterite'],
      verbs: [
        { inf: 'llamarse', en: 'to be called', group: 'reflexive', ex: 'Me llamo Lucía.', exEn: 'My name is Lucía.' },
        { inf: 'levantarse', en: 'to get up', group: 'reflexive', ex: 'Me levanto temprano.', exEn: 'I get up early.' },
        { inf: 'ducharse', en: 'to take a shower', group: 'reflexive', ex: 'Se ducha antes de desayunar.', exEn: 'He showers before breakfast.' },
        { inf: 'acostarse', en: 'to go to bed', group: 'reflexive o→ue', ex: 'Nos acostamos tarde.', exEn: 'We go to bed late.' },
        { inf: 'vestirse', en: 'to get dressed', group: 'reflexive e→i', ex: 'Me visto rápido.', exEn: 'I get dressed quickly.' },
        { inf: 'sentirse', en: 'to feel', group: 'reflexive e→ie', ex: 'Hoy me siento genial.', exEn: 'Today I feel great.' },
        { inf: 'quedarse', en: 'to stay', group: 'reflexive', ex: 'Me quedo en casa hoy.', exEn: 'I am staying home today.' },
        { inf: 'irse', en: 'to leave / to head off', group: 'reflexive irreg.', ex: 'Ya nos vamos.', exEn: 'We are heading off now.' },
      ],
    },
    {
      id: 'b1-past-tenses',
      title: 'B1 · Past Tenses & Spelling Changes',
      sub: 'buscar, llegar, empezar, traer, oír, caer, seguir, preferir',
      level: 'B1',
      defaultTenses: ['preterite', 'imperfect'],
      verbs: [
        { inf: 'buscar', en: 'to look for', group: '-car', ex: 'Busqué las gafas por todas partes.', exEn: 'I looked for the glasses everywhere.' },
        { inf: 'llegar', en: 'to arrive', group: '-gar', ex: 'Llegué justo a tiempo.', exEn: 'I arrived just in time.' },
        { inf: 'traer', en: 'to bring', group: 'irregular', ex: 'Traje vino para la cena.', exEn: 'I brought wine for dinner.' },
        { inf: 'oír', en: 'to hear', group: 'irregular', ex: 'Oímos un ruido extraño.', exEn: 'We heard a strange noise.' },
        { inf: 'caer', en: 'to fall', group: 'irregular', ex: 'La taza cayó al suelo.', exEn: 'The cup fell to the floor.' },
        { inf: 'seguir', en: 'to follow / to keep going', group: 'e→i', ex: 'Siguió caminando bajo la lluvia.', exEn: 'She kept walking in the rain.' },
        { inf: 'preferir', en: 'to prefer', group: 'e→ie / e→i', ex: 'Prefirió quedarse en Sevilla.', exEn: 'He preferred to stay in Seville.' },
        { inf: 'conducir', en: 'to drive', group: '-cir irreg.', ex: 'Conduje hasta la costa.', exEn: 'I drove to the coast.' },
      ],
    },
    {
      id: 'b1-future-conditional',
      title: 'B1 · Future & Conditional',
      sub: 'viajar, poder, tener, hacer, decir, saber, salir, venir',
      level: 'B1',
      defaultTenses: ['future', 'conditional'],
      verbs: [
        { inf: 'viajar', en: 'to travel', group: '-ar', ex: 'El año que viene viajaré a México.', exEn: 'Next year I will travel to Mexico.' },
        { inf: 'aprender', en: 'to learn', group: '-er', ex: 'Aprenderás muy rápido.', exEn: 'You will learn very fast.' },
        { inf: 'poder', en: 'to be able to', group: 'irreg. stem', ex: '¿Podrías repetir eso?', exEn: 'Could you repeat that?' },
        { inf: 'tener', en: 'to have', group: 'irreg. stem', ex: 'Tendremos más tiempo mañana.', exEn: 'We will have more time tomorrow.' },
        { inf: 'hacer', en: 'to do / to make', group: 'irreg. stem', ex: 'Haría lo mismo en tu lugar.', exEn: 'I would do the same in your place.' },
        { inf: 'decir', en: 'to say / to tell', group: 'irreg. stem', ex: 'Te diré el secreto luego.', exEn: 'I will tell you the secret later.' },
        { inf: 'saber', en: 'to know', group: 'irreg. stem', ex: 'Pronto sabremos la respuesta.', exEn: 'Soon we will know the answer.' },
        { inf: 'salir', en: 'to leave / to go out', group: 'irreg. stem', ex: 'El tren saldrá a las diez.', exEn: 'The train will leave at ten.' },
      ],
    },
    {
      id: 'b2-subjunctive',
      title: 'B2 · Present Subjunctive',
      sub: 'espero que..., quiero que..., es importante que...',
      level: 'B2',
      defaultTenses: ['subjunctive'],
      verbs: [
        { inf: 'hablar', en: 'to speak', group: '-ar', ex: 'Espero que hables con ella.', exEn: 'I hope you speak with her.' },
        { inf: 'tener', en: 'to have', group: 'irregular', ex: 'Ojalá tengas un buen viaje.', exEn: 'Hopefully you have a good trip.' },
        { inf: 'ser', en: 'to be', group: 'irregular', ex: 'No creo que sea difícil.', exEn: 'I do not think it is difficult.' },
        { inf: 'ir', en: 'to go', group: 'irregular', ex: 'Quiero que vayas conmigo.', exEn: 'I want you to go with me.' },
        { inf: 'hacer', en: 'to do / to make', group: 'irregular', ex: 'Es mejor que lo hagas hoy.', exEn: 'It is better that you do it today.' },
        { inf: 'saber', en: 'to know', group: 'irregular', ex: 'Dudo que sepan la hora.', exEn: 'I doubt they know the time.' },
        { inf: 'poder', en: 'to be able to', group: 'o→ue', ex: 'Espero que puedas venir.', exEn: 'I hope you can come.' },
        { inf: 'pedir', en: 'to ask for / to order', group: 'e→i', ex: 'Te recomiendo que pidas paella.', exEn: 'I recommend that you order paella.' },
      ],
    },
    {
      id: 'a2-preterite-regular',
      title: 'A2 · Regular Preterite',
      sub: 'cenar, tomar, pagar, sacar, cruzar, conocer, recibir, decidir',
      level: 'A2',
      defaultTenses: ['preterite'],
      verbs: [
        { inf: 'cenar', en: 'to have dinner', group: '-ar', ex: 'Anoche cenamos en casa.', exEn: 'Last night we had dinner at home.' },
        { inf: 'tomar', en: 'to take / to have (a drink)', group: '-ar', ex: 'Tomé un café con Ana.', exEn: 'I had a coffee with Ana.' },
        { inf: 'pagar', en: 'to pay', group: '-gar', ex: 'Pagué con tarjeta.', exEn: 'I paid by card.' },
        { inf: 'sacar', en: 'to take out', group: '-car', ex: 'Saqué dinero del cajero.', exEn: 'I took money out of the cash machine.' },
        { inf: 'cruzar', en: 'to cross', group: '-zar', ex: 'Crucé la calle corriendo.', exEn: 'I ran across the street.' },
        { inf: 'conocer', en: 'to know / to meet', group: '-cer', ex: 'Conocí a Luis en 2019.', exEn: 'I met Luis in 2019.' },
        { inf: 'recibir', en: 'to receive', group: '-ir', ex: 'Recibimos tu mensaje ayer.', exEn: 'We got your message yesterday.' },
        { inf: 'decidir', en: 'to decide', group: '-ir', ex: 'Decidieron quedarse.', exEn: 'They decided to stay.' },
      ],
    },
    {
      id: 'a2-preterite-irregular',
      title: 'A2 · Irregular Preterite',
      sub: 'fui, estuve, tuve, hice, pude, puse, vine, dije, di, vi',
      level: 'A2',
      defaultTenses: ['preterite'],
      verbs: [
        { inf: 'ir', en: 'to go', group: 'irregular', ex: 'Fuimos a Cádiz en tren.', exEn: 'We went to Cádiz by train.' },
        { inf: 'ser', en: 'to be', group: 'irregular', ex: 'Fue un día perfecto.', exEn: 'It was a perfect day.' },
        { inf: 'estar', en: 'to be (state / location)', group: 'irregular', ex: 'Estuve enfermo dos días.', exEn: 'I was ill for two days.' },
        { inf: 'tener', en: 'to have', group: 'irregular', ex: 'Tuvimos mucha suerte.', exEn: 'We were very lucky.' },
        { inf: 'hacer', en: 'to do / to make', group: 'irregular', ex: '¿Qué hiciste ayer?', exEn: 'What did you do yesterday?' },
        { inf: 'poder', en: 'to be able to', group: 'irregular', ex: 'No pude dormir.', exEn: 'I could not sleep.' },
        { inf: 'poner', en: 'to put', group: 'irregular', ex: 'Puse las llaves en la mesa.', exEn: 'I put the keys on the table.' },
        { inf: 'venir', en: 'to come', group: 'irregular', ex: 'Vinieron en coche.', exEn: 'They came by car.' },
        { inf: 'decir', en: 'to say / to tell', group: 'irregular', ex: 'Me dijo la verdad.', exEn: 'He told me the truth.' },
        { inf: 'dar', en: 'to give', group: 'irregular', ex: 'Le di un regalo.', exEn: 'I gave her a gift.' },
        { inf: 'ver', en: 'to see', group: 'irregular', ex: 'Vimos una película.', exEn: 'We watched a film.' },
        { inf: 'traer', en: 'to bring', group: 'irregular', ex: 'Trajeron vino.', exEn: 'They brought wine.' },
      ],
    },
    {
      id: 'a2-imperfect',
      title: 'A2 · Imperfect (used to…)',
      sub: 'era, iba, veía + regular -aba / -ía',
      level: 'A2',
      defaultTenses: ['imperfect'],
      verbs: [
        { inf: 'ser', en: 'to be', group: 'irregular', ex: 'Éramos muy felices.', exEn: 'We were very happy.' },
        { inf: 'ir', en: 'to go', group: 'irregular', ex: 'Iba al colegio a pie.', exEn: 'I used to walk to school.' },
        { inf: 'ver', en: 'to see', group: 'irregular', ex: 'Veíamos dibujos animados.', exEn: 'We used to watch cartoons.' },
        { inf: 'tener', en: 'to have', group: 'irregular', ex: 'Tenía un perro.', exEn: 'I had a dog.' },
        { inf: 'jugar', en: 'to play', group: 'u→ue', ex: 'Jugábamos en la calle.', exEn: 'We used to play in the street.' },
        { inf: 'vivir', en: 'to live', group: '-ir', ex: 'Vivían en un pueblo.', exEn: 'They lived in a village.' },
        { inf: 'estar', en: 'to be (state / location)', group: 'irregular', ex: 'Estaba muy cansada.', exEn: 'I was very tired.' },
        { inf: 'hacer', en: 'to do / to make', group: 'irregular', ex: 'Hacía mucho frío.', exEn: 'It was very cold.' },
      ],
    },
    {
      id: 'b1-everyday',
      title: 'B1 · Useful Stem & Spelling Changers',
      sub: 'encontrar, perder, recordar, entender, elegir, construir, ofrecer, conseguir',
      level: 'B1',
      defaultTenses: ['present', 'preterite'],
      verbs: [
        { inf: 'encontrar', en: 'to find', group: 'o→ue', ex: 'No encuentro las gafas.', exEn: 'I cannot find my glasses.' },
        { inf: 'perder', en: 'to lose / to miss', group: 'e→ie', ex: 'Perdimos el tren.', exEn: 'We missed the train.' },
        { inf: 'recordar', en: 'to remember', group: 'o→ue', ex: '¿Recuerdas su nombre?', exEn: 'Do you remember his name?' },
        { inf: 'entender', en: 'to understand', group: 'e→ie', ex: 'No entiendo la pregunta.', exEn: 'I do not understand the question.' },
        { inf: 'elegir', en: 'to choose', group: 'e→i, -gir', ex: 'Elijo el menú del día.', exEn: 'I choose the set menu.' },
        { inf: 'construir', en: 'to build', group: '-uir', ex: 'Construyen un hotel nuevo.', exEn: 'They are building a new hotel.' },
        { inf: 'ofrecer', en: 'to offer', group: '-cer', ex: 'Te ofrezco mi ayuda.', exEn: 'I offer you my help.' },
        { inf: 'conseguir', en: 'to get / to manage', group: 'e→i, -guir', ex: 'Consiguió el trabajo.', exEn: 'She got the job.' },
      ],
    },
    {
      id: 'b2-opinion',
      title: 'B2 · Opinion, Emotion & Influence',
      sub: 'creer, dudar, esperar, sentir, recomendar, sugerir, proponer, mantener',
      level: 'B2',
      defaultTenses: ['subjunctive', 'conditional'],
      verbs: [
        { inf: 'creer', en: 'to believe / to think', group: '-er', ex: 'No creo que venga.', exEn: 'I do not think he will come.' },
        { inf: 'dudar', en: 'to doubt', group: '-ar', ex: 'Dudo que lo sepa.', exEn: 'I doubt she knows.' },
        { inf: 'esperar', en: 'to hope / to wait', group: '-ar', ex: 'Espero que estés bien.', exEn: 'I hope you are well.' },
        { inf: 'sentir', en: 'to feel / to be sorry', group: 'e→ie / e→i', ex: 'Siento que no puedas venir.', exEn: 'I am sorry you cannot come.' },
        { inf: 'recomendar', en: 'to recommend', group: 'e→ie', ex: 'Te recomiendo que lo pruebes.', exEn: 'I recommend you try it.' },
        { inf: 'sugerir', en: 'to suggest', group: 'e→ie / e→i', ex: 'Sugiero que esperemos.', exEn: 'I suggest we wait.' },
        { inf: 'proponer', en: 'to propose', group: 'irregular (poner)', ex: 'Propongo que salgamos ya.', exEn: 'I propose we leave now.' },
        { inf: 'mantener', en: 'to maintain / to keep', group: 'irregular (tener)', ex: 'Mantengo lo que dije.', exEn: 'I stand by what I said.' },
      ],
    },
  ];

  // Deduplicated flat list of all verbs for Custom Builder & Verb Chart lookup
  const LEVEL_ORDER = { A1: 0, A2: 1, B1: 2, B2: 3 };
  VERB_CHAPTERS.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

  const ALL_VERBS_MAP = new Map();
  for (const ch of VERB_CHAPTERS) {
    for (const v of ch.verbs) {
      if (!ALL_VERBS_MAP.has(v.inf)) {
        ALL_VERBS_MAP.set(v.inf, { ...v, level: ch.level });
      }
    }
  }
  const ALL_VERBS = Array.from(ALL_VERBS_MAP.values());

  global.VecesVerbsData = {
    VERB_CHAPTERS,
    ALL_VERBS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesVerbsData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
