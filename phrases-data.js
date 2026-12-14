// Everyday Spanish phrases across 8 practical topics with cultural notes.
(function (global) {
  'use strict';

  const PHRASE_TOPICS = [
    {
      id: 'tapas',
      title: 'Tapas & Restaurants',
      sub: 'Ordering, sharing plates, and asking for the bill',
      phrases: [
        { es: '¿Tenéis mesa para dos?', en: 'Do you have a table for two?', note: 'In Latin America: "¿Tienen mesa para dos?"' },
        { es: '¿Me pone un café con leche, por favor?', en: 'Could I have a coffee with milk, please?', note: 'poner is the natural verb at Spanish bars.' },
        { es: '¿Qué nos recomienda de tapas?', en: 'What tapas do you recommend?', note: 'Polite usted form.' },
        { es: 'Para compartir, unas patatas bravas y croquetas.', en: 'To share, some patatas bravas and croquetas.', note: 'Tapas are usually ordered para compartir.' },
        { es: 'Soy vegetariano / vegetariana.', en: 'I am vegetarian.', note: 'Match -o / -a to yourself.' },
        { es: 'La cuenta, por favor.', en: 'The bill, please.', note: 'Waiters rarely bring the bill until you ask!' },
        { es: '¿Se puede pagar con tarjeta?', en: 'Can you pay by card?', note: 'Impersonal se.' },
        { es: '¡Estaba todo buenísimo!', en: 'Everything was delicious!', note: 'Imperfect estaba is standard when complimenting a meal.' },
      ],
    },
    {
      id: 'travel',
      title: 'Travel & Directions',
      sub: 'Trains, buses, hotels, and finding your way',
      phrases: [
        { es: 'Perdone, ¿dónde está la estación de metro?', en: 'Excuse me, where is the metro station?', note: 'Perdona (tú) / Perdone (usted).' },
        { es: '¿Cuánto cuesta un billete de ida y vuelta?', en: 'How much is a round-trip ticket?', note: 'In Latin America: boleto instead of billete.' },
        { es: '¿A qué hora sale el próximo tren?', en: 'What time does the next train leave?', note: 'salir = to depart.' },
        { es: 'Todo recto y luego a la izquierda.', en: 'Straight ahead and then to the left.', note: 'a la derecha = to the right.' },
        { es: 'Tengo una reserva a nombre de…', en: 'I have a reservation under the name…', note: 'Essential for hotels & restaurants.' },
        { es: '¿Está muy lejos andando?', en: 'Is it very far on foot?', note: 'a pie also means on foot.' },
      ],
    },
    {
      id: 'smalltalk',
      title: 'Small Talk & Introductions',
      sub: 'Meeting people and keeping a chat flowing',
      phrases: [
        { es: '¡Hola! ¿Qué tal?', en: 'Hi! How is it going?', note: 'Most natural everyday greeting.' },
        { es: 'Mucho gusto / Encantado.', en: 'Nice to meet you.', note: 'Encantada if female.' },
        { es: '¿A qué te dedicas?', en: 'What do you do for a living?', note: 'More natural than "¿Cuál es tu trabajo?"' },
        { es: 'Estoy aprendiendo español.', en: 'I am learning Spanish.', note: 'estar + gerundio.' },
        { es: '¿Puedes hablar un poco más despacio?', en: 'Can you speak a little more slowly?', note: 'Super useful in real conversations.' },
        { es: '¿Cómo se dice esto en español?', en: 'How do you say this in Spanish?', note: 'Impersonal se.' },
        { es: '¡Qué buena idea!', en: 'What a great idea!', note: '¡Qué + adj + noun! needs no un/una.' },
      ],
    },
    {
      id: 'emergencies',
      title: 'Help & Emergencies',
      sub: 'Pharmacies, lost items, and urgent situations',
      phrases: [
        { es: '¿Puede ayudarme, por favor?', en: 'Can you help me, please?', note: 'Polite request.' },
        { es: 'He perdido mi pasaporte.', en: 'I have lost my passport.', note: 'Pretérito perfecto.' },
        { es: 'Necesito ir a una farmacia.', en: 'I need to go to a pharmacy.', note: 'Look for the glowing green cross.' },
        { es: 'No me encuentro bien.', en: 'I do not feel well.', note: 'encontrarse bien/mal = to feel well/ill.' },
        { es: 'Soy alérgico a los frutos secos.', en: 'I am allergic to nuts.', note: 'alérgica if female.' },
        { es: 'Llame a una ambulancia, por favor.', en: 'Call an ambulance, please.', note: '112 is the EU emergency number.' },
      ],
    },
    {
      id: 'slang',
      title: 'Texting & Everyday Slang',
      sub: 'Natural filler words and casual expressions',
      phrases: [
        { es: '¡Vale! / ¡Dale!', en: 'Okay! / Sounds good!', note: 'Vale in Spain; dale / órale in Latin America.' },
        { es: '¡Qué guay! / ¡Qué padre!', en: 'How cool!', note: 'guay (Spain), padre/chido (Mexico), chévere (Colombia/Venezuela).' },
        { es: 'Me da igual.', en: 'I do not mind / Whatever you prefer.', note: 'Literally "it gives me equal".' },
        { es: '¡No pasa nada!', en: 'No worries! / It is fine!', note: 'The universal Spanish reassurance.' },
        { es: 'Por supuesto / ¡Claro!', en: 'Of course!', note: 'Claro is used constantly in conversation.' },
        { es: 'Oye, una pregunta…', en: 'Hey, quick question…', note: 'Oye (from oír) gently gets someone’s attention.' },
      ],
    },
    {
      id: 'shopping',
      title: 'Shopping & Markets',
      sub: 'Sizes, prices, and browsing politely',
      phrases: [
        { es: 'Solo estoy mirando, gracias.', en: 'I am just looking, thanks.', note: 'Handy when a shop clerk approaches.' },
        { es: '¿Cuánto cuesta esto?', en: 'How much does this cost?', note: 'Or simply "¿Cuánto es?"' },
        { es: '¿Lo tiene en otra talla?', en: 'Do you have it in another size?', note: 'talla = clothing size; número = shoe size.' },
        { es: '¿Dónde están los probadores?', en: 'Where are the fitting rooms?', note: 'probarse = to try on.' },
        { es: 'Me lo llevo.', en: 'I will take it.', note: 'llevarse = to take away / buy.' },
      ],
    },
    {
      id: 'work',
      title: 'Work & Study',
      sub: 'Meetings, schedules, and polite emails',
      phrases: [
        { es: '¿Cuándo nos viene bien reunirnos?', en: 'When is a good time for us to meet?', note: 'venir bien = to suit / be convenient.' },
        { es: 'Te envío el archivo por correo.', en: 'I am sending you the file by email.', note: 'correo electrónico = email.' },
        { es: 'Tengo una duda sobre este punto.', en: 'I have a question about this point.', note: 'duda is softer than pregunta.' },
        { es: 'Muchas gracias de antemano.', en: 'Thank you very much in advance.', note: 'Great email closing.' },
        { es: 'Un saludo cordial.', en: 'Kind regards.', note: 'Standard polite sign-off.' },
      ],
    },
    {
      id: 'regional',
      title: 'Spain vs Latin America',
      sub: 'Everyday words that change across the Spanish-speaking world',
      phrases: [
        { es: 'coche (ES) · carro / auto (LA)', en: 'car', note: 'All understood everywhere.' },
        { es: 'móvil (ES) · celular (LA)', en: 'mobile phone', note: 'celu in casual Latin American Spanish.' },
        { es: 'ordenador (ES) · computadora (LA)', en: 'computer', note: 'compu in casual Latin America.' },
        { es: 'zumo (ES) · jugo (LA)', en: 'juice', note: 'zumo de naranja vs jugo de naranja.' },
        { es: 'patatas (ES) · papas (LA)', en: 'potatoes', note: 'patatas fritas vs papas fritas.' },
        { es: 'coger el autobús (ES) · tomar el camión/colectivo (LA)', en: 'to catch the bus', note: 'Use tomar in Latin America!' },
      ],
    },
  ];

  global.VecesPhrasesData = { PHRASE_TOPICS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesPhrasesData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
