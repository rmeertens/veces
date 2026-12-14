// Pixel-art Spanish tapas sprites for the Veces tapas counter (tapas-belt.js).
// One character per pixel; '.' is transparent, 'A'/'a' use the plate's colours.
(function (root) {
  'use strict';

  const COLORS = {
    // Tortilla / egg / saffron
    Y: '#f6cf56', y: '#df9d28', E: '#c47918',
    // Terracotta / salsa brava / gazpacho / tomato
    R: '#df4a2f', r: '#a82c1a', S: '#f2784b',
    // Cream / alioli / plate rim / sugar
    W: '#fbf6ec', w: '#dfd4be', P: '#f8f5ee', p: '#d2ccbe',
    // Olives / herbs / pepper
    G: '#679941', g: '#426b25', L: '#92be5a',
    // Jamón / chorizo / shrimp
    J: '#b83232', j: '#7f1d21', F: '#f3d7c6',
    // Churros / croquetas / bread / wood
    B: '#cf8438', b: '#9a591c', C: '#e6a856',
    // Chocolate / dark olive / pan / espresso
    D: '#3b2419', d: '#231612', K: '#2d3138', k: '#4d5460',
    // Wine / sangria / purple
    V: '#8a1f36', v: '#5e1123',
    // Cat / guitar / gold
    M: '#e89d42', m: '#ba7324', Z: '#f28aa0',
    // Heart
    H: '#e64d4d', h: '#f89898',
  };

  const TAPAS = {
    tortilla: [
      '...YYYYYY...',
      '..YYYYgYYY..',
      '.YYyYYYYyYY.',
      'YYYYYYgYYYYy',
      'yyyyyyyyyyEE',
      '.EEEEEEEEEE.',
    ],
    paella: [
      '..RR..GG..S.',
      'kYYYYYYYYYYk',
      'KYYRYYGYYRYK',
      'KYYYYYYYYYYK',
      '.KKKKKKKKKK.',
      '..kkkkkkkk..',
    ],
    bravas: [
      '..RR.WW.RR..',
      '.CCRRWWRRCC.',
      'CbbCCRRCCbbC',
      'bCCbCWWCbCCb',
      '.bbbbbbbbbb.',
    ],
    churros: [
      '.BB..BB..DD.',
      '..BB..BB.DD.',
      '...BB..B.WW.',
      '....BB..WDDW',
      '.....BB.WWWW',
      '........wwww',
    ],
    jamon: [
      '..JJFJJFJJ..',
      '.JFJJFJJFJJ.',
      'JJFJJFJJFJJj',
      'jJJFJJFJJjj.',
      '.jjjjjjjjj..',
    ],
    aceitunas: [
      '..GG..dd..GG',
      '.GLGGdKDdGLG',
      '.GgGGddddGgG',
      '..gg..dd..gg',
      '...WWWWWW...',
    ],
    gazpacho: [
      '..GG..WW..G.',
      '.RRRRRRRRRR.',
      'RRSRRRRRRSRR',
      '.rrRRRRRRrr.',
      '..WWWWWWWW..',
      '...wwwwww...',
    ],
    croquetas: [
      '..CCC..CCC..',
      '.CBBBC.CBBBC',
      '.BBBBb.BBBBb',
      '..bbb...bbb.',
    ],
  };

  const PLATE = [
    '.PPPPPPPPPPPPPPPP.',
    'AAAAAAAAAAAAAAAAAA',
    '.aaaaaaaaaaaaaaaa.',
    '....aaaaaaaaaa....',
  ];

  // Hand-painted Andalusian ceramic plate colours
  const PLATE_COLORS = [
    ['#2b64b8', '#1d4482'], // azulejo cobalt
    ['#d94f30', '#9e331c'], // terracotta
    ['#e6a92a', '#ad7914'], // saffron gold
    ['#4f9458', '#33683b'], // olive green
    ['#c95c7c', '#913854'], // sangria rose
    ['#3c404d', '#242730'], // slate ceramic
  ];

  const PROPS = {
    oliveOil: [
      '..bb..',
      '..gg..',
      '.gLLg.',
      '.gYYg.',
      '.gYYg.',
      '.gggg.',
    ],
    wineGlass: [
      '.WWWW.',
      '.WVVW.',
      '.WvvW.',
      '..WW..',
      '..WW..',
      '.WWWW.',
    ],
    napkins: [
      '.WWWW.',
      'WwwwwW',
      'WWWWWW',
      'RRRRRR',
      'rrrrrr',
    ],
  };

  const RARE = {
    gato: [
      '.M....M.',
      'MM....MM',
      'MMMMMMMM',
      'MDMMMDMM',
      'MMMZZMMM',
      '.MMMMMM.',
      '..mmmm..',
    ],
    guitar: [
      '.....bb.',
      '....bb..',
      '..BBBB..',
      '.BBDDbB.',
      '.BBBBbB.',
      '..bbbb..',
    ],
  };

  const RARE_PLATE = ['#f2c230', '#b88814'];

  const HEART = [
    '.HH.HH.',
    'HhHHHhH',
    'HHHHHHH',
    '.HHHHH.',
    '..HHH..',
    '...H...',
  ];

  root.VecesTapas = {
    COLORS,
    TAPAS,
    PLATE,
    PLATE_COLORS,
    PROPS,
    RARE,
    RARE_PLATE,
    HEART,
  };
})(typeof window !== 'undefined' ? window : globalThis);
