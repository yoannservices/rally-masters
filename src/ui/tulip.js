/* Tulipes de road-book (SVG, encre noire et rouge) : virages, sauts, ponts, gués. Utilisées par le HUD (notes du copilote). */
const INK = '#16120d', RED = '#c2132f';
const head = '<svg viewBox="0 0 40 40" aria-hidden="true">';

export function tulip(n) {
  if (n.type === 'jump') return head + `<path d="M6 30 L20 12 L34 30" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="34" r="2.6" fill="${INK}"/></svg>`;
  if (n.type === 'bridge') return head + `<path d="M4 22 Q20 6 36 22" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M8 24V33M20 17V33M32 24V33" stroke="${INK}" stroke-width="2.5"/></svg>`;
  if (n.type === 'ford') return head + `<path d="M4 20 q4 -5 8 0 t8 0 t8 0 t8 0 M4 28 q4 -5 8 0 t8 0 t8 0 t8 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`;
  if (n.type !== 'corner') return head + `<rect x="8" y="8" width="24" height="24" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M8 20H32" stroke="${INK}" stroke-width="2.5"/></svg>`;
  // virage : tronc droit puis arc dont l'angle dépend de la gravité (1 = épingle), comme dans codriver.js
  const turn = [0, 3.0, 2.0, 1.4, 0.9, 0.55, 0.3][n.sev] * (n.dir === 'L' ? 1 : -1), pts = [];
  let x = 20, y = 36, h = 0;
  pts.push([x, y]); y -= 10; pts.push([x, y]);
  const steps = 10, rad = n.sev === 1 ? 7 : 6 + n.sev * 2, total = Math.abs(turn);
  for (let i = 0; i < steps; i++) { h += turn / steps; x += Math.sin(h) * rad * total / steps * 1.4; y -= Math.cos(h) * rad * total / steps * 1.4; pts.push([x, y]); }
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return head + `<path d="${d}" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="36" r="3" fill="${INK}"/></svg>`;
}

/* Tulipes par type de case (menus et carnet de route) : même encre que le HUD. */
const K = (d, w = 3.5) => `<path d="${d}" fill="none" stroke="${RED}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const KINDS = {
  gauche: K('M28 36 V24 Q28 12 14 10') + `<circle cx="28" cy="36" r="3" fill="${INK}"/>`,
  droite: K('M12 36 V24 Q12 12 26 10') + `<circle cx="12" cy="36" r="3" fill="${INK}"/>`,
  epingle: K('M26 36 V14 Q26 4 18 4 Q10 4 10 12 Q10 20 16 20') + `<circle cx="26" cy="36" r="3" fill="${INK}"/>`,
  saut: K('M6 30 L20 12 L34 30') + `<circle cx="20" cy="34" r="2.6" fill="${INK}"/>`,
  pont: `<path d="M4 22 Q20 6 36 22" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M8 24V33M20 17V33M32 24V33" stroke="${INK}" stroke-width="2.5"/>`,
  gue: `<path d="M4 20 q4 -5 8 0 t8 0 t8 0 t8 0 M4 28 q4 -5 8 0 t8 0 t8 0 t8 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  carrefour: `<path d="M20 4V36M4 20H36" stroke="${INK}" stroke-width="2.5"/><path d="M20 20L32 8" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/>`,
  chicane: K('M10 36 V20 Q10 12 20 12 Q30 12 30 4') + `<circle cx="10" cy="36" r="3" fill="${INK}"/>`,
};
export const KIND_LIST = Object.keys(KINDS);
export const tuSvg = (kind, cls = '') => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${KINDS[kind]}</svg>`;
