// Shared interactive verb conjugation SRS drill engine used by verbs.html and custom.html.
(function (global) {
  'use strict';

  const { PRONOUNS, TENSES, conjugatePerson } = global.SpanishConjugator;
  const { checkAnswer, attachAccentBar, escapeHtml } = global.SpanishUtils;
  const Diff = global.AnswerDiff;
  const SRS = global.VecesSRS;

  const TENSE_MAP = Object.fromEntries(TENSES.map(t => [t.id, t]));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQueue(items, maxCards) {
    const srs = SRS.loadSRS();
    const now = Date.now();
    const due = [];
    const fresh = [];
    const later = [];
    for (const item of items) {
      const st = srs[item.id];
      if (!st) fresh.push(item);
      else if (SRS.isDue(st, now)) due.push(item);
      else later.push(item);
    }
    const ordered = [...shuffle(due), ...shuffle(fresh), ...shuffle(later)];
    return maxCards ? ordered.slice(0, maxCards) : ordered;
  }

  function createSession(container, opts) {
    const settings = SRS.loadSettings();
    let typingMode = settings.typingMode;
    let strictAccents = settings.strictAccents;
    let queue = buildQueue(opts.cards, opts.limit || 20);
    let idx = 0;
    let revealed = false;
    let lastUndo = null;
    let sessionCorrect = 0;
    let sessionTotal = 0;

    function render() {
      if (idx >= queue.length) {
        const pct = sessionTotal ? Math.round((sessionCorrect / sessionTotal) * 100) : 100;
        container.innerHTML = `
          <div class="card empty-state">
            <h2>Session complete!</h2>
            <p class="dim">You reviewed <strong>${sessionTotal}</strong> conjugations (${pct}% right).</p>
            <div class="controls-bar" style="justify-content:center">
              <button type="button" class="btn-primary" id="btn-again-session">Practice another round</button>
              <button type="button" class="btn-secondary" id="btn-back-list">Back to chapters</button>
            </div>
          </div>`;
        document.getElementById('btn-again-session').addEventListener('click', () => {
          queue = buildQueue(opts.cards, opts.limit || 20);
          idx = 0;
          sessionCorrect = 0;
          sessionTotal = 0;
          revealed = false;
          render();
        });
        document.getElementById('btn-back-list').addEventListener('click', () => {
          if (opts.onExit) opts.onExit();
        });
        return;
      }

      const card = queue[idx];
      const tenseInfo = TENSE_MAP[card.tense];
      const pron = PRONOUNS[card.person];
      const answer = conjugatePerson(card.verb.inf, card.tense, card.person);
      const pct = Math.round((idx / queue.length) * 100);
      revealed = false;

      container.innerHTML = `
        <div class="controls-bar">
          <button type="button" class="btn-secondary" id="btn-exit-drill">← Chapters</button>
          <label class="toggle-label">
            <input type="checkbox" id="chk-typing" ${typingMode ? 'checked' : ''}> Type answers
          </label>
          <label class="toggle-label">
            <input type="checkbox" id="chk-strict" ${strictAccents ? 'checked' : ''}> Strict accents
          </label>
          ${lastUndo ? '<button type="button" class="pill-btn" id="btn-undo">Undo (Z)</button>' : ''}
        </div>
        <div class="study-progress">
          <span>${idx + 1} / ${queue.length}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${opts.title || ''}</span>
        </div>
        <div class="drill-card">
          <div class="drill-meta">
            <span class="tense-badge">${escapeHtml(tenseInfo.name)} · ${escapeHtml(tenseInfo.en)}</span>
            <span class="dim" style="font-size:0.84rem">${escapeHtml(card.verb.group || '')}</span>
          </div>
          <div class="prompt-main">${escapeHtml(card.verb.inf)}</div>
          <div class="prompt-sub">${escapeHtml(card.verb.en)}</div>
          <div style="text-align:center">
            <span class="pronoun-chip">${escapeHtml(pron.label)} (${escapeHtml(pron.en)})</span>
          </div>
          <div id="answer-area"></div>
          <div id="feedback-area" class="hidden"></div>
        </div>`;

      document.getElementById('btn-exit-drill').addEventListener('click', () => {
        if (opts.onExit) opts.onExit();
      });
      document.getElementById('chk-typing').addEventListener('change', (e) => {
        typingMode = e.target.checked;
        SRS.saveSettings({ typingMode });
        render();
      });
      document.getElementById('chk-strict').addEventListener('change', (e) => {
        strictAccents = e.target.checked;
        SRS.saveSettings({ strictAccents });
      });
      const undoBtn = document.getElementById('btn-undo');
      if (undoBtn) {
        undoBtn.addEventListener('click', doUndo);
      }

      const answerArea = document.getElementById('answer-area');
      const feedbackArea = document.getElementById('feedback-area');

      function showFeedback(checkResult, typedVal) {
        revealed = true;
        feedbackArea.classList.remove('hidden');

        let boxCls = 'feedback-box';
        let statusLine = '';
        if (checkResult) {
          if (checkResult.exact) {
            boxCls += ' ok';
            statusLine = '<div><strong>¡Exacto!</strong></div>';
          } else if (checkResult.accentWarning && checkResult.ok) {
            boxCls += ' warn';
            const d = Diff.diff(typedVal, answer);
            statusLine = `<div><strong>Watch the accent:</strong> you typed ${Diff.toHtml(d.typed, 'diff-wrong')}</div>`;
          } else {
            boxCls += ' bad';
            const d = Diff.diff(typedVal, answer);
            statusLine = `<div><strong>Not quite:</strong> ${Diff.toHtml(d.typed, 'diff-wrong')} → ${Diff.toHtml(d.expected, 'diff-miss')}</div>`;
          }
        }

        const audio = global.Pronounce ? global.Pronounce.buttonsHtml(answer) : '';
        const saveBtn = global.VecesChrome
          ? global.VecesChrome.saveCardButtonHtml(
            `${card.verb.inf} (${pron.short || pron.label}, ${tenseInfo.name}) → ${answer}`,
            `${pron.en} — ${card.verb.en}`,
            card.verb.ex || '',
            'Verbs'
          )
          : '';

        feedbackArea.innerHTML = `
          <div class="${boxCls}">
            ${statusLine}
            <div class="feedback-answer">
              <span>${escapeHtml(answer)}</span>
              ${audio}
              ${saveBtn}
            </div>
            ${card.verb.ex ? `
              <div class="example-box">
                <div class="example-es">${escapeHtml(card.verb.ex)} ${global.Pronounce ? global.Pronounce.buttonsHtml(card.verb.ex) : ''}</div>
                <div>${escapeHtml(card.verb.exEn || '')}</div>
              </div>` : ''}
          </div>
          <div class="grade-row">
            <button type="button" class="grade-btn g-again" data-grade="1">Again <span class="grade-key">1</span><span class="grade-int">${SRS.nextIntervalLabel(card.id, 1)}</span></button>
            <button type="button" class="grade-btn g-hard" data-grade="2">Hard <span class="grade-key">2</span><span class="grade-int">${SRS.nextIntervalLabel(card.id, 2)}</span></button>
            <button type="button" class="grade-btn g-good" data-grade="3">Good <span class="grade-key">3</span><span class="grade-int">${SRS.nextIntervalLabel(card.id, 3)}</span></button>
            <button type="button" class="grade-btn g-easy" data-grade="4">Easy <span class="grade-key">4</span><span class="grade-int">${SRS.nextIntervalLabel(card.id, 4)}</span></button>
          </div>`;

        feedbackArea.querySelectorAll('.grade-btn').forEach((btn) => {
          btn.addEventListener('click', () => finishCard(Number(btn.dataset.grade)));
        });
      }

      if (typingMode) {
        answerArea.innerHTML = `
          <form class="answer-form" id="verb-form" autocomplete="off">
            <div class="answer-input-row">
              <input type="text" id="verb-input" class="answer-input" lang="es" placeholder="Type conjugation…" autocapitalize="none" spellcheck="false" autofocus>
              <button type="submit" class="btn-primary">Check</button>
            </div>
            <div id="accent-mount"></div>
          </form>`;
        const input = document.getElementById('verb-input');
        attachAccentBar(input, document.getElementById('accent-mount'));
        input.focus();

        document.getElementById('verb-form').addEventListener('submit', (e) => {
          e.preventDefault();
          if (revealed) return;
          const val = input.value.trim();
          const res = checkAnswer(val, answer, { strictAccents });
          input.disabled = true;
          input.classList.add(res.ok ? 'correct' : 'wrong');
          showFeedback(res, val);
        });
      } else {
        answerArea.innerHTML = `
          <div style="text-align:center">
            <button type="button" class="btn-primary" id="btn-reveal">Show Answer <span class="grade-key">Space</span></button>
          </div>`;
        document.getElementById('btn-reveal').addEventListener('click', () => {
          answerArea.innerHTML = '';
          showFeedback(null, '');
        });
      }
    }

    function finishCard(gradeVal) {
      const card = queue[idx];
      const token = SRS.grade(card.id, gradeVal);
      lastUndo = { token, prevIdx: idx, wasCorrect: gradeVal >= 2 };
      sessionTotal += 1;
      if (gradeVal >= 2) sessionCorrect += 1;
      else queue.push(card); // Re-queue "Again" cards in the same session
      idx += 1;
      if (global.VecesChrome) global.VecesChrome.flashSaved();
      render();
    }

    function doUndo() {
      if (!lastUndo) return;
      SRS.undo(lastUndo.token);
      idx = lastUndo.prevIdx;
      sessionTotal = Math.max(0, sessionTotal - 1);
      if (lastUndo.wasCorrect) sessionCorrect = Math.max(0, sessionCorrect - 1);
      else queue.pop();
      lastUndo = null;
      render();
    }

    function onKey(e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'z' || e.key === 'Z') {
        if (lastUndo) doUndo();
        return;
      }
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        const rev = document.getElementById('btn-reveal');
        if (rev) {
          e.preventDefault();
          rev.click();
        }
        return;
      }
      if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        finishCard(Number(e.key));
      }
    }

    document.addEventListener('keydown', onKey);
    render();

    return {
      destroy() {
        document.removeEventListener('keydown', onKey);
      },
    };
  }

  global.VecesVerbDrill = { createSession };
})(typeof window !== 'undefined' ? window : globalThis);
