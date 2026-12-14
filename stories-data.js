// Graded A1–B2 Spanish short stories with word-level glosses and comprehension quizzes.
(function (global) {
  'use strict';

  const STORIES = [
    {
      id: 'cafe-sevilla',
      level: 'A1',
      title: 'Un café en Sevilla',
      enTitle: 'A Coffee in Seville',
      summary: 'Marta stops by a sunny corner café before work and meets a new neighbour.',
      lines: [
        { es: 'Es martes por la mañana y hace mucho sol en Sevilla.', en: 'It is Tuesday morning and it is very sunny in Seville.' },
        { es: 'Marta entra en una cafetería pequeña cerca de su casa.', en: 'Marta walks into a small café near her house.' },
        { es: '—Buenos días. Quiero un café con leche y una tostada con tomate, por favor.', en: '“Good morning. I would like a coffee with milk and toast with tomato, please.”' },
        { es: 'El camarero sonríe y responde: —Enseguida.', en: 'The waiter smiles and replies: “Right away.”' },
        { es: 'Marta se sienta en la terraza, junto a un perro muy tranquilo.', en: 'Marta sits on the terrace, next to a very calm dog.' },
        { es: 'Un hombre joven llega con dos cafés y dice: —Perdona, ¿es tu perro?', en: 'A young man arrives with two coffees and says: “Excuse me, is that your dog?”' },
        { es: '—No, es el perro del camarero. Se llama Churro.', en: '“No, it is the waiter’s dog. His name is Churro.”' },
        { es: 'Los dos se ríen y hablan durante veinte minutos antes de ir al trabajo.', en: 'They both laugh and talk for twenty minutes before going to work.' },
      ],
      gloss: {
        martes: 'Tuesday', mañana: 'morning', sol: 'sun', entra: 'enters (entrar)',
        cafetería: 'café / coffee shop', pequeña: 'small', cerca: 'near',
        quiero: 'I want (querer)', leche: 'milk', tostada: 'toast', tomate: 'tomato',
        camarero: 'waiter', sonríe: 'smiles (sonreír)', responde: 'replies (responder)',
        enseguida: 'right away', sienta: 'sits down (sentarse)', terraza: 'outdoor terrace',
        junto: 'next to', perro: 'dog', tranquilo: 'calm / quiet',
        hombre: 'man', joven: 'young', llega: 'arrives (llegar)', perdona: 'excuse me',
        llama: 'is called (llamarse)', ríen: 'laugh (reírse)', durante: 'for / during',
        antes: 'before', trabajo: 'work',
      },
      quiz: [
        { q: 'What does Marta order?', choices: ['Tea and churros', 'Coffee with milk and toast with tomato', 'Orange juice and tortilla'], ans: 1 },
        { q: 'Whose dog is Churro?', choices: ['Marta’s', 'The young man’s', 'The waiter’s'], ans: 2 },
        { q: 'How long do Marta and the young man talk?', choices: ['Twenty minutes', 'Two hours', 'Five minutes'], ans: 0 },
      ],
    },
    {
      id: 'mercado-domingo',
      level: 'A1',
      title: 'El mercado del domingo',
      enTitle: 'The Sunday Market',
      summary: 'Leo buys ingredients to cook gazpacho for his friends.',
      lines: [
        { es: 'Cada domingo, Leo camina hasta el mercado de su barrio.', en: 'Every Sunday, Leo walks to his neighbourhood market.' },
        { es: 'Hoy quiere preparar gazpacho para sus amigos.', en: 'Today he wants to make gazpacho for his friends.' },
        { es: 'Primero compra tomates maduros, un pepino y un pimiento verde.', en: 'First he buys ripe tomatoes, a cucumber, and a green pepper.' },
        { es: '—¿Cuánto cuesta el aceite de oliva? —pregunta Leo.', en: '“How much does the olive oil cost?” asks Leo.' },
        { es: '—Ocho euros la botella —dice la vendedora—. Es muy bueno.', en: '“Eight euros a bottle,” says the vendor. “It is very good.”' },
        { es: 'Leo paga con tarjeta y guarda todo en su mochila.', en: 'Leo pays by card and puts everything in his backpack.' },
        { es: 'Por la tarde, sus amigos prueban el gazpacho y dicen que está delicioso.', en: 'In the afternoon, his friends try the gazpacho and say it is delicious.' },
      ],
      gloss: {
        cada: 'every / each', domingo: 'Sunday', camina: 'walks (caminar)', barrio: 'neighbourhood',
        preparar: 'to prepare / make', amigos: 'friends', primero: 'first',
        maduros: 'ripe', pepino: 'cucumber', pimiento: 'bell pepper', verde: 'green',
        cuánto: 'how much', cuesta: 'costs (costar)', aceite: 'oil', oliva: 'olive',
        botella: 'bottle', vendedora: 'vendor (female)', paga: 'pays (pagar)',
        tarjeta: 'card', guarda: 'puts away / keeps (guardar)', mochila: 'backpack',
        tarde: 'afternoon', prueban: 'try / taste (probar)', delicioso: 'delicious',
      },
      quiz: [
        { q: 'What is Leo planning to cook?', choices: ['Paella', 'Gazpacho', 'Tortilla'], ans: 1 },
        { q: 'How much is the olive oil?', choices: ['Five euros', 'Eight euros', 'Twelve euros'], ans: 1 },
        { q: 'How does Leo pay?', choices: ['With cash', 'By card', 'His friend pays'], ans: 1 },
      ],
    },
    {
      id: 'maleta-perdida',
      level: 'A2',
      title: 'La maleta perdida',
      enTitle: 'The Lost Suitcase',
      summary: 'Elena lands in Mexico City, but her red suitcase takes a detour.',
      lines: [
        { es: 'Elena llegó al aeropuerto de Ciudad de México después de un vuelo largo.', en: 'Elena arrived at Mexico City airport after a long flight.' },
        { es: 'Esperó treinta minutos junto a la cinta, pero su maleta roja no apareció.', en: 'She waited thirty minutes by the conveyor belt, but her red suitcase did not appear.' },
        { es: 'Fue al mostrador de equipaje perdido y explicó el problema.', en: 'She went to the lost luggage desk and explained the problem.' },
        { es: '—No se preocupe —dijo el empleado—. Su maleta todavía está en Madrid, pero llegará mañana.', en: '“Do not worry,” said the clerk. “Your suitcase is still in Madrid, but it will arrive tomorrow.”' },
        { es: 'Elena solo tenía una camiseta y su cepillo de dientes en la mochila.', en: 'Elena only had a T-shirt and her toothbrush in her backpack.' },
        { es: 'Esa noche compró ropa ligera y cenó unos tacos al pastor en la esquina.', en: 'That night she bought light clothes and ate tacos al pastor on the corner.' },
        { es: 'Al día siguiente, el hotel la llamó: su maleta había llegado por fin.', en: 'The next day, the hotel called her: her suitcase had finally arrived.' },
      ],
      gloss: {
        llegó: 'arrived (llegar)', aeropuerto: 'airport', vuelo: 'flight', largo: 'long',
        esperó: 'waited (esperar)', cinta: 'belt / conveyor', maleta: 'suitcase', roja: 'red',
        apareció: 'appeared (aparecer)', mostrador: 'counter / desk', equipaje: 'luggage',
        perdido: 'lost', explicó: 'explained (explicar)', preocupe: 'worry (preocuparse)',
        empleado: 'employee / clerk', todavía: 'still / yet', llegará: 'will arrive',
        camiseta: 'T-shirt', cepillo: 'brush', dientes: 'teeth', ropa: 'clothes',
        ligera: 'lightweight', cenó: 'had for dinner (cenar)', esquina: 'street corner',
        siguiente: 'next / following', llamó: 'called (llamar)', fin: 'end (por fin = finally)',
      },
      quiz: [
        { q: 'Where was Elena’s suitcase?', choices: ['Still in Madrid', 'On another belt', 'At her hotel'], ans: 0 },
        { q: 'What did Elena have in her backpack?', choices: ['Only her passport', 'A T-shirt and a toothbrush', 'Two pairs of shoes'], ans: 1 },
        { q: 'When did the suitcase arrive?', choices: ['The same evening', 'The next day', 'Three days later'], ans: 1 },
      ],
    },
    {
      id: 'tapas-granada',
      level: 'A2',
      title: 'Tapas en Granada',
      enTitle: 'Tapas in Granada',
      summary: 'Two travellers discover that in Granada, every drink comes with a free tapa.',
      lines: [
        { es: 'Javier y Sofía visitaron Granada por primera vez en abril.', en: 'Javier and Sofía visited Granada for the first time in April.' },
        { es: 'Después de caminar toda la tarde por la Alhambra, tenían muchísima hambre.', en: 'After walking all afternoon around the Alhambra, they were starving.' },
        { es: 'Entraron en un bar lleno de gente y pidieron dos bebidas.', en: 'They entered a crowded bar and ordered two drinks.' },
        { es: 'El camarero trajo las bebidas y, además, un plato grande de patatas con alioli.', en: 'The waiter brought the drinks and, on top of that, a big plate of potatoes with alioli.' },
        { es: '—Perdone, nosotros no hemos pedido esto —dijo Sofía sorprendida.', en: '“Excuse me, we did not order this,” said Sofía, surprised.' },
        { es: '—En Granada, la tapa siempre viene con la bebida —explicó el camarero.', en: '“In Granada, the tapa always comes with the drink,” explained the waiter.' },
        { es: 'Esa noche probaron tres bares distintos y cenaron por menos de diez euros.', en: 'That night they tried three different bars and had dinner for less than ten euros.' },
      ],
      gloss: {
        visitaron: 'visited (visitar)', vez: 'time (por primera vez = for the first time)',
        hambre: 'hunger (tener hambre = to be hungry)', lleno: 'full', gente: 'people',
        pidieron: 'ordered (pedir)', bebidas: 'drinks', trajo: 'brought (traer)',
        además: 'moreover / on top of that', plato: 'plate / dish', patatas: 'potatoes',
        pedido: 'ordered (participio)', sorprendida: 'surprised', siempre: 'always',
        viene: 'comes (venir)', probaron: 'tried (probar)', distintos: 'different',
        menos: 'less',
      },
      quiz: [
        { q: 'Why were Javier and Sofía so hungry?', choices: ['They missed their train', 'They walked all afternoon around the Alhambra', 'They skipped breakfast'], ans: 1 },
        { q: 'Why was Sofía surprised?', choices: ['The waiter brought a plate of potatoes they hadn’t ordered', 'The bar was closed', 'The bill was expensive'], ans: 0 },
        { q: 'How much did their dinner cost?', choices: ['More than 30 euros', 'Around 20 euros', 'Less than 10 euros'], ans: 2 },
      ],
    },
    {
      id: 'tren-bilbao',
      level: 'B1',
      title: 'El tren hacia Bilbao',
      enTitle: 'The Train to Bilbao',
      summary: 'A rainstorm delays a train, turning strangers in carriage 4 into friends.',
      lines: [
        { es: 'Llovía sin parar cuando el tren salió de Zaragoza hacia Bilbao.', en: 'It was raining non-stop when the train left Zaragoza for Bilbao.' },
        { es: 'Al cabo de una hora, el tren se detuvo en medio del campo por una tormenta.', en: 'After an hour, the train stopped in the middle of the countryside because of a storm.' },
        { es: 'Al principio todos miraban el móvil con impaciencia, esperando noticias.', en: 'At first everyone looked at their phones impatiently, waiting for news.' },
        { es: 'Entonces una señora mayor sacó una baraja de cartas y preguntó quién sabía jugar a la brisca.', en: 'Then an older woman pulled out a deck of cards and asked who knew how to play brisca.' },
        { es: 'Tres pasajeros que no se conocían aceptaron, y pronto medio vagón estaba mirando la partida.', en: 'Three passengers who did not know each other agreed, and soon half the carriage was watching the game.' },
        { es: 'Cuando el tren volvió a ponerse en marcha, nadie tenía prisa por llegar.', en: 'When the train started moving again, nobody was in a hurry to arrive.' },
      ],
      gloss: {
        llovía: 'it was raining (llover)', parar: 'to stop', salió: 'left (salir)', hacia: 'towards',
        cabo: 'end (al cabo de = after)', detuvo: 'stopped (detenerse)', campo: 'countryside',
        tormenta: 'storm', principio: 'beginning (al principio = at first)', móvil: 'mobile phone',
        esperando: 'waiting', noticias: 'news', señora: 'lady / woman', mayor: 'older',
        sacó: 'took out (sacar)', baraja: 'deck of cards', cartas: 'cards', sabía: 'knew (saber)',
        pasajeros: 'passengers', conocían: 'knew each other (conocerse)', vagón: 'train carriage',
        partida: 'game / match', marcha: 'motion (ponerse en marcha = start moving)', prisa: 'hurry',
      },
      quiz: [
        { q: 'Why did the train stop?', choices: ['A mechanical failure', 'A storm', 'A missed signal'], ans: 1 },
        { q: 'How did the older woman break the ice?', choices: ['She offered coffee', 'She pulled out a deck of cards', 'She played guitar'], ans: 1 },
        { q: 'How did the passengers feel when the train moved again?', choices: ['Still angry', 'Nobody was in a hurry anymore', 'Asleep'], ans: 1 },
      ],
    },
    {
      id: 'carta-libreria',
      level: 'B2',
      title: 'La carta en la librería',
      enTitle: 'The Letter in the Bookshop',
      summary: 'While browsing secondhand novels in Madrid, Diego finds a handwritten postcard from 1984.',
      lines: [
        { es: 'Diego llevaba meses buscando una edición antigua de cuentos cortos en las librerías de viejo de Madrid.', en: 'Diego had spent months looking for an old edition of short stories in Madrid’s secondhand bookshops.' },
        { es: 'Una tarde lluviosa, al abrir un ejemplar amarillento, cayó al suelo una postal escrita a mano en 1984.', en: 'One rainy afternoon, upon opening a yellowed copy, a postcard handwritten in 1984 fell to the floor.' },
        { es: 'La nota decía: «Espero que algún día vuelvas a leer este capítulo frente al mar, como prometimos».', en: 'The note read: “I hope that one day you read this chapter again facing the sea, as we promised.”' },
        { es: 'Diego le preguntó al librero si sabía de quién había sido aquel libro, pero el hombre negó con la cabeza.', en: 'Diego asked the bookseller if he knew whose book that had been, but the man shook his head.' },
        { es: 'Aun así, Diego compró la novela y dejó la postal exactamente en la misma página.', en: 'Even so, Diego bought the novel and left the postcard on the exact same page.' },
        { es: 'Pensó que, si alguna vez viajaba a la costa, leería aquel capítulo en voz alta para quien la hubiera escrito.', en: 'He thought that if he ever travelled to the coast, he would read that chapter aloud for whoever had written it.' },
      ],
      gloss: {
        llevaba: 'had been (llevar + tiempo)', meses: 'months', edición: 'edition', antigua: 'old / antique',
        cuentos: 'short stories', librerías: 'bookshops (not libraries!)', viejo: 'secondhand (de viejo)',
        lluviosa: 'rainy', ejemplar: 'copy (of a book)', amarillento: 'yellowed', cayó: 'fell (caer)',
        suelo: 'floor', mano: 'hand (a mano = by hand)', espero: 'I hope (esperar)',
        vuelvas: 'you return / do again (volver, subj.)', capítulo: 'chapter', frente: 'facing (frente al)',
        prometimos: 'we promised (prometer)', librero: 'bookseller', negó: 'shook head / denied (negar)',
        cabeza: 'head', aun: 'even (aun así = even so)', dejó: 'left (dejar)', página: 'page',
        costa: 'coast', voz: 'voice (en voz alta = aloud)', hubiera: 'might have (haber, imp. subj.)',
      },
      quiz: [
        { q: 'What fell out of the secondhand book?', choices: ['A train ticket', 'A handwritten postcard from 1984', 'A photograph'], ans: 1 },
        { q: 'Did the bookseller know the previous owner?', choices: ['Yes, it was his sister', 'No, he shook his head', 'He didn’t remember the name'], ans: 1 },
        { q: 'What did Diego decide to do with the postcard?', choices: ['Give it to the bookseller', 'Keep it in his wallet', 'Leave it on the exact same page'], ans: 2 },
      ],
    },
  ];

  const Extra = global.VecesStoriesExtra || (typeof require !== 'undefined' ? require('./stories-extra.js') : null);
  if (Extra) STORIES.push(...Extra);
  const LV = { A1: 0, A2: 1, B1: 2, B2: 3 };
  STORIES.sort((a, b) => LV[a.level] - LV[b.level]);

  global.VecesStoriesData = { STORIES };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.VecesStoriesData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
