'use strict';

// All shape definitions, formulas, and Czech labels
const DATA = {
  shapes: {
    ctverec: {
      id: 'ctverec',
      name: 'Čtverec',
      category: '2d',
      svgKey: 'square',
      formulas: {
        obsah: {
          label: 'Obsah',
          display: 'S = a²',
          hint: 'S = a × a',
          unit: 'cm²',
          params: ['a'],
          fn: (d) => d.a * d.a,
        },
        obvod: {
          label: 'Obvod',
          display: 'o = 4 · a',
          hint: 'o = 4 × a',
          unit: 'cm',
          params: ['a'],
          fn: (d) => 4 * d.a,
        },
      },
      params: [
        { id: 'a', label: 'a', unitLabel: 'cm', easy: [2, 10], medium: [3, 15], hard: [4, 20] },
      ],
    },

    obdelnik: {
      id: 'obdelnik',
      name: 'Obdélník',
      category: '2d',
      svgKey: 'rectangle',
      formulas: {
        obsah: {
          label: 'Obsah',
          display: 'S = a · b',
          hint: 'S = a × b',
          unit: 'cm²',
          params: ['a', 'b'],
          fn: (d) => d.a * d.b,
        },
        obvod: {
          label: 'Obvod',
          display: 'o = 2 · (a + b)',
          hint: 'o = 2 × (a + b)',
          unit: 'cm',
          params: ['a', 'b'],
          fn: (d) => 2 * (d.a + d.b),
        },
      },
      params: [
        { id: 'a', label: 'a', unitLabel: 'cm', easy: [2, 10], medium: [3, 15], hard: [4, 20] },
        { id: 'b', label: 'b', unitLabel: 'cm', easy: [2, 10], medium: [3, 15], hard: [4, 20] },
      ],
    },

    trojuhelnik: {
      id: 'trojuhelnik',
      name: 'Trojúhelník',
      category: '2d',
      svgKey: 'triangle',
      formulas: {
        obsah: {
          label: 'Obsah',
          display: 'S = (a · v) / 2',
          hint: 'S = (základna × výška) ÷ 2',
          unit: 'cm²',
          params: ['a', 'v'],
          fn: (d) => (d.a * d.v) / 2,
        },
        obvod: {
          label: 'Obvod',
          display: 'o = a + b + c',
          hint: 'o = součet všech stran',
          unit: 'cm',
          params: ['a', 'b', 'c'],
          fn: (d) => d.a + d.b + d.c,
        },
      },
      params: [
        { id: 'a', label: 'a', unitLabel: 'cm', easy: [3, 10], medium: [4, 15], hard: [5, 20] },
        { id: 'b', label: 'b', unitLabel: 'cm', easy: [3, 10], medium: [4, 15], hard: [5, 20] },
        { id: 'c', label: 'c', unitLabel: 'cm', easy: [3, 10], medium: [4, 15], hard: [5, 20] },
        { id: 'v', label: 'v', unitLabel: 'cm', easy: [2, 9], medium: [3, 12], hard: [4, 18] },
      ],
    },

    kruh: {
      id: 'kruh',
      name: 'Kruh',
      category: '2d',
      svgKey: 'circle',
      formulas: {
        obsah: {
          label: 'Obsah',
          display: 'S = π · r²',
          hint: 'S = π × r × r    (π ≈ 3,14)',
          unit: 'cm²',
          params: ['r'],
          fn: (d) => Math.PI * d.r * d.r,
        },
        obvod: {
          label: 'Obvod (obvod kružnice)',
          display: 'o = 2 · π · r',
          hint: 'o = 2 × π × r    (π ≈ 3,14)',
          unit: 'cm',
          params: ['r'],
          fn: (d) => 2 * Math.PI * d.r,
        },
      },
      params: [
        { id: 'r', label: 'r', unitLabel: 'cm', easy: [2, 8], medium: [2, 10], hard: [3, 12] },
      ],
    },

    krychle: {
      id: 'krychle',
      name: 'Krychle',
      category: '3d',
      svgKey: 'cube',
      formulas: {
        objem: {
          label: 'Objem',
          display: 'V = a³',
          hint: 'V = a × a × a',
          unit: 'cm³',
          params: ['a'],
          fn: (d) => d.a * d.a * d.a,
        },
        povrch: {
          label: 'Povrch',
          display: 'P = 6 · a²',
          hint: 'P = 6 × a × a',
          unit: 'cm²',
          params: ['a'],
          fn: (d) => 6 * d.a * d.a,
        },
      },
      params: [
        { id: 'a', label: 'a', unitLabel: 'cm', easy: [2, 6], medium: [2, 8], hard: [3, 10] },
      ],
    },

    kvadr: {
      id: 'kvadr',
      name: 'Kvádr',
      category: '3d',
      svgKey: 'cuboid',
      formulas: {
        objem: {
          label: 'Objem',
          display: 'V = a · b · c',
          hint: 'V = délka × šířka × výška',
          unit: 'cm³',
          params: ['a', 'b', 'c'],
          fn: (d) => d.a * d.b * d.c,
        },
        povrch: {
          label: 'Povrch',
          display: 'P = 2 · (ab + bc + ca)',
          hint: 'P = 2 × (a×b + b×c + c×a)',
          unit: 'cm²',
          params: ['a', 'b', 'c'],
          fn: (d) => 2 * (d.a * d.b + d.b * d.c + d.c * d.a),
        },
      },
      params: [
        { id: 'a', label: 'a', unitLabel: 'cm', easy: [2, 8], medium: [2, 10], hard: [3, 12] },
        { id: 'b', label: 'b', unitLabel: 'cm', easy: [2, 8], medium: [2, 10], hard: [3, 12] },
        { id: 'c', label: 'c', unitLabel: 'cm', easy: [2, 8], medium: [2, 10], hard: [3, 12] },
      ],
    },

    valec: {
      id: 'valec',
      name: 'Válec',
      category: '3d',
      svgKey: 'cylinder',
      formulas: {
        objem: {
          label: 'Objem',
          display: 'V = π · r² · v',
          hint: 'V = π × r × r × v    (π ≈ 3,14)',
          unit: 'cm³',
          params: ['r', 'v'],
          fn: (d) => Math.PI * d.r * d.r * d.v,
        },
        povrch: {
          label: 'Povrch',
          display: 'P = 2 · π · r · (r + v)',
          hint: 'P = 2 × π × r × (r + v)    (π ≈ 3,14)',
          unit: 'cm²',
          params: ['r', 'v'],
          fn: (d) => 2 * Math.PI * d.r * (d.r + d.v),
        },
      },
      params: [
        { id: 'r', label: 'r', unitLabel: 'cm', easy: [2, 6], medium: [2, 8], hard: [3, 10] },
        { id: 'v', label: 'v', unitLabel: 'cm', easy: [3, 10], medium: [4, 14], hard: [5, 18] },
      ],
    },
  },

  // Topic → shape+formula combinations
  topics: {
    '2d-obsah-obvod': [
      { shapeId: 'ctverec',    formulaId: 'obsah' },
      { shapeId: 'ctverec',    formulaId: 'obvod' },
      { shapeId: 'obdelnik',   formulaId: 'obsah' },
      { shapeId: 'obdelnik',   formulaId: 'obvod' },
      { shapeId: 'trojuhelnik',formulaId: 'obsah' },
      { shapeId: 'trojuhelnik',formulaId: 'obvod' },
      { shapeId: 'kruh',       formulaId: 'obsah' },
      { shapeId: 'kruh',       formulaId: 'obvod' },
    ],
    '3d-objem-povrch': [
      { shapeId: 'krychle', formulaId: 'objem' },
      { shapeId: 'krychle', formulaId: 'povrch' },
      { shapeId: 'kvadr',   formulaId: 'objem' },
      { shapeId: 'kvadr',   formulaId: 'povrch' },
      { shapeId: 'valec',   formulaId: 'objem' },
      { shapeId: 'valec',   formulaId: 'povrch' },
    ],
    all: [], // filled below
  },

  formulaOrder2d: ['ctverec', 'obdelnik', 'trojuhelnik', 'kruh'],
  formulaOrder3d: ['krychle', 'kvadr', 'valec'],
};

// Build "all" topic
DATA.topics.all = [...DATA.topics['2d-obsah-obvod'], ...DATA.topics['3d-objem-povrch']];

// Czech number formatting helper
function czNum(n) {
  // Round to 2 decimals, replace . with ,
  const rounded = Math.round(n * 100) / 100;
  return String(rounded).replace('.', ',');
}
