// Graded CEFR A1–B2 Spanish sentences for translation practice with SRS.
(function (global) {
  'use strict';

  const SENTENCES = [
    // A1
    { id: 'a1-1', level: 'A1', topic: 'Basics', es: 'Me llamo Carlos y vivo en Valencia.', en: 'My name is Carlos and I live in Valencia.', note: 'llamarse + vivir' },
    { id: 'a1-2', level: 'A1', topic: 'Basics', es: '¿Dónde está la estación de tren?', en: 'Where is the train station?', note: 'estar for location' },
    { id: 'a1-3', level: 'A1', topic: 'Food', es: 'Quiero un café con leche y una tostada.', en: 'I want a coffee with milk and a piece of toast.', note: 'querer (e→ie)' },
    { id: 'a1-4', level: 'A1', topic: 'Basics', es: 'Hoy hace mucho sol en la playa.', en: 'Today it is very sunny at the beach.', note: 'hacer for weather' },
    { id: 'a1-5', level: 'A1', topic: 'Daily life', es: 'Me gusta caminar por el parque.', en: 'I like walking through the park.', note: 'gustar + infinitive' },
    { id: 'a1-6', level: 'A1', topic: 'Basics', es: 'Hay una farmacia cerca de mi casa.', en: 'There is a pharmacy near my house.', note: 'hay (there is)' },
    { id: 'a1-7', level: 'A1', topic: 'Daily life', es: 'Tengo que trabajar mañana por la mañana.', en: 'I have to work tomorrow morning.', note: 'tener que + inf.' },
    { id: 'a1-8', level: 'A1', topic: 'Plans', es: 'Vamos a cenar tapas esta noche.', en: 'We are going to have tapas for dinner tonight.', note: 'ir a + infinitive' },

    // A2
    { id: 'a2-1', level: 'A2', topic: 'Past', es: 'Ayer compré fruta fresca en el mercado.', en: 'Yesterday I bought fresh fruit at the market.', note: 'pretérito indefinido' },
    { id: 'a2-2', level: 'A2', topic: 'Routine', es: 'Normalmente me levanto a las siete.', en: 'Normally I get up at seven.', note: 'reflexive verb' },
    { id: 'a2-3', level: 'A2', topic: 'Past', es: '¿Alguna vez has estado en Argentina?', en: 'Have you ever been to Argentina?', note: 'pretérito perfecto' },
    { id: 'a2-4', level: 'A2', topic: 'Knowledge', es: 'Sé hablar español, pero no conozco México.', en: 'I know how to speak Spanish, but I do not know Mexico.', note: 'saber vs conocer' },
    { id: 'a2-5', level: 'A2', topic: 'Comparison', es: 'Este restaurante es más barato que el otro.', en: 'This restaurant is cheaper than the other one.', note: 'más ... que' },
    { id: 'a2-6', level: 'A2', topic: 'Pronouns', es: '¿Tienes las entradas? Sí, las tengo aquí.', en: 'Do you have the tickets? Yes, I have them here.', note: 'direct object pronoun' },
    { id: 'a2-7', level: 'A2', topic: 'Past', es: 'El sábado pasado fuimos al cine juntos.', en: 'Last Saturday we went to the cinema together.', note: 'ir in preterite' },
    { id: 'a2-8', level: 'A2', topic: 'Food', es: 'La tortilla está riquísima hoy.', en: 'The tortilla tastes delicious today.', note: 'estar rico' },

    // B1
    { id: 'b1-1', level: 'B1', topic: 'Past', es: 'Cuando era niño, vivíamos cerca de la montaña.', en: 'When I was a child, we used to live near the mountain.', note: 'imperfecto' },
    { id: 'b1-2', level: 'B1', topic: 'Past', es: 'Llovía mucho cuando salí del trabajo.', en: 'It was raining hard when I left work.', note: 'imperfect + preterite' },
    { id: 'b1-3', level: 'B1', topic: 'Time', es: 'Acabo de llegar a la oficina.', en: 'I just arrived at the office.', note: 'acabar de + inf.' },
    { id: 'b1-4', level: 'B1', topic: 'Time', es: 'Llevo dos años estudiando español.', en: 'I have been studying Spanish for two years.', note: 'llevar + gerundio' },
    { id: 'b1-5', level: 'B1', topic: 'Por/Para', es: 'Estudio español para viajar por Sudamérica.', en: 'I study Spanish in order to travel around South America.', note: 'para (goal) + por (through)' },
    { id: 'b1-6', level: 'B1', topic: 'Future', es: 'El año que viene aprenderé a cocinar paella.', en: 'Next year I will learn to cook paella.', note: 'futuro simple' },
    { id: 'b1-7', level: 'B1', topic: 'Polite', es: '¿Podrías hablar un poco más despacio?', en: 'Could you speak a little more slowly?', note: 'condicional' },
    { id: 'b1-8', level: 'B1', topic: 'Impersonal', es: 'En este bar se come muy bien.', en: 'People eat very well at this bar.', note: 'impersonal se' },

    // B2
    { id: 'b2-1', level: 'B2', topic: 'Subjunctive', es: 'Espero que tengas un viaje maravilloso.', en: 'I hope you have a wonderful trip.', note: 'esperar que + subj.' },
    { id: 'b2-2', level: 'B2', topic: 'Subjunctive', es: 'No creo que sea demasiado tarde para reservar.', en: 'I do not think it is too late to book.', note: 'no creer que + subj.' },
    { id: 'b2-3', level: 'B2', topic: 'Subjunctive', es: 'Cuando llegues a casa, escríbeme un mensaje.', en: 'When you get home, write me a message.', note: 'cuando (future) + subj.' },
    { id: 'b2-4', level: 'B2', topic: 'Hypothetical', es: 'Si tuviera más tiempo libre, leería mucho más.', en: 'If I had more free time, I would read much more.', note: 'si + imp. subj. → cond.' },
    { id: 'b2-5', level: 'B2', topic: 'Contrast', es: 'No quiero té, sino un café bien cargado.', en: 'I do not want tea, but rather a strong coffee.', note: 'sino (correction)' },
    { id: 'b2-6', level: 'B2', topic: 'Subjunctive', es: 'Te recomiendo que pruebes las croquetas de jamón.', en: 'I recommend that you try the ham croquetas.', note: 'recomendar que + subj.' },
  ];

  const Curriculum = global.VecesCurriculum || (typeof require !== 'undefined' ? require('./curriculum-data.js') : null);
  if (Curriculum) SENTENCES.push(...Curriculum.SENTENCES);

  global.VecesSentencesData = { SENTENCES };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesSentencesData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
