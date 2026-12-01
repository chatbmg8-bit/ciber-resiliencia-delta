/* Paletas de ilustración. TEMA: 'a' Centro de control (índigo + cian) · 'b' Circuito (verde azulado + violeta) · 'l' libreta (anterior) */
const TEMA = (typeof window !== 'undefined' && window.TEMA) || 'a';
const PALETAS = {
  l: { tinta: '#18211e', pino: '#1d6b57', menta: '#cfe8dd', papel: '#fffdf7', violeta: '#5a3ea6', lila: '#e6defa', ambar: '#e3a21a', crema: '#fbe9bd', rojo: '#c43d2f', rosa: '#fde3df', renglon: '#9fd0bd', fondo: '#cfe8dd' },
  a: { tinta: '#0d1530', pino: '#3d3bd4', menta: '#d9dafc', papel: '#ffffff', violeta: '#0b8aa0', lila: '#cdeef4', ambar: '#f0a31b', crema: '#e9ecf6', rojo: '#d6455d', rosa: '#fde3e8', renglon: '#a9b0f2', fondo: '#e7e9fb' },
  b: { tinta: '#0c1a18', pino: '#0f7668', menta: '#cdeee6', papel: '#ffffff', violeta: '#6a4bd8', lila: '#e4dcfb', ambar: '#e9a21f', crema: '#e3f1ee', rojo: '#d1453b', rosa: '#fde4e1', renglon: '#8fd3c4', fondo: '#dff2ed' }
};
const COL = PALETAS[TEMA] || PALETAS.a;
const _s = `stroke="${COL.tinta}" stroke-width="${TEMA === 'l' ? 2.5 : 2.1}" stroke-linejoin="round" stroke-linecap="round"`;
const _svg = (vb, body, cls) => `<svg class="ilus ${cls || ''}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const _blob = (f) => TEMA === 'l' ? `<path d="M18 70 Q16 22 72 22 Q140 16 143 64 Q146 106 84 104 Q20 108 18 70Z" fill="${f}"/>`
  : `<rect x="14" y="14" width="132" height="94" rx="16" fill="${f}"/><path d="M14 40 H146 M14 66 H146 M14 92 H146 M46 14 V108 M80 14 V108 M114 14 V108" stroke="#ffffff" stroke-width="1.2" opacity=".75"/><path d="M14 30 V14 H30 M130 14 H146 V30 M146 92 V108 H130 M30 108 H14 V92" fill="none" stroke="${COL.pino}" stroke-width="2.4" stroke-linecap="round"/>`;

const ILUS = {
  m1: _svg('0 0 160 120', `${_blob(COL.menta)}
    <rect x="38" y="46" width="72" height="48" rx="5" fill="${COL.papel}" ${_s}/><path d="M40 49 L74 74 L108 49" fill="none" ${_s}/>
    <path d="M120 6 V40" stroke="${COL.tinta}" stroke-width="1.8"/><path d="M120 40 v12 a7 7 0 1 1 -13 -4" fill="none" stroke="${COL.violeta}" stroke-width="3.2" stroke-linecap="round"/><path d="M107 48 l-2 -6" stroke="${COL.violeta}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="36" cy="40" r="11" fill="${COL.ambar}" ${_s}/><path d="M36 34 v7 M36 45.5 v.5" stroke="${COL.tinta}" stroke-width="2.8" stroke-linecap="round"/>`),
  m2: _svg('0 0 160 120', `${_blob(COL.crema)}
    <path d="M34 42 h28 l6 7 h52 a4 4 0 0 1 4 4 v38 a4 4 0 0 1 -4 4 h-86 a4 4 0 0 1 -4 -4 v-45 a4 4 0 0 1 4 -4z" fill="${COL.papel}" ${_s}/>
    ${[[56, 68, COL.menta], [79, 63, COL.lila], [102, 68, COL.menta]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="7" fill="${f}" ${_s}/><path d="M${x - 10} ${y + 21} a10 10 0 0 1 20 0" fill="${f}" ${_s}/>`).join('')}
    <circle cx="128" cy="34" r="9" fill="${COL.ambar}" ${_s}/><path d="M134 40 l14 12 m-5 -4 l-3 4 m-3 -7 l-3 4" fill="none" ${_s}/>`),
  m3: _svg('0 0 160 120', `${_blob(COL.menta)}
    <path d="M60 46 a12 12 0 0 1 22 -6 a11 11 0 0 1 20 8 a8 8 0 0 1 -2 16 h-38 a9 9 0 0 1 -2 -18z" fill="${COL.papel}" ${_s}/>
    <rect x="26" y="76" width="42" height="24" rx="5" fill="${COL.pino}" ${_s}/><circle cx="58" cy="88" r="3" fill="${COL.menta}"/>
    <path d="M94 74 h14 l4 5 h22 a3 3 0 0 1 3 3 v18 a3 3 0 0 1 -3 3 h-40 a3 3 0 0 1 -3 -3 v-23 a3 3 0 0 1 3 -3z" fill="${COL.crema}" ${_s}/>
    <path d="M50 72 Q52 62 62 62" fill="none" stroke="${COL.tinta}" stroke-width="2" stroke-dasharray="4 4"/><path d="M112 70 Q110 62 100 62" fill="none" stroke="${COL.tinta}" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="80" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="${COL.pino}" font-family="system-ui,sans-serif">3·2·1</text>`),
  m4: _svg('0 0 160 120', `${_blob(COL.rosa)}
    <path d="M28 40 h26 l6 7 h50 a4 4 0 0 1 4 4 v44 a4 4 0 0 1 -4 4 h-82 a4 4 0 0 1 -4 -4 v-51 a4 4 0 0 1 4 -4z" fill="${COL.crema}" ${_s}/>
    <path d="M58 64 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="${COL.tinta}" stroke-width="3.2"/><rect x="52" y="62" width="36" height="30" rx="5" fill="${COL.rojo}" ${_s}/><circle cx="70" cy="74" r="3.6" fill="${COL.papel}"/><path d="M70 76 v7" stroke="${COL.papel}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="124" cy="38" r="16" fill="${COL.papel}" ${_s}/><path d="M124 29 v9 l7 4" fill="none" ${_s}/><path d="M110 24 l-5 -5 M138 24 l5 -5" ${_s}/>`),
  m5: _svg('0 0 160 120', `${_blob(COL.crema)}
    <rect x="40" y="26" width="48" height="70" rx="7" fill="${COL.pino}" ${_s}/><rect x="47" y="33" width="34" height="15" rx="2" fill="${COL.menta}" stroke="${COL.tinta}" stroke-width="1.5"/>
    ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${48 + c * 11}" y="${55 + r * 12}" width="8" height="8" rx="2" fill="${r === 2 && c === 2 ? COL.ambar : COL.papel}"/>`).join('')).join('')}
    <path d="M100 74 v18 a17 5.5 0 0 0 34 0 v-18" fill="${COL.ambar}" ${_s}/><path d="M100 83 a17 5.5 0 0 0 34 0" fill="none" ${_s}/><ellipse cx="117" cy="74" rx="17" ry="5.5" fill="#f2c14e" ${_s}/>
    <text x="117" y="77" text-anchor="middle" font-size="8" font-weight="800" fill="${COL.tinta}" font-family="system-ui,sans-serif">$</text>`),
  m6: _svg('0 0 160 120', `${_blob(COL.lila)}
    <rect x="34" y="20" width="58" height="80" rx="4" fill="${COL.papel}" ${_s}/>
    <rect x="42" y="32" width="30" height="7" rx="1" fill="${COL.tinta}"/><path d="M42 48 h40 M42 58 h34" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/><rect x="42" y="66" width="22" height="7" rx="1" fill="${COL.tinta}"/><path d="M68 70 h14 M42 82 h40" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 52 h36 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 h-18 l-9 8 v-8 h-9 a6 6 0 0 1 -6 -6 v-18 a6 6 0 0 1 6 -6z" fill="${COL.papel}" ${_s}/>
    <text x="118" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="${COL.violeta}" font-family="system-ui,sans-serif">IA</text>`),
  m7: _svg('0 0 160 120', `${_blob(COL.menta)}
    <path d="M80 28 v64" stroke="${COL.tinta}" stroke-width="3.2" stroke-linecap="round"/><path d="M58 98 h44" stroke="${COL.tinta}" stroke-width="3.2" stroke-linecap="round"/><path d="M40 40 h80" stroke="${COL.tinta}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="80" cy="28" r="5" fill="${COL.ambar}" ${_s}/><path d="M40 40 l-11 25 M40 40 l11 25 M120 40 l-11 25 M120 40 l11 25" stroke="${COL.tinta}" stroke-width="1.8"/>
    <path d="M26 65 h28 a14 8 0 0 1 -28 0z" fill="${COL.papel}" ${_s}/><path d="M106 65 h28 a14 8 0 0 1 -28 0z" fill="${COL.lila}" ${_s}/><rect x="33" y="52" width="14" height="13" rx="1.5" fill="${COL.papel}" ${_s}/><circle cx="120" cy="58" r="6" fill="${COL.violeta}" ${_s}/>`),
  m8: _svg('0 0 160 120', `${_blob(COL.menta)}
    <rect x="22" y="26" width="70" height="36" rx="11" fill="${COL.papel}" ${_s}/><path d="M34 40 h40 M34 50 h28" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="92" cy="28" r="11" fill="#2e7d4f" ${_s}/><path d="M86.5 28 l4 4 l7 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="66" y="70" width="70" height="36" rx="11" fill="${COL.rosa}" ${_s}/><path d="M78 84 h40 M78 94 h26" stroke="#f3b8af" stroke-width="3" stroke-linecap="round"/>
    <circle cx="136" cy="72" r="11" fill="${COL.rojo}" ${_s}/><path d="M131.5 67.5 l9 9 M140.5 67.5 l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  m9: _svg('0 0 160 120', `${_blob(COL.lila)}
    <rect x="26" y="32" width="62" height="74" rx="3" fill="${COL.papel}" ${_s}/><text x="36" y="48" font-size="9" font-weight="800" fill="${COL.pino}" font-family="system-ui,sans-serif">CFDI</text><path d="M36 58 h42 M36 66 h34 M36 74 h40" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(-10 66 90)"><circle cx="66" cy="90" r="11" fill="none" stroke="${COL.violeta}" stroke-width="2.6"/><circle cx="66" cy="90" r="6.5" fill="none" stroke="${COL.violeta}" stroke-width="1.4"/></g>
    <g transform="rotate(14 116 46)"><path d="M108 14 a8 8 0 0 1 16 0 v14 h-16z" fill="${COL.violeta}" ${_s}/><rect x="112" y="28" width="8" height="9" fill="${COL.ambar}" ${_s}/><rect x="99" y="37" width="34" height="11" rx="2" fill="${COL.pino}" ${_s}/><rect x="101" y="48" width="30" height="5" fill="${COL.violeta}" ${_s}/></g>`),
  hero: _svg('0 0 260 190', `<path d="M14 112 Q8 34 102 28 Q236 14 248 98 Q258 176 142 178 Q22 186 14 112Z" fill="${COL.menta}"/>
    <path d="M30 70 q52 -16 96 6 v92 q-44 -20 -96 -6z" fill="${COL.papel}" ${_s}/><path d="M126 76 q44 -22 96 -6 v92 q-52 -14 -96 6z" fill="${COL.papel}" ${_s}/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M40 ${88 + i * 12} q38 -10 76 4" fill="none" stroke="${COL.renglon}" stroke-width="1.6"/><path d="M136 ${92 + i * 12} q38 -16 76 -6" fill="none" stroke="${COL.renglon}" stroke-width="1.6"/>`).join('')}
    <path d="M54 80 v78" stroke="${COL.rojo}" stroke-width="1.2" opacity=".55"/>
    <g transform="rotate(-14 84 132)"><circle cx="84" cy="132" r="19" fill="none" stroke="${COL.violeta}" stroke-width="3.4"/><circle cx="84" cy="132" r="13" fill="none" stroke="${COL.violeta}" stroke-width="1.6"/><path d="M77 132 l5 5 l9 -10" fill="none" stroke="${COL.violeta}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <path d="M180 82 l26 9 v19 c0 19 -12 30 -26 37 c-14 -7 -26 -18 -26 -37 v-19z" fill="${COL.pino}" ${_s}/><path d="M169 114 l8 8 l15 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="rotate(-18 60 42)"><path d="M52 14 a8 8 0 0 1 16 0 v16 h-16z" fill="${COL.violeta}" ${_s}/><rect x="56" y="30" width="8" height="9" fill="${COL.ambar}" ${_s}/><rect x="43" y="39" width="34" height="11" rx="2" fill="${COL.pino}" ${_s}/><rect x="45" y="50" width="30" height="5" fill="${COL.violeta}" ${_s}/></g>
    <path d="M226 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z M240 72 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2z" fill="${COL.ambar}"/>`, 'hero-il'),
  /* Iconos de las tareas del dueño (48 × 48) */
  sim: _svg('0 0 48 48', `<path d="M24 5 L40 11 V24 C40 33 33 40 24 43 C15 40 8 33 8 24 V11 Z" fill="${COL.papel}" ${_s}/><path d="M24 15 V26 M24 31 V32" fill="none" ${_s}/>`, 'ic'),
  diag: _svg('0 0 48 48', `<rect x="10" y="8" width="28" height="34" rx="4" fill="${COL.papel}" ${_s}/><rect x="17" y="5" width="14" height="7" rx="2" fill="${COL.pino}" ${_s}/><path d="M16 22 l3 3 l5 -6 M16 32 l3 3 l5 -6 M28 23 h5 M28 33 h5" fill="none" ${_s}/>`, 'ic'),
  efirmas: _svg('0 0 48 48', `<circle cx="17" cy="20" r="9" fill="${COL.ambar}" ${_s}/><path d="M23 26 l15 14 m-5 -5 l-3 3 m-2 -6 l-3 3" fill="none" ${_s}/><circle cx="17" cy="20" r="3" fill="${COL.papel}"/>`, 'ic'),
  ti: _svg('0 0 48 48', `<rect x="9" y="11" width="30" height="20" rx="3" fill="${COL.menta}" ${_s}/><path d="M5 37 h38 l-4 -6 h-30z" fill="${COL.papel}" ${_s}/><path d="M20 21 l3 3 l6 -7" fill="none" stroke="${COL.pino}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, 'ic'),
  calc: _svg('0 0 48 48', `<rect x="12" y="6" width="24" height="36" rx="4" fill="${COL.pino}" ${_s}/><rect x="16" y="10" width="16" height="8" rx="1.5" fill="${COL.menta}"/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${17 + c * 8}" y="${22 + r * 6}" width="5" height="4" rx="1" fill="${COL.papel}"/>`).join('')).join('')}`, 'ic'),
  reporte: _svg('0 0 48 48', `<rect x="9" y="6" width="30" height="36" rx="3" fill="${COL.papel}" ${_s}/><path d="M16 34 v-6 M22 34 v-12 M28 34 v-9 M34 34 v-15" stroke="${COL.pino}" stroke-width="3.2" stroke-linecap="round"/><path d="M15 14 h18" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/>`, 'ic'),
  encuesta: _svg('0 0 48 48', `<path d="M8 10 h32 a3 3 0 0 1 3 3 v18 a3 3 0 0 1 -3 3 h-18 l-8 7 v-7 h-6 a3 3 0 0 1 -3 -3 v-18 a3 3 0 0 1 3 -3z" fill="${COL.lila}" ${_s}/><path d="M16 22 l1.6 3.2 3.4.5 -2.5 2.4.6 3.4 -3.1 -1.6 -3.1 1.6.6 -3.4 -2.5 -2.4 3.4 -.5z M32 22 l1.6 3.2 3.4.5 -2.5 2.4.6 3.4 -3.1 -1.6 -3.1 1.6.6 -3.4 -2.5 -2.4 3.4 -.5z" fill="${COL.ambar}" stroke="${COL.tinta}" stroke-width="1.2" stroke-linejoin="round"/>`, 'ic')
};

/* ---- Sellos (insignias): sello de goma con tinta violeta ---- */
const GLIFOS = {
  folio: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
  ojo: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
  reloj: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2',
  tachon: 'M4 8h16v6H4z M4 18h10',
  chat: 'M4 5h16v11H9l-5 4z M8 10l2.5 2.5L16 8',
  sello: 'M9 3h6v6l3 3v3H6v-3l3-3z M5 18h14 M5 21h14',
  bandera: 'M5 21V4 M5 4h11l-2 4 2 4H5',
  sube: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  brujula: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M15.5 8.5l-2 5-5 2 2-5z',
  calendario: 'M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2 2 4-4',
  libro: 'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14'
};
let _selloN = 0;
function selloSVG(s, ok, giro) {
  if (TEMA === 'l') return selloTinta(s, ok, giro);
  const id = 'ins' + (++_selloN), c = ok ? COL.pino : '#aab2c5', c2 = ok ? COL.violeta : '#aab2c5';
  const hex = (r) => [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 3 * i - Math.PI / 2; return (60 + r * Math.cos(a)).toFixed(1) + ' ' + (60 + r * Math.sin(a)).toFixed(1); }).join(' L');
  return `<svg class="sello-svg ins ${ok ? 'ok' : 'no'}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    ${ok ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${COL.pino}"/><stop offset="1" stop-color="${COL.violeta}"/></linearGradient></defs>` : ''}
    <path d="M${hex(54)}Z" fill="${ok ? `url(#${id})` : '#ffffff'}" stroke="${ok ? 'none' : c}" stroke-width="2"${ok ? '' : ' stroke-dasharray="5 4"'}/>
    <path d="M${hex(45)}Z" fill="none" stroke="${ok ? 'rgba(255,255,255,.55)' : c}" stroke-width="1.4"/>
    <g transform="translate(39 39) scale(1.75)" fill="none" stroke="${ok ? '#ffffff' : c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${GLIFOS[s.g]}"/></g>
  </svg>`;
}
function selloTinta(s, ok, giro) {
  const id = 'arc' + (++_selloN), c = ok ? COL.violeta : '#b9c0bc';
  return `<svg class="sello-svg ${ok ? 'ok' : 'no'}" viewBox="0 0 120 120" aria-hidden="true" focusable="false"${ok && giro ? ` style="transform:rotate(${giro}deg)"` : ''}>
    <defs><path id="${id}" d="M60 60 m-41 0 a41 41 0 1 1 82 0"/></defs>
    <g${ok ? ' filter="url(#tinta)"' : ''} fill="none" stroke="${c}">
      <circle cx="60" cy="60" r="54" stroke-width="${ok ? 4.5 : 2}"${ok ? '' : ' stroke-dasharray="5 5"'}/><circle cx="60" cy="60" r="47" stroke-width="1.6"/>
      <text font-family="system-ui,sans-serif" font-size="10.5" font-weight="800" letter-spacing="1.4" fill="${c}" stroke="none"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(s.t.toUpperCase())}</textPath></text>
      <g transform="translate(42 44) scale(1.5)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${GLIFOS[s.g]}"/></g>
      <path d="M44 92 h32" stroke-width="2"/>
    </g></svg>`;
}
const DEFS_TINTA = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="tinta" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="ruido"/><feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.2" result="borde"/><feColorMatrix in="ruido" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="huecos"/><feComposite in="borde" in2="huecos" operator="in"/></filter></defs></svg>`;

/* Portada tecnológica: panel de monitoreo con escudo y red de equipos */
if (TEMA !== 'l') ILUS.hero = _svg('0 0 260 190', `
  <rect x="10" y="12" width="240" height="166" rx="18" fill="${COL.fondo}"/>
  <path d="M10 54 H250 M10 96 H250 M10 138 H250 M58 12 V178 M106 12 V178 M154 12 V178 M202 12 V178" stroke="#ffffff" stroke-width="1.3" opacity=".8"/>
  <g fill="none" stroke="${COL.pino}" stroke-width="2" stroke-dasharray="3 5" opacity=".7"><path d="M52 150 L96 118"/><path d="M208 150 L164 118"/><path d="M130 40 V58"/></g>
  <rect x="58" y="44" width="144" height="98" rx="10" fill="${COL.papel}" ${_s}/>
  <path d="M58 60 H202" ${_s}/><circle cx="69" cy="52" r="2.6" fill="${COL.rojo}"/><circle cx="78" cy="52" r="2.6" fill="${COL.ambar}"/><circle cx="87" cy="52" r="2.6" fill="${COL.violeta}"/>
  <path d="M74 126 V108 M86 126 V98 M98 126 V112 M110 126 V90" stroke="${COL.renglon}" stroke-width="6" stroke-linecap="round"/>
  <path d="M72 84 l12 -8 l12 5 l14 -12" fill="none" stroke="${COL.violeta}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M158 70 l22 9 v17 c0 14 -10 24 -22 29 c-12 -5 -22 -15 -22 -29 v-17z" fill="${COL.pino}" ${_s}/>
  <path d="M148 97 l7 7 l13 -14" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="30" y="146" width="44" height="28" rx="6" fill="${COL.papel}" ${_s}/><path d="M38 156 h20 M38 164 h12" stroke="${COL.renglon}" stroke-width="3" stroke-linecap="round"/>
  <rect x="186" y="146" width="44" height="28" rx="6" fill="${COL.papel}" ${_s}/><rect x="198" y="153" width="20" height="14" rx="3" fill="${COL.lila}" ${_s}/>
  <rect x="116" y="18" width="28" height="22" rx="5" fill="${COL.ambar}" ${_s}/><path d="M124 18 v-4 a6 6 0 0 1 12 0 v4" fill="none" ${_s}/><circle cx="130" cy="29" r="2.6" fill="${COL.tinta}"/>
  <circle cx="52" cy="150" r="4" fill="${COL.violeta}"/><circle cx="208" cy="150" r="4" fill="${COL.violeta}"/>`);

/* Iconos de encabezado por sección (48 × 48) */
Object.assign(ILUS, {
  cap: _svg('0 0 48 48', `<path d="M6 18 l18 -9 l18 9 l-18 9z" fill="${COL.pino}" ${_s}/><path d="M13 22 v9 c0 4 22 4 22 0 v-9" fill="${COL.menta}" ${_s}/><path d="M42 18 v12" ${_s}/><circle cx="42" cy="32" r="2.5" fill="${COL.ambar}" ${_s}/>`, 'ic'),
  libro: _svg('0 0 48 48', `<path d="M6 11 c6 -2 12 -2 18 2 c6 -4 12 -4 18 -2 v26 c-6 -2 -12 -2 -18 2 c-6 -4 -12 -4 -18 -2z" fill="${COL.papel}" ${_s}/><path d="M24 13 v26" ${_s}/><path d="M11 18 c3 -1 6 -1 9 1 M11 24 c3 -1 6 -1 9 1 M28 19 c3 -2 6 -2 9 -1" stroke="${COL.renglon}" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="36" cy="30" r="5" fill="none" stroke="${COL.violeta}" stroke-width="2.2"/>`, 'ic'),
  edificio: _svg('0 0 48 48', `<rect x="10" y="10" width="20" height="30" rx="2" fill="${COL.papel}" ${_s}/><rect x="30" y="20" width="10" height="20" rx="2" fill="${COL.menta}" ${_s}/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${14 + c * 7}" y="${15 + r * 7}" width="4" height="4" rx="1" fill="${COL.pino}"/>`).join('')).join('')}<path d="M6 40 h36" ${_s}/>`, 'ic'),
  grafica: _svg('0 0 48 48', `<rect x="7" y="7" width="34" height="34" rx="5" fill="${COL.papel}" ${_s}/><path d="M14 33 v-6 M21 33 v-12 M28 33 v-8 M35 33 v-16" stroke="${COL.pino}" stroke-width="3.4" stroke-linecap="round"/><path d="M13 20 l8 -5 l7 4 l8 -6" fill="none" stroke="${COL.ambar}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`, 'ic'),
  flujo: _svg('0 0 48 48', `<rect x="5" y="8" width="14" height="10" rx="3" fill="${COL.menta}" ${_s}/><rect x="29" y="19" width="14" height="10" rx="3" fill="${COL.crema}" ${_s}/><rect x="5" y="30" width="14" height="10" rx="3" fill="${COL.lila}" ${_s}/><path d="M19 13 h5 v11 h5 M29 24 h-5 v11 h-5" fill="none" ${_s}/>`, 'ic'),
  monedas: _svg('0 0 48 48', `<path d="M8 26 v8 a10 3.5 0 0 0 20 0 v-8" fill="${COL.ambar}" ${_s}/><ellipse cx="18" cy="26" rx="10" ry="3.5" fill="#f2c14e" ${_s}/><path d="M22 14 v8 a10 3.5 0 0 0 20 0 v-8" fill="${COL.ambar}" ${_s}/><ellipse cx="32" cy="14" rx="10" ry="3.5" fill="#f2c14e" ${_s}/><path d="M34 34 l4 -4 l4 4" fill="none" stroke="${COL.pino}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, 'ic'),
  propuesta: _svg('0 0 48 48', `<rect x="9" y="6" width="28" height="36" rx="3" fill="${COL.papel}" ${_s}/><path d="M15 14 h16 M15 20 h16 M15 26 h10" stroke="${COL.renglon}" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(-12 33 34)"><circle cx="33" cy="34" r="8" fill="${COL.papel}" stroke="${COL.violeta}" stroke-width="2.4"/><path d="M29.5 34 l2.5 2.5 l4.5 -5" fill="none" stroke="${COL.violeta}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`, 'ic'),
  tablero: _svg('0 0 48 48', `<path d="M6 32 a18 18 0 0 1 36 0" fill="${COL.papel}" ${_s}/><path d="M9 32 a15 15 0 0 1 8 -13" fill="none" stroke="${COL.rojo}" stroke-width="3.4"/><path d="M19 17.5 a15 15 0 0 1 10 0" fill="none" stroke="${COL.ambar}" stroke-width="3.4"/><path d="M31 19 a15 15 0 0 1 8 13" fill="none" stroke="#2e7d4f" stroke-width="3.4"/><path d="M24 32 l8 -9" ${_s}/><circle cx="24" cy="32" r="3" fill="${COL.tinta}"/><path d="M6 38 h36" ${_s}/>`, 'ic'),
  datos: _svg('0 0 48 48', `<ellipse cx="24" cy="11" rx="14" ry="5" fill="${COL.menta}" ${_s}/><path d="M10 11 v26 a14 5 0 0 0 28 0 v-26" fill="${COL.papel}" ${_s}/><path d="M10 20 a14 5 0 0 0 28 0 M10 29 a14 5 0 0 0 28 0" fill="none" ${_s}/><ellipse cx="24" cy="11" rx="14" ry="5" fill="${COL.menta}" ${_s}/>`, 'ic'),
  sello_doc: _svg('0 0 120 120', `<g transform="rotate(-10 60 60)" fill="none" stroke="${COL.violeta}"><circle cx="60" cy="60" r="52" stroke-width="4"/><circle cx="60" cy="60" r="44" stroke-width="1.6"/><path d="M42 60 l12 12 l24 -26" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="30" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="1.5" fill="${COL.violeta}" stroke="none" font-family="system-ui,sans-serif">EQUIPO DELTA</text><text x="60" y="98" text-anchor="middle" font-size="9" font-weight="800" letter-spacing="1.2" fill="${COL.violeta}" stroke="none" font-family="system-ui,sans-serif">PARTICIPACIÓN</text></g>`, 'sello-doc')
});
const ICONO_RUTA = { capacitacion: 'cap', aprender: 'libro', diagnostico: 'diag', reporte: 'reporte', encuesta: 'encuesta', despachos: 'edificio', resultados: 'grafica', proceso: 'flujo', inventario: 'ti', oportunidades: 'monedas', propuesta: 'propuesta', tablero: 'tablero', datos: 'datos' };
function decorarTitulo(r) {
  try {
    const ic = ICONO_RUTA[r], main = document.querySelector('main.wrap'); if (!ic || !main) return;
    const h1 = main.querySelector(':scope > h1, :scope > .row.between > h1, :scope > .mod-head h1'); if (!h1 || h1.querySelector('.h1-ic') || main.querySelector('.portada')) return;
    if (h1.closest('.mod-head')) return;
    const s = document.createElement('span'); s.className = 'h1-ic'; s.innerHTML = ILUS[ic]; h1.prepend(s); h1.classList.add('con-ic');
  } catch (e) {}
}
