'use strict';

const UI = {
  // ===== FORMULA CARDS =====
  renderFormulaCards(category) {
    const container = document.getElementById('formula-cards-container');
    const order = category === '2d' ? DATA.formulaOrder2d : DATA.formulaOrder3d;
    container.innerHTML = order.map(shapeId => {
      const shape = DATA.shapes[shapeId];
      const svg = getShapeSVG(shapeId, null);
      const formulaHtml = Object.entries(shape.formulas).map(([fid, f]) => `
        <div class="formula-pill">
          <span class="formula-pill-label">${f.label}</span>
          <span class="formula-pill-text">${f.display}</span>
        </div>
      `).join('');
      return `
        <div class="formula-card card-${shapeId}">
          <div class="formula-card-header">
            <div class="formula-card-name">${shape.name}</div>
          </div>
          <div class="formula-card-svg">${svg}</div>
          <div class="formula-card-formulas">${formulaHtml}</div>
          <div class="formula-card-footer">
            <button class="btn-primary" data-start-topic="${shape.category === '2d' ? '2d-obsah-obvod' : '3d-objem-povrch'}" data-shape="${shapeId}">
              Procvičovat →
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Bind practice buttons
    container.querySelectorAll('[data-start-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        AppState.startTopic(btn.dataset.startTopic);
      });
    });
  },

  // ===== QUIZ =====
  renderQuestion(q, index, total, score) {
    // Progress
    document.getElementById('quiz-question-counter').textContent = `Otázka ${index + 1} / ${total}`;
    document.getElementById('quiz-score-display').textContent = `Skóre: ${score}`;
    document.getElementById('quiz-progress-fill').style.width = `${(index / total) * 100}%`;

    // SVG
    const shape = DATA.shapes[q.shapeId];
    document.getElementById('quiz-svg-container').innerHTML = getShapeSVG(q.shapeId, q.dims);

    // Question text
    const formula = shape.formulas[q.formulaId];
    document.getElementById('quiz-question-text').textContent =
      `Vypočítej ${formula.label.toLowerCase()} ${this._genitiveName(shape.name)}.`;

    // Dims chips
    const dimsEl = document.getElementById('quiz-dims');
    dimsEl.innerHTML = Object.entries(q.dims).map(([k, v]) =>
      `<span class="quiz-dim-chip">${k} = ${v} cm</span>`
    ).join('');

    // Formula hint (hidden initially)
    const hintEl = document.getElementById('quiz-formula-hint');
    hintEl.textContent = formula.hint;
    hintEl.classList.remove('visible');

    // Unit
    document.getElementById('quiz-unit').textContent = q.unit;

    // Reset input
    const input = document.getElementById('quiz-answer-input');
    input.value = '';
    input.classList.remove('correct', 'wrong');
    input.disabled = false;
    input.focus();

    // Reset feedback
    const fb = document.getElementById('quiz-feedback');
    fb.textContent = '';
    fb.className = 'quiz-feedback';
    document.getElementById('quiz-next-btn').classList.add('hidden');
    document.getElementById('quiz-submit-btn').classList.remove('hidden');
    document.getElementById('quiz-attempts').textContent = '';
  },

  showFeedback(correct, correctAnswer, unit, attemptsLeft) {
    const input = document.getElementById('quiz-answer-input');
    const fb = document.getElementById('quiz-feedback');
    const hintEl = document.getElementById('quiz-formula-hint');

    if (correct) {
      input.classList.add('correct');
      fb.className = 'quiz-feedback visible success';
      fb.textContent = `✓ Skvěle! Správná odpověď je ${czNum(correctAnswer)} ${unit}.`;
      document.getElementById('quiz-submit-btn').classList.add('hidden');
      document.getElementById('quiz-next-btn').classList.remove('hidden');
      input.disabled = true;
    } else {
      input.classList.add('wrong');
      hintEl.classList.add('visible');
      if (attemptsLeft > 0) {
        fb.className = 'quiz-feedback visible failure';
        fb.textContent = `✗ Zkus to znovu! Ještě ${attemptsLeft} pokus${attemptsLeft > 1 ? 'y' : ''}.`;
        document.getElementById('quiz-attempts').textContent = '';
        setTimeout(() => { input.classList.remove('wrong'); input.value = ''; input.focus(); }, 500);
      } else {
        fb.className = 'quiz-feedback visible failure';
        fb.textContent = `✗ Správná odpověď je ${czNum(correctAnswer)} ${unit}.`;
        document.getElementById('quiz-submit-btn').classList.add('hidden');
        document.getElementById('quiz-next-btn').classList.remove('hidden');
        input.disabled = true;
      }
    }
  },

  // ===== RESULTS =====
  renderResults(answers, questions) {
    const total = questions.length;
    const correct = answers.filter(a => a.correct).length;
    const pct = correct / total;

    // Stars
    let stars = '⭐';
    if (pct >= 0.8) stars = '⭐⭐⭐';
    else if (pct >= 0.6) stars = '⭐⭐';
    document.getElementById('results-stars').textContent = stars;

    // Score
    document.getElementById('results-score').textContent = `${correct} / ${total}`;

    // Message
    let msg = 'Nevzdávej se, zkus to znovu!';
    if (pct >= 0.8) msg = 'Výborně! Jsi geometrický šampion! 🏆';
    else if (pct >= 0.6) msg = 'Dobře! Trochu procvičit a budeš výborný!';
    document.getElementById('results-message').textContent = msg;

    // Confetti for 3 stars
    if (pct >= 0.8) this._spawnConfetti();

    // Per-question review
    const reviewEl = document.getElementById('results-review');
    reviewEl.innerHTML = answers.map((ans, i) => {
      const q = questions[i];
      const shape = DATA.shapes[q.shapeId];
      const formula = shape.formulas[q.formulaId];
      return `
        <div class="review-item ${ans.correct ? 'correct-item' : 'wrong-item'}">
          <span class="review-icon">${ans.correct ? '✓' : '✗'}</span>
          <span class="review-shape">${shape.name} – ${formula.label}</span>
          <span class="review-answer">
            ${ans.correct ? czNum(q.correctAnswer) : `tvůj: ${czNum(ans.userAnswer)} | správně: ${czNum(q.correctAnswer)}`} ${q.unit}
          </span>
        </div>
      `;
    }).join('');

    // Weak areas
    const weak = Progress.getWeakAreas();
    const weakEl = document.getElementById('weak-areas');
    if (weak.length > 0) {
      weakEl.classList.add('visible');
      weakEl.innerHTML = `<h3>⚠️ Slabá místa – procvičuj více:</h3><ul>${weak.map(w => `<li>${w}</li>`).join('')}</ul>`;
    } else {
      weakEl.classList.remove('visible');
    }
  },

  updateHomeProgress() {
    const data = Progress.getSummary();
    document.getElementById('home-progress-value').textContent =
      `${data.totalCorrect} / ${data.totalAnswered}`;
  },

  _genitiveName(name) {
    const map = {
      'Čtverec': 'čtverce',
      'Obdélník': 'obdélníku',
      'Trojúhelník': 'trojúhelníku',
      'Kruh': 'kruhu',
      'Krychle': 'krychle',
      'Kvádr': 'kvádru',
      'Válec': 'válce',
    };
    return map[name] || name.toLowerCase();
  },

  _spawnConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#e74c3c','#3498db','#27ae60','#f39c12','#9B59B6','#1abc9c'];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.width = (8 + Math.random() * 8) + 'px';
      el.style.height = (12 + Math.random() * 8) + 'px';
      el.style.animationDuration = (2 + Math.random() * 2) + 's';
      el.style.animationDelay = (Math.random() * 1.5) + 's';
      container.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }
  },
};
