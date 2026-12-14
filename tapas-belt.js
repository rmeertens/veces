// Pixel-art tapas bar belt: full size in the hub hero, and a compact footer
// strip on every other page. Drawn at low logical resolution with pixelated
// upscaling, clickable plates pop hearts, and a play/pause toggle sits in the
// oak counter wood.
document.addEventListener('DOMContentLoaded', () => {
  if (!window.VecesTapas) return;

  let canvas = document.getElementById('tapas-belt');
  const mini = !canvas;
  if (mini) {
    const footer = document.createElement('footer');
    footer.className = 'belt-footer';
    canvas = document.createElement('canvas');
    canvas.id = 'tapas-belt';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.title = 'Click a tapa to grab it';
    footer.appendChild(canvas);
    document.body.appendChild(footer);
    document.body.classList.add('has-belt-footer');
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const H = 48;
  const TOP = mini ? 13 : 0;
  const PLATE_Y = 25;
  const BELT_Y = 29;
  const COUNTER_Y = 37;
  const SPACING = 34;
  const SPEED = 11;
  const RARE_CHANCE = 0.05;

  const { COLORS, TAPAS, PLATE, PLATE_COLORS, PROPS, RARE, RARE_PLATE, HEART } = window.VecesTapas;
  const TAPA_KINDS = Object.keys(TAPAS);
  const PROP_KINDS = Object.keys(PROPS);
  const RARE_KINDS = Object.keys(RARE);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const PAUSE_KEY = 'veces-belt-paused';
  let paused;
  try {
    const saved = localStorage.getItem(PAUSE_KEY);
    paused = saved === null ? reducedMotion.matches : saved === '1';
  } catch {
    paused = reducedMotion.matches;
  }

  let W = 0;
  let scale = 4;
  let plates = [];
  let props = [];
  let hearts = [];
  let theme = {};
  let offset = 0;
  let lastT = 0;
  let running = false;
  let visible = true;

  const BOX_X = 3;
  const BOX_Y = COUNTER_Y + 4;
  const BOX = [
    'ddddddddl',
    'dfffffffl',
    'dfffffffl',
    'dfffffffl',
    'dfffffffl',
    'dfffffffl',
    'dllllllll',
  ];
  const ICONS = {
    play: ['ii...', 'iiii.', 'iiiii', 'iiii.', 'ii...'],
    pause: ['ii.ii', 'ii.ii', 'ii.ii', 'ii.ii', 'ii.ii'],
  };
  let boxHover = false;
  let boxDown = false;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'belt-toggle';
  canvas.parentElement.appendChild(toggle);

  function syncToggle() {
    const label = paused ? 'Start the tapas belt' : 'Stop the tapas belt';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.setAttribute('aria-pressed', String(!paused));
  }

  const redrawIfStill = () => { if (!running) draw(performance.now()); };

  toggle.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem(PAUSE_KEY, paused ? '1' : '0'); } catch { /* ignore */ }
    syncToggle();
    updateRunning();
    redrawIfStill();
  });
  toggle.addEventListener('pointerenter', () => { boxHover = true; redrawIfStill(); });
  toggle.addEventListener('pointerleave', () => { boxHover = boxDown = false; redrawIfStill(); });
  toggle.addEventListener('pointerdown', () => { boxDown = true; redrawIfStill(); });
  toggle.addEventListener('pointerup', () => { boxDown = false; redrawIfStill(); });
  syncToggle();

  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    const v = (name) => cs.getPropertyValue(name).trim();
    theme = {
      slat: v('--belt-slat') || '#e6e4de',
      slatSeam: v('--belt-seam') || '#c9c3b8',
      steel: v('--belt-steel') || '#b0a79b',
      steelDark: v('--belt-steel-dark') || '#857c70',
      shadow: v('--belt-shadow') || 'rgba(60, 40, 20, 0.22)',
      counterTop: v('--counter-top') || '#e6be86',
      counterEdge: v('--counter-edge') || '#f3d4a4',
      counter: v('--counter') || '#cc9657',
      grain: v('--counter-grain') || '#b37e42',
    };
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function makePlate(x) {
    const rare = Math.random() < RARE_CHANCE;
    return {
      x,
      kind: rare ? pick(RARE_KINDS) : pick(TAPA_KINDS),
      rare,
      colors: rare ? RARE_PLATE : pick(PLATE_COLORS),
      grabbed: false,
      lift: 0,
    };
  }

  function initLayout() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width));
    scale = mini ? 2 : (cssW < 520 ? 3 : 4);
    W = Math.ceil(cssW / scale);
    canvas.width = W;
    canvas.height = H - TOP;
    canvas.style.width = `${W * scale}px`;
    canvas.style.height = `${(H - TOP) * scale}px`;

    toggle.style.left = `${BOX_X * scale}px`;
    toggle.style.top = `${(BOX_Y - TOP) * scale}px`;
    toggle.style.width = `${BOX[0].length * scale}px`;
    toggle.style.height = `${BOX.length * scale}px`;

    const count = Math.ceil((W + SPACING * 2) / SPACING);
    plates = [];
    for (let i = 0; i < count; i++) {
      plates.push(makePlate(i * SPACING));
    }

    props = [];
    if (!mini) {
      let px = 14;
      while (px < W - 20) {
        if (Math.random() < 0.55) {
          props.push({ x: px, kind: pick(PROP_KINDS) });
        }
        px += 38 + Math.floor(Math.random() * 28);
      }
    }
  }

  function drawSprite(sprite, x, y, palette) {
    const rx = Math.round(x);
    const ry = Math.round(y) - TOP;
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      const py = ry + r;
      if (py < 0 || py >= canvas.height) continue;
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        const col = palette ? (palette[ch] || COLORS[ch]) : COLORS[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(rx + c, py, 1, 1);
      }
    }
  }

  function drawCounter() {
    // Back rail & tile trim
    const railY = BELT_Y - 1 - TOP;
    ctx.fillStyle = theme.steelDark;
    ctx.fillRect(0, railY, W, 1);

    // Belt slats
    const beltY = BELT_Y - TOP;
    ctx.fillStyle = theme.slat;
    ctx.fillRect(0, beltY, W, 7);
    ctx.fillStyle = theme.slatSeam;
    const slatStep = 8;
    const shift = Math.floor(offset) % slatStep;
    for (let x = -shift; x < W; x += slatStep) {
      ctx.fillRect(x, beltY, 1, 7);
    }
    ctx.fillStyle = theme.steel;
    ctx.fillRect(0, beltY + 7, W, 1);

    // Oak tapas counter
    const cy = COUNTER_Y - TOP;
    ctx.fillStyle = theme.counterEdge;
    ctx.fillRect(0, cy, W, 1);
    ctx.fillStyle = theme.counterTop;
    ctx.fillRect(0, cy + 1, W, 2);
    ctx.fillStyle = theme.counter;
    ctx.fillRect(0, cy + 3, W, H - COUNTER_Y);

    // Subtle wood grain
    ctx.fillStyle = theme.grain;
    for (let x = 18; x < W; x += 27) {
      ctx.fillRect(x, cy + 5, 9, 1);
      ctx.fillRect(x + 11, cy + 8, 6, 1);
    }

    // Play/pause button inlaid in counter wood
    const boxPal = {
      d: boxDown ? theme.counterEdge : theme.grain,
      l: boxDown ? theme.grain : theme.counterEdge,
      f: boxHover ? theme.counterTop : theme.counter,
      i: theme.steelDark,
    };
    drawSprite(BOX, BOX_X, BOX_Y, boxPal);
    const icon = paused ? ICONS.play : ICONS.pause;
    drawSprite(icon, BOX_X + 2, BOX_Y + 1 + (boxDown ? 1 : 0), boxPal);
  }

  function draw(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Props behind belt (oil bottle, wine glass, napkins)
    for (const p of props) {
      const sp = PROPS[p.kind];
      drawSprite(sp, p.x, BELT_Y - sp.length - 1);
    }

    drawCounter();

    // Plates & tapas
    for (const pl of plates) {
      if (pl.grabbed && pl.lift > 16) continue;
      const py = PLATE_Y - pl.lift;
      // Plate shadow on belt
      if (pl.lift < 10) {
        ctx.fillStyle = theme.shadow;
        ctx.fillRect(Math.round(pl.x) + 3, BELT_Y - TOP + 1, 12, 1);
      }
      const pal = { A: pl.colors[0], a: pl.colors[1] };
      drawSprite(PLATE, pl.x, py, pal);
      const sp = pl.rare ? RARE[pl.kind] : TAPAS[pl.kind];
      const sx = pl.x + Math.floor((PLATE[0].length - sp[0].length) / 2);
      const sy = py - sp.length + 1;
      drawSprite(sp, sx, sy);
    }

    // Floating hearts on grabbed plates
    for (const h of hearts) {
      drawSprite(HEART, h.x, h.y);
    }
  }

  function step(now) {
    if (!running) return;
    const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
    lastT = now;

    if (!paused) {
      offset += SPEED * dt;
      const maxX = plates.length * SPACING;
      for (const pl of plates) {
        pl.x += SPEED * dt;
        if (pl.grabbed) pl.lift += 26 * dt;
        if (pl.x > W + SPACING) {
          pl.x -= maxX;
          const fresh = makePlate(pl.x);
          Object.assign(pl, fresh);
        }
      }
    } else {
      for (const pl of plates) {
        if (pl.grabbed && pl.lift <= 18) pl.lift += 26 * dt;
      }
    }

    for (let i = hearts.length - 1; i >= 0; i--) {
      hearts[i].y -= 18 * dt;
      hearts[i].life -= dt;
      if (hearts[i].life <= 0) hearts.splice(i, 1);
    }

    draw(now);
    if (!paused || hearts.length > 0 || plates.some(p => p.grabbed && p.lift <= 18)) {
      requestAnimationFrame(step);
    } else {
      running = false;
    }
  }

  function updateRunning() {
    const shouldRun = visible && (!paused || hearts.length > 0);
    if (shouldRun && !running) {
      running = true;
      lastT = 0;
      requestAnimationFrame(step);
    } else if (!shouldRun) {
      running = false;
    }
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const lx = (e.clientX - rect.left) / scale;
    const ly = (e.clientY - rect.top) / scale + TOP;
    for (const pl of plates) {
      if (pl.grabbed) continue;
      if (lx >= pl.x - 2 && lx <= pl.x + 20 && ly >= PLATE_Y - 12 && ly <= PLATE_Y + 6) {
        pl.grabbed = true;
        hearts.push({ x: pl.x + 5, y: PLATE_Y - 10, life: 0.9 });
        if (!running) {
          running = true;
          lastT = 0;
          requestAnimationFrame(step);
        }
        break;
      }
    }
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      updateRunning();
    }).observe(canvas);
  }

  new MutationObserver(() => {
    readTheme();
    redrawIfStill();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      initLayout();
      draw(performance.now());
    }, 120);
  });

  readTheme();
  initLayout();
  draw(performance.now());
  updateRunning();
});
