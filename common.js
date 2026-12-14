// Shared chrome (sticky header, theme toggle, navigation drawer, reference/settings
// overlays, and toast indicator) used by every Veces page.
(function (global) {
  'use strict';

  const THEME_KEY = 'veces_theme';

  const LOGO_SVG = `
    <svg class="header-logo" viewBox="0 -1.5 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#e8a735" d="M3 0h6v1H3zM2 1h8v1H2zM1 2h10v2H1z"/>
      <path fill="#f7d265" d="M3 1h5v1H3zM2 2h7v1H2z"/>
      <path fill="#c97d1d" d="M9 1h1v1H9zM10 2h1v2h-1zM2 4h8v1H2z"/>
      <path fill="#5d9444" d="M5 1h1v1H5zM7 2h1v1H7z"/>
      <path fill="#f9f3e8" d="M1 5h10v1H1z"/>
      <path fill="#d94f30" d="M0 6h12v1H0z"/>
      <path fill="#9e331c" d="M1 7h10v1H1z"/>
    </svg>`;

  const NAV_GROUPS = [
    {
      label: 'Course',
      links: [
        ['path.html', 'Learning Path A1 → B2'],
      ],
    },
    {
      label: 'Conjugation',
      links: [
        ['verbs.html', 'Verbs'],
        ['custom.html', 'Build Your Own'],
        ['verb-chart.html', 'Verb Chart'],
      ],
    },
    {
      label: 'Grammar',
      links: [
        ['ser-vs-estar.html', 'Ser vs Estar'],
        ['por-vs-para.html', 'Por vs Para'],
        ['preterite-vs-imperfect.html', 'Preterite vs Imperfect'],
        ['gender-quiz.html', 'Gender & Articles'],
        ['sentences.html', 'Sentences'],
        ['grammar-cheatsheet.html', 'Grammar Cheatsheet'],
      ],
    },
    {
      label: 'Reading & Phrases',
      links: [
        ['stories.html', 'Graded Stories'],
        ['phrases.html', 'Everyday Phrases'],
      ],
    },
    {
      label: 'Words & Tools',
      links: [
        ['vocabulary.html', 'Vocabulary'],
        ['vocab-quiz.html', 'Vocab Quiz'],
        ['flashcards.html', 'Flashcards'],
      ],
    },
  ];

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
    if (!saved) {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    applyTheme(saved);
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
  }

  function renderHeader() {
    const mount = document.getElementById('header-mount');
    if (!mount) return;
    const isHub = document.body.dataset.mode === 'hub';
    const showSettings = mount.hasAttribute('data-settings');
    const showRef = mount.hasAttribute('data-ref');
    const refLabel = mount.getAttribute('data-ref') || 'Quick reference';

    mount.outerHTML = `
      <header id="header">
        <div class="header-left">
          ${!isHub ? '<a href="./" id="btn-home" class="icon-btn" aria-label="All exercises" title="All exercises">←</a>' : ''}
          <button id="btn-back" class="icon-btn hidden" aria-label="Back">←</button>
          <a href="./" class="header-title-link">
            ${LOGO_SVG}
            <span id="header-title">Veces</span>
          </a>
        </div>
        <div class="header-right">
          <span id="save-pill" class="save-pill" aria-live="polite"></span>
          <button id="btn-theme" class="icon-btn" aria-label="Toggle dark mode" title="Toggle dark mode">◐</button>
          ${showRef ? `<button id="btn-ref" class="icon-btn" aria-label="${refLabel}" title="${refLabel}">?</button>` : ''}
          ${showSettings ? '<button id="btn-settings" class="icon-btn" aria-label="Settings" title="Settings">⚙</button>' : ''}
          <button id="btn-menu" class="icon-btn" aria-label="Open menu" title="All exercises">☰</button>
        </div>
      </header>
      <div id="nav-drawer" class="nav-drawer hidden" role="dialog" aria-modal="true" aria-label="All exercises">
        <div class="nav-drawer-backdrop"></div>
        <nav class="nav-drawer-panel">
          <div class="nav-drawer-header">
            <span class="nav-drawer-brand">Veces · Spanish</span>
            <button id="btn-close-menu" class="icon-btn" aria-label="Close menu">✕</button>
          </div>
          <div class="nav-drawer-body">
            <a class="nav-link nav-home" href="./">Home · All exercises</a>
            ${NAV_GROUPS.map(g => `
              <div class="nav-group">
                <div class="nav-group-label">${g.label}</div>
                ${g.links.map(([href, text]) => `<a class="nav-link" href="${href}">${text}</a>`).join('')}
              </div>
            `).join('')}
          </div>
        </nav>
      </div>`;

    document.getElementById('btn-theme').addEventListener('click', toggleTheme);

    const drawer = document.getElementById('nav-drawer');
    const openDrawer = () => drawer.classList.remove('hidden');
    const closeDrawer = () => drawer.classList.add('hidden');
    document.getElementById('btn-menu').addEventListener('click', openDrawer);
    document.getElementById('btn-close-menu').addEventListener('click', closeDrawer);
    drawer.querySelector('.nav-drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) closeDrawer();
    });

    // Highlight current page in drawer
    const page = location.pathname.split('/').pop() || 'index.html';
    drawer.querySelectorAll('.nav-link').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === page || (page === 'index.html' && href === './')) {
        a.classList.add('current');
      }
    });

    // Hub hero header blending
    const hero = document.querySelector('.hero');
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        document.body.classList.toggle('header-over-hero', entries[0].isIntersecting);
      }, { threshold: 0.1 }).observe(hero);
    }
  }

  let saveTimer = null;
  function flashSaved(msg) {
    const pill = document.getElementById('save-pill');
    if (!pill) return;
    pill.textContent = msg || 'Saved';
    pill.classList.add('visible');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => pill.classList.remove('visible'), 1200);
  }

  // Reusable save-to-flashcards button helper
  function saveCardButtonHtml(es, en, note, tag) {
    const saved = global.VecesSRS && global.VecesSRS.hasInDeck(es);
    const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<button type="button" class="btn-save-fc${saved ? ' saved' : ''}" `
      + `data-fc-es="${esc(es)}" data-fc-en="${esc(en)}" data-fc-note="${esc(note || '')}" data-fc-tag="${esc(tag || '')}" `
      + `title="${saved ? 'Saved in Flashcards' : 'Save to Flashcards'}">`
      + `${saved ? '✓ Saved' : '+ Flashcard'}</button>`;
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('.btn-save-fc');
    if (!btn || !global.VecesSRS) return;
    e.stopPropagation();
    const added = global.VecesSRS.addToDeck({
      es: btn.dataset.fcEs,
      en: btn.dataset.fcEn,
      note: btn.dataset.fcNote,
      tag: btn.dataset.fcTag,
    });
    btn.classList.add('saved');
    btn.textContent = '✓ Saved';
    if (added) flashSaved('Added to Flashcards');
  });

  // Apply theme immediately to prevent flash of wrong theme
  initTheme();
  document.addEventListener('DOMContentLoaded', renderHeader);

  global.VecesChrome = {
    toggleTheme,
    flashSaved,
    saveCardButtonHtml,
  };
})(typeof window !== 'undefined' ? window : globalThis);
