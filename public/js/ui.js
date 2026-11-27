// Small shared helpers: escaping, randomness, icons and the bun mascot.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = (list, n) => shuffle(list).slice(0, n);
export const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const stroke = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const solid = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;

export const icons = {
  flame: solid('<path d="M12.6 2c.7 3.200-.9 4.900-2.400 6.800C8.700 10.700 7 12.600 7 15.200A5 5 0 0 0 12 20.500a5 5 0 0 0 5-5.300c0-2.200-1-3.800-1.700-5.300-.7 1.300-1.400 2-2.400 2.300.6-3 .500-6.700-.3-10.200z"/>'),
  heart: solid('<path d="M12 20.500S4.600 16 2.700 11.200C1.300 7.700 3.300 4 6.900 4c2 0 3.700 1 5.100 2.800C13.400 5 15.100 4 17.100 4c3.600 0 5.600 3.700 4.200 7.200C19.400 16 12 20.500 12 20.500z"/>'),
  // A round coin with a square hole, like old Chinese cash.
  coin: solid('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9 9h6v6H9z"/>'),
  star: solid('<path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z"/>'),
  check: stroke('<path d="M5 12.500l4.500 4.500L19 7.500"/>', 'stroke-width="3"'),
  close: stroke('<path d="M6 6l12 12M18 6L6 18"/>'),
  lock: solid('<path d="M7 10V8a5 5 0 0 1 10 0v2h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm2.500 0h5V8a2.500 2.500 0 0 0-5 0z"/>'),
  speaker: solid('<path d="M4 9.500v5a1 1 0 0 0 1 1h3l4.300 3.600a1 1 0 0 0 1.700-.8V5.700a1 1 0 0 0-1.700-.8L8 8.500H5a1 1 0 0 0-1 1z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'),
  book: stroke('<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500zM4 20.500A2.500 2.500 0 0 0 6.500 23H20M9 8h6"/>'),
  learn: solid('<rect x="5" y="2.500" width="14" height="19" rx="3.500"/>'),
  practice: stroke('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),
  words: stroke('<path d="M5 6h14M5 12h14M5 18h9"/>', 'stroke-width="2.800"'),
  me: solid('<circle cx="12" cy="8" r="4.500"/><path d="M3.500 21a8.500 8.500 0 0 1 17 0z"/>'),
  chevron: stroke('<path d="M9 5l7 7-7 7"/>'),
  ear: stroke('<path d="M7 9a5 5 0 0 1 10 0c0 3-2.500 3.500-2.500 6a3 3 0 0 1-5.800 1M10 9.500a2 2 0 0 1 4 0"/>'),
  redo: stroke('<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>'),
};

/** The bun. mood: 'happy' | 'cheer' | 'sad' */
export function bun(mood = 'happy') {
  const ink = '#1B2B26';
  const eyes =
    mood === 'cheer'
      ? `<path d="M38 64q6-8 12 0M70 64q6-8 12 0" stroke="${ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
      : `<circle cx="44" cy="63" r="4.500" fill="${ink}"/><circle cx="76" cy="63" r="4.500" fill="${ink}"/>`;
  const mouth =
    mood === 'cheer'
      ? `<path d="M51 71h18a9 9 0 0 1-18 0z" fill="${ink}"/>`
      : mood === 'sad'
        ? `<path d="M52 77q8-7 16 0" stroke="${ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`
        : `<path d="M52 72q8 8 16 0" stroke="${ink}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  const extra =
    mood === 'cheer'
      ? `<g fill="#F2B01E"><path d="M14 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M104 14l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z"/><path d="M108 46l1.200 3 3 1.200-3 1.200-1.200 3-1.200-3-3-1.200 3-1.200z"/></g>`
      : mood === 'sad'
        ? `<path d="M82 70q4 7 0 10q-4-3 0-10z" fill="#6FB7F0"/>`
        : '';
  return `<svg class="bun" viewBox="0 0 120 108" aria-hidden="true">
    <ellipse cx="60" cy="99" rx="36" ry="5" fill="rgba(0,0,0,.13)"/>
    <path d="M12 70c0-29 21-50 48-50s48 21 48 50c0 17-20 26-48 26S12 87 12 70z" fill="#FFFDF4" stroke="#CFC3A2" stroke-width="3"/>
    <path d="M60 20c-4 8-4 13 0 19M47 23c-1 7 1 11 5 15M73 23c1 7-1 11-5 15" stroke="#CFC3A2" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="33" cy="74" rx="7" ry="4.500" fill="#F4A3A0" opacity=".75"/>
    <ellipse cx="87" cy="74" rx="7" ry="4.500" fill="#F4A3A0" opacity=".75"/>
    ${eyes}${mouth}${extra}
  </svg>`;
}

/** Characters with their Jyutping stacked above. */
export function zhHtml(zh, jp, cls = '') {
  return `<span class="cw ${cls}"><span class="jp">${esc(jp || '')}</span><span class="hz">${esc(zh)}</span></span>`;
}

/** A small tone contour drawn on a 1 to 5 pitch scale. */
export function toneGlyph(shape) {
  const y = (p) => 30 - (p - 1) * 6.500;
  return `<svg class="tone-glyph" viewBox="0 0 40 34" aria-hidden="true">
    <path d="M6 ${y(shape[0])}L34 ${y(shape[1])}" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" fill="none"/>
  </svg>`;
}
