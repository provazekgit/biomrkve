'use strict';

const Quiz = {
  _randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  _generateDims(shape, formulaId, difficulty) {
    const level = difficulty || 'medium';
    const dims = {};

    if (shape.id === 'trojuhelnik' && formulaId === 'obvod') {
      // Need valid triangle sides: a+b>c etc.
      const pA = shape.params.find(p => p.id === 'a')[level];
      const pB = shape.params.find(p => p.id === 'b')[level];
      const a = this._randInt(pA[0], pA[1]);
      const b = this._randInt(pB[0], pB[1]);
      // c must satisfy triangle inequality
      const cMin = Math.max(pA[0], Math.abs(a - b) + 1);
      const cMax = Math.min(pA[1], a + b - 1);
      const c = this._randInt(cMin, cMax);
      return { a, b, c };
    }

    const formula = shape.formulas[formulaId];
    for (const paramId of formula.params) {
      const paramDef = shape.params.find(p => p.id === paramId);
      if (!paramDef) continue;
      const [min, max] = paramDef[level];
      dims[paramId] = this._randInt(min, max);
    }

    // For triangle obsah we need v separately
    if (shape.id === 'trojuhelnik' && formulaId === 'obsah') {
      const vDef = shape.params.find(p => p.id === 'v');
      if (vDef) {
        const [min, max] = vDef[level];
        dims.v = this._randInt(min, max);
      }
    }

    return dims;
  },

  generateQuestion(shapeId, formulaId, difficulty) {
    const shape = DATA.shapes[shapeId];
    const formula = shape.formulas[formulaId];
    const dims = this._generateDims(shape, formulaId, difficulty);
    const exact = formula.fn(dims);
    const correctAnswer = Math.round(exact * 100) / 100;
    return {
      shapeId,
      formulaId,
      dims,
      correctAnswer,
      unit: formula.unit,
      formulaDisplay: formula.display,
      formulaHint: formula.hint,
    };
  },

  // Fisher-Yates shuffle
  _shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  generateQuestions(topic, count, difficulty) {
    const pool = DATA.topics[topic];
    if (!pool || pool.length === 0) return [];
    const shuffledPool = this._shuffle(pool);
    const questions = [];
    let i = 0;
    while (questions.length < count) {
      const { shapeId, formulaId } = shuffledPool[i % shuffledPool.length];
      questions.push(this.generateQuestion(shapeId, formulaId, difficulty));
      i++;
    }
    return questions;
  },

  validate(userInput, correctAnswer) {
    const cleaned = String(userInput).trim().replace(',', '.');
    const parsed = parseFloat(cleaned);
    if (isNaN(parsed)) return { valid: false };
    const tolerance = Math.max(Math.abs(correctAnswer) * 0.015, 0.5);
    return {
      valid: true,
      correct: Math.abs(parsed - correctAnswer) <= tolerance,
    };
  },
};
