'use strict';

const PROGRESS_KEY = 'geom_progress_v1';

const Progress = {
  _default() {
    return {
      totalAnswered: 0,
      totalCorrect: 0,
      streakCurrent: 0,
      streakBest: 0,
      shapeStats: {},
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return this._default();
      return Object.assign(this._default(), JSON.parse(raw));
    } catch (e) {
      return this._default();
    }
  },

  save(data) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(data)); } catch (e) {}
  },

  record(shapeId, formulaId, correct) {
    const data = this.load();
    data.totalAnswered++;
    if (correct) {
      data.totalCorrect++;
      data.streakCurrent++;
      if (data.streakCurrent > data.streakBest) data.streakBest = data.streakCurrent;
    } else {
      data.streakCurrent = 0;
    }
    const key = `${shapeId}-${formulaId}`;
    if (!data.shapeStats[key]) data.shapeStats[key] = { correct: 0, total: 0 };
    data.shapeStats[key].total++;
    if (correct) data.shapeStats[key].correct++;
    this.save(data);
    return data;
  },

  getWeakAreas() {
    const data = this.load();
    const weak = [];
    for (const [key, stats] of Object.entries(data.shapeStats)) {
      if (stats.total >= 3 && stats.correct / stats.total < 0.7) {
        const [shapeId, formulaId] = key.split('-');
        const shape = DATA.shapes[shapeId];
        if (shape && shape.formulas[formulaId]) {
          weak.push(`${shape.name} – ${shape.formulas[formulaId].label}`);
        }
      }
    }
    return weak;
  },

  getSummary() {
    return this.load();
  },
};
