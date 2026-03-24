'use strict';

// ===== GLOBAL APP STATE =====
const AppState = {
  currentTopic: null,
  currentScreen: 'home',
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    answers: [],
    attemptsLeft: 2,
  },

  startTopic(topic) {
    this.currentTopic = topic;
    this.quiz.questions = Quiz.generateQuestions(topic, 10, 'medium');
    this.quiz.index = 0;
    this.quiz.score = 0;
    this.quiz.answers = [];
    showScreen('quiz');
    this._renderCurrentQuestion();
  },

  _renderCurrentQuestion() {
    const q = this.quiz.questions[this.quiz.index];
    this.quiz.attemptsLeft = 2;
    UI.renderQuestion(q, this.quiz.index, this.quiz.questions.length, this.quiz.score);
  },

  submitAnswer() {
    const input = document.getElementById('quiz-answer-input');
    const q = this.quiz.questions[this.quiz.index];
    const result = Quiz.validate(input.value, q.correctAnswer);

    if (!result.valid) {
      input.classList.add('wrong');
      setTimeout(() => input.classList.remove('wrong'), 400);
      input.focus();
      return;
    }

    if (result.correct) {
      this.quiz.score++;
      this.quiz.answers.push({ correct: true, userAnswer: parseFloat(input.value.replace(',', '.')) });
      Progress.record(q.shapeId, q.formulaId, true);
      UI.showFeedback(true, q.correctAnswer, q.unit, 0);
    } else {
      this.quiz.attemptsLeft--;
      if (this.quiz.attemptsLeft > 0) {
        UI.showFeedback(false, q.correctAnswer, q.unit, this.quiz.attemptsLeft);
      } else {
        this.quiz.answers.push({ correct: false, userAnswer: parseFloat(input.value.replace(',', '.')) });
        Progress.record(q.shapeId, q.formulaId, false);
        UI.showFeedback(false, q.correctAnswer, q.unit, 0);
      }
    }
  },

  nextQuestion() {
    this.quiz.index++;
    if (this.quiz.index >= this.quiz.questions.length) {
      showScreen('results');
      UI.renderResults(this.quiz.answers, this.quiz.questions);
    } else {
      this._renderCurrentQuestion();
    }
  },
};

// ===== SCREEN MANAGEMENT =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`screen-${id}`).classList.add('active');
  AppState.currentScreen = id;
  window.scrollTo(0, 0);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  UI.updateHomeProgress();

  // Home topic buttons
  document.querySelectorAll('[data-topic]').forEach(btn => {
    btn.addEventListener('click', () => AppState.startTopic(btn.dataset.topic));
  });

  // Formulas button on home
  document.querySelector('[data-action="formulas"]').addEventListener('click', () => {
    showScreen('formulas');
    UI.renderFormulaCards('2d');
  });

  // Formulas back
  document.getElementById('formulas-back').addEventListener('click', () => showScreen('home'));

  // Formula tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      UI.renderFormulaCards(btn.dataset.tab);
    });
  });

  // Quiz back
  document.getElementById('quiz-back').addEventListener('click', () => {
    if (confirm('Opravdu chceš skončit kvíz?')) showScreen('home');
  });

  // Quiz submit
  document.getElementById('quiz-submit-btn').addEventListener('click', () => AppState.submitAnswer());
  document.getElementById('quiz-answer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') AppState.submitAnswer();
  });

  // Quiz next
  document.getElementById('quiz-next-btn').addEventListener('click', () => AppState.nextQuestion());

  // Results buttons
  document.getElementById('results-again-btn').addEventListener('click', () => {
    AppState.startTopic(AppState.currentTopic);
  });
  document.getElementById('results-home-btn').addEventListener('click', () => {
    UI.updateHomeProgress();
    showScreen('home');
  });
});
