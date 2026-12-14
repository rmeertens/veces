// Reusable SRS multiple-choice grammar quiz runner for Ser vs Estar,
// Por vs Para, Preterite vs Imperfect, and Gender & Articles.
(function (global) {
  'use strict';

  const SRS = global.VecesSRS;
  const esc = global.SpanishUtils.escapeHtml;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mount(container, opts) {
    const items = opts.items.map((it, i) => ({ ...it, id: it.id || `${opts.prefix}:${i}` }));
    let queue = [];
    let idx = 0;
    let answered = false;
    let correctCount = 0;
    let totalCount = 0;
    const scored = new Set();

    function startRound() {
      const srs = SRS.loadSRS();
      const now = Date.now();
      const due = [];
      const fresh = [];
      const later = [];
      for (const it of items) {
        const st = srs[it.id];
        if (!st) fresh.push(it);
        else if (SRS.isDue(st, now)) due.push(it);
        else later.push(it);
      }
      queue = [...shuffle(due), ...shuffle(fresh), ...shuffle(later)];
      if (opts.limit) queue = queue.slice(0, opts.limit);
      idx = 0;
      answered = false;
      correctCount = 0;
      totalCount = 0;
      scored.clear();
      render();
    }

    function render() {
      if (idx >= queue.length) {
        const pct = totalCount ? Math.round((correctCount / totalCount) * 100) : 100;
        if (opts.onDone) opts.onDone({ correct: correctCount, total: totalCount, pct });
        container.innerHTML = `
          <div class="card empty-state">
            <h2>Round complete!</h2>
            <p class="dim">Score: <strong>${correctCount} / ${totalCount}</strong> (${pct}%).</p>
            ${opts.doneHtml ? opts.doneHtml(pct) : ''}
            <button type="button" class="btn-primary" id="btn-gq-restart">Practice again</button>
          </div>`;
        document.getElementById('btn-gq-restart').addEventListener('click', startRound);
        return;
      }

      const item = queue[idx];
      const pct = Math.round((idx / queue.length) * 100);
      answered = false;

      container.innerHTML = `
        <div class="study-progress">
          <span>${idx + 1} / ${queue.length}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${correctCount} right</span>
        </div>
        <div class="drill-card">
          <div class="prompt-main" style="font-size:clamp(1.25rem,3.6vw,1.7rem)">${esc(item.q)}</div>
          <div class="prompt-sub">${esc(item.en)}</div>
          <div class="mc-grid" id="gq-choices">
            ${item.choices.map((c, ci) => `
              <button type="button" class="mc-btn" data-choice="${esc(c)}">
                ${esc(c)} <span class="grade-key">${ci + 1}</span>
              </button>`).join('')}
          </div>
          <div id="gq-feedback" class="hidden"></div>
        </div>`;

      container.querySelectorAll('.mc-btn').forEach((btn) => {
        btn.addEventListener('click', () => pick(btn.dataset.choice));
      });
    }

    function pick(choice) {
      if (answered) return;
      answered = true;
      const item = queue[idx];
      const ok = choice === item.ans;
      // Score first attempts only; repeats of missed items are practice.
      if (!scored.has(item.id)) {
        scored.add(item.id);
        totalCount += 1;
        if (ok) correctCount += 1;
      }

      // Auto-grade in SRS: Good (3) if right, Again (1) if wrong
      SRS.grade(item.id, ok ? 3 : 1);
      if (global.VecesChrome) global.VecesChrome.flashSaved();
      if (!ok) queue.push(item);

      container.querySelectorAll('.mc-btn').forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.choice === item.ans) btn.classList.add('correct');
        else if (btn.dataset.choice === choice && !ok) btn.classList.add('wrong');
      });

      const fullSentence = item.q.replace('___', item.ans);
      const audio = global.Pronounce ? global.Pronounce.buttonsHtml(fullSentence) : '';
      const fb = document.getElementById('gq-feedback');
      fb.classList.remove('hidden');
      fb.innerHTML = `
        <div class="feedback-box ${ok ? 'ok' : 'bad'}">
          <div class="feedback-answer" style="font-size:1.12rem">
            <span>${ok ? '¡Correcto!' : 'Answer:'} ${esc(fullSentence)}</span>
            ${audio}
          </div>
          <div style="font-size:0.93rem">${esc(item.why)}</div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:4px">
          <button type="button" class="btn-primary" id="btn-gq-next">Next <span class="grade-key">Enter</span></button>
        </div>`;

      document.getElementById('btn-gq-next').addEventListener('click', () => {
        idx += 1;
        render();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (!answered && ['1', '2', '3', '4'].includes(e.key)) {
        const btns = container.querySelectorAll('.mc-btn');
        const b = btns[Number(e.key) - 1];
        if (b) b.click();
      } else if (answered && (e.key === 'Enter' || e.key === ' ')) {
        const nextBtn = document.getElementById('btn-gq-next');
        if (nextBtn) {
          e.preventDefault();
          nextBtn.click();
        }
      }
    });

    startRound();
  }

  global.VecesGrammarQuiz = { mount };
})(typeof window !== 'undefined' ? window : globalThis);
