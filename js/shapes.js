'use strict';

// SVG generators for each shape.
// Each function accepts a dims object (may be null for static card display)
// and returns an SVG string.

const SHAPES = {
  square(dims, isStatic) {
    const a = dims ? dims.a : '?';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Čtverec se stranou ${a} cm">
      <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#555"/></marker></defs>
      <rect x="35" y="35" width="130" height="130" fill="#e74c3c22" stroke="#e74c3c" stroke-width="3" rx="3"/>
      <!-- bottom dimension -->
      <line x1="35" y1="183" x2="165" y2="183" stroke="#555" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="165" y1="183" x2="35" y2="183" stroke="#555" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="100" y="197" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="700" fill="#555">a = ${a} cm</text>
      <!-- right dimension -->
      <line x1="183" y1="35" x2="183" y2="165" stroke="#555" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="183" y1="165" x2="183" y2="35" stroke="#555" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="197" y="103" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="700" fill="#555" transform="rotate(90,197,103)">a = ${a} cm</text>
    </svg>`;
  },

  rectangle(dims, isStatic) {
    const a = dims ? dims.a : '?';
    const b = dims ? dims.b : '?';
    const aw = 120, bh = 100;
    const x0 = 15, y0 = 40, x1 = x0 + aw, y1 = y0 + bh;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Obdélník a×b">
      <defs><marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#555"/></marker></defs>
      <rect x="${x0}" y="${y0}" width="${aw}" height="${bh}" fill="#e67e2222" stroke="#e67e22" stroke-width="3" rx="3"/>
      <!-- bottom label (a) -->
      <line x1="${x0}" y1="155" x2="${x1}" y2="155" stroke="#555" stroke-width="1.5" marker-end="url(#arr2)"/>
      <line x1="${x1}" y1="155" x2="${x0}" y2="155" stroke="#555" stroke-width="1.5" marker-end="url(#arr2)"/>
      <text x="${(x0+x1)/2}" y="170" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="700" fill="#555">a = ${a} cm</text>
      <!-- right label (b) -->
      <line x1="150" y1="${y0}" x2="150" y2="${y1}" stroke="#555" stroke-width="1.5" marker-end="url(#arr2)"/>
      <line x1="150" y1="${y1}" x2="150" y2="${y0}" stroke="#555" stroke-width="1.5" marker-end="url(#arr2)"/>
      <text x="165" y="${(y0+y1)/2+5}" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="700" fill="#555" transform="rotate(90,165,${(y0+y1)/2})">b = ${b} cm</text>
    </svg>`;
  },

  triangle(dims, isStatic) {
    const a = dims ? dims.a : '?';
    const b = dims ? dims.b : '?';
    const c = dims ? dims.c : '?';
    const v = dims ? dims.v : '?';
    // Fixed right-triangle shape for clarity
    const x1 = 20, y1 = 165, x2 = 160, y2 = 165, x3 = 60, y3 = 35;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Trojúhelník">
      <polygon points="${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="#27ae6022" stroke="#27ae60" stroke-width="3"/>
      <!-- height dashed line -->
      <line x1="60" y1="165" x2="60" y2="35" stroke="#27ae60" stroke-width="1.5" stroke-dasharray="5,4"/>
      <!-- height label v -->
      <text x="72" y="110" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#27ae60">v = ${v} cm</text>
      <!-- base label a -->
      <text x="85" y="185" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#555">a = ${a} cm</text>
      <!-- side b label -->
      <text x="22" y="108" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#555" transform="rotate(-62,22,108)">b = ${b} cm</text>
      <!-- side c label -->
      <text x="116" y="97" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#555" transform="rotate(50,116,97)">c = ${c} cm</text>
    </svg>`;
  },

  circle(dims, isStatic) {
    const r = dims ? dims.r : '?';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Kruh s poloměrem ${r} cm">
      <circle cx="100" cy="100" r="75" fill="#3498db22" stroke="#3498db" stroke-width="3"/>
      <!-- radius line -->
      <line x1="100" y1="100" x2="175" y2="100" stroke="#3498db" stroke-width="2" stroke-dasharray="5,3"/>
      <circle cx="100" cy="100" r="4" fill="#3498db"/>
      <!-- label -->
      <text x="137" y="93" text-anchor="middle" font-family="Nunito,sans-serif" font-size="14" font-weight="700" fill="#3498db">r = ${r} cm</text>
    </svg>`;
  },

  cube(dims, isStatic) {
    const a = dims ? dims.a : '?';
    // Isometric-like cube using offset polygons
    // Top face, left face, right face
    const cx = 100, cy = 55;
    const w = 70, h = 40;
    const top = `${cx},${cy} ${cx+w},${cy+h} ${cx},${cy+2*h} ${cx-w},${cy+h}`;
    const left = `${cx-w},${cy+h} ${cx},${cy+2*h} ${cx},${cy+2*h+h*1.2} ${cx-w},${cy+h+h*1.2}`;
    const right = `${cx+w},${cy+h} ${cx},${cy+2*h} ${cx},${cy+2*h+h*1.2} ${cx+w},${cy+h+h*1.2}`;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Krychle se stranou ${a} cm">
      <polygon points="${top}"  fill="#8e44ad33" stroke="#8e44ad" stroke-width="2.5"/>
      <polygon points="${left}" fill="#8e44ad22" stroke="#8e44ad" stroke-width="2.5"/>
      <polygon points="${right}" fill="#8e44ad44" stroke="#8e44ad" stroke-width="2.5"/>
      <text x="100" y="185" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="700" fill="#8e44ad">a = ${a} cm</text>
    </svg>`;
  },

  cuboid(dims, isStatic) {
    const a = dims ? dims.a : '?';
    const b = dims ? dims.b : '?';
    const c = dims ? dims.c : '?';
    const cx = 100, cy = 45;
    const w = 65, dh = 32, bh = 70;
    const top = `${cx},${cy} ${cx+w},${cy+dh} ${cx},${cy+2*dh} ${cx-w},${cy+dh}`;
    const left = `${cx-w},${cy+dh} ${cx},${cy+2*dh} ${cx},${cy+2*dh+bh} ${cx-w},${cy+dh+bh}`;
    const right = `${cx+w},${cy+dh} ${cx},${cy+2*dh} ${cx},${cy+2*dh+bh} ${cx+w},${cy+dh+bh}`;
    return `<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" aria-label="Kvádr a×b×c">
      <polygon points="${top}"  fill="#d3540022" stroke="#d35400" stroke-width="2.5"/>
      <polygon points="${left}" fill="#d3540011" stroke="#d35400" stroke-width="2.5"/>
      <polygon points="${right}" fill="#d3540033" stroke="#d35400" stroke-width="2.5"/>
      <text x="28" y="148" font-family="Nunito,sans-serif" font-size="12" font-weight="700" fill="#d35400">c=${c}cm</text>
      <text x="140" y="148" font-family="Nunito,sans-serif" font-size="12" font-weight="700" fill="#d35400">b=${b}cm</text>
      <text x="100" y="205" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#d35400">a = ${a} cm</text>
    </svg>`;
  },

  cylinder(dims, isStatic) {
    const r = dims ? dims.r : '?';
    const v = dims ? dims.v : '?';
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="Válec r=${r} v=${v}">
      <!-- body -->
      <rect x="45" y="60" width="110" height="100" fill="#16a08522" stroke="none"/>
      <!-- bottom ellipse -->
      <ellipse cx="100" cy="160" rx="55" ry="20" fill="#16a08533" stroke="#16a085" stroke-width="2.5"/>
      <!-- top ellipse -->
      <ellipse cx="100" cy="60" rx="55" ry="20" fill="#16a08544" stroke="#16a085" stroke-width="2.5"/>
      <!-- side lines -->
      <line x1="45" y1="60" x2="45" y2="160" stroke="#16a085" stroke-width="2.5"/>
      <line x1="155" y1="60" x2="155" y2="160" stroke="#16a085" stroke-width="2.5"/>
      <!-- height arrow -->
      <line x1="170" y1="60" x2="170" y2="160" stroke="#555" stroke-width="1.5"/>
      <text x="183" y="115" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#555" transform="rotate(90,183,115)">v = ${v} cm</text>
      <!-- radius line -->
      <line x1="100" y1="60" x2="155" y2="60" stroke="#16a085" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="127" y="52" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="700" fill="#16a085">r = ${r} cm</text>
    </svg>`;
  },
};

function getShapeSVG(shapeId, dims) {
  const shape = DATA.shapes[shapeId];
  if (!shape) return '';
  const gen = SHAPES[shape.svgKey];
  if (!gen) return '';
  return gen(dims || null, !dims);
}
