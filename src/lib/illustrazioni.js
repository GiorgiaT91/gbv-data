// Illustrazioni del sito (scelte da Giorgia il 3/12/2026): la home ("insieme") e una per ogni domanda.
// Disegni piatti, visi senza tratti, carnagioni e capelli diversi. Nessuna scena di violenza.
// Il disegno è costruito qui come testo SVG, durante la costruzione del sito: nessun JavaScript nel browser.
// Colori: ILL in src/lib/colori.js. Uso: <Illustrazione nome="sommerso" /> (src/componenti/Illustrazione.astro).
import { ILL as P } from './colori.js';

// ---------- Un piccolo costruttore di SVG ----------
function el(tag, attr = {}, parent) {
  const n = { tag, attr, figli: [], testo: null };
  if (parent) parent.figli.push(n);
  return n;
}
const g = (parent, attr = {}) => el('g', attr, parent);
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function testo(n) {
  const a = Object.entries(n.attr).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
  const dentro = n.testo != null ? esc(n.testo) : n.figli.map(testo).join('');
  return `<${n.tag}${a}>${dentro}</${n.tag}>`;
}

let prefisso = 'ill';
let contatore = 0;
const nuovoId = (base) => `${prefisso}-${base}-${contatore++}`;

// Sfondo con angoli arrotondati; tutto ciò che si disegna dentro resta nei bordi.
function scena(svg, fondo = true) {
  if (!fondo) return g(svg);
  const id = nuovoId('bordo');
  el('rect', { width: 560, height: 340 }, el('clipPath', { id }, el('defs', {}, svg))).attr.rx = 18;
  el('rect', { width: 560, height: 340, rx: 18, fill: P.fondo }, svg);
  return g(svg, { 'clip-path': `url(#${id})` });
}

// ---------- Elementi ----------
// Figura a mezzo busto; base = dove finisce il busto.
function figura(parent, x, base, o) {
  const { pelle, capelli, abito, stile, scala = 1.3, specchio = false } = o;
  const f = g(parent, { transform: `translate(${x} ${base}) scale(${specchio ? -scala : scala} ${scala})` });
  const cy = -158;
  if (stile === 'lunghi') el('path', { d: `M-27 ${cy - 6}Q-30 ${cy - 34} 0 ${cy - 34}Q30 ${cy - 34} 28 ${cy - 6}L32 ${cy + 62}Q0 ${cy + 74} -32 ${cy + 62}Z`, fill: capelli }, f);
  if (stile === 'ricci') [[-22, -18], [0, -30], [22, -18], [-28, 4], [28, 4], [-22, 24], [22, 24], [-12, -28], [12, -28]].forEach(([dx, dy]) => el('circle', { cx: dx, cy: cy + dy, r: 15, fill: capelli }, f));
  if (stile === 'coda') el('ellipse', { cx: 30, cy: cy + 14, rx: 10, ry: 30, fill: capelli, transform: `rotate(-20 30 ${cy + 14})` }, f);
  if (stile === 'chignon') el('circle', { cx: 4, cy: cy - 34, r: 13, fill: capelli }, f);
  el('path', { d: 'M-52 0V-62Q-52 -112 -14 -116H14Q52 -112 52 -62V0Z', fill: abito }, f);
  el('path', { d: 'M-12 -116Q0 -104 12 -116', fill: 'none', stroke: P.scuro, 'stroke-opacity': 0.18, 'stroke-width': 2 }, f);
  el('rect', { x: -9, y: cy + 18, width: 18, height: 30, rx: 6, fill: pelle }, f);
  el('ellipse', { cx: 0, cy, rx: 22, ry: 26, fill: pelle }, f);
  el('circle', { cx: -9, cy: cy + 6, r: 4, fill: P.scuro, 'fill-opacity': 0.12 }, f);
  let frangia;
  if (stile === 'caschetto') frangia = `M-25 ${cy + 16}Q-30 ${cy - 30} 0 ${cy - 30}Q30 ${cy - 30} 25 ${cy + 16}L18 ${cy + 16}Q20 ${cy - 8} 2 ${cy - 14}Q-14 ${cy - 6} -18 ${cy + 16}Z`;
  else if (stile === 'ricci') frangia = `M-22 ${cy - 4}Q-20 ${cy - 26} 0 ${cy - 26}Q20 ${cy - 26} 22 ${cy - 4}Q4 ${cy - 16} -22 ${cy - 4}Z`;
  else if (stile === 'corti') frangia = `M-23 ${cy + 2}Q-26 ${cy - 30} 0 ${cy - 30}Q26 ${cy - 30} 23 ${cy + 2}Q20 ${cy - 14} 6 ${cy - 18}Q-12 ${cy - 16} -23 ${cy + 2}Z`;
  else frangia = `M-23 ${cy - 2}Q-24 ${cy - 29} 0 ${cy - 29}Q24 ${cy - 29} 23 ${cy - 2}Q12 ${cy - 18} -6 ${cy - 16}Q-16 ${cy - 14} -23 ${cy - 2}Z`;
  el('path', { d: frangia, fill: capelli }, f);
  if (o.cuffia) {
    el('path', { d: `M-24 ${cy}Q-26 ${cy - 36} 0 ${cy - 36}Q26 ${cy - 36} 24 ${cy}`, fill: 'none', stroke: P.scuro, 'stroke-width': 4 }, f);
    el('rect', { x: -30, y: cy - 8, width: 10, height: 18, rx: 4, fill: P.scuro }, f);
    el('path', { d: `M-25 ${cy + 8}Q-22 ${cy + 26} -6 ${cy + 24}`, fill: 'none', stroke: P.scuro, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, f);
  }
  if (o.telefono) {
    const m = g(f, { transform: `translate(30 ${cy + 8}) rotate(-12)` });
    el('rect', { x: -15, y: 22, width: 30, height: 120, rx: 8, fill: abito }, m);
    el('rect', { x: -12, y: -2, width: 24, height: 34, rx: 10, fill: pelle }, m);
    el('rect', { x: -9, y: -26, width: 15, height: 30, rx: 3, fill: P.scuro }, m);
  }
  return f;
}

// Figura intera, piccola, che cammina. base = piedi.
function intera(parent, x, base, o) {
  const s = o.scala ?? 0.62;
  const f = g(parent, { transform: `translate(${x} ${base})` });
  const passo = o.passo ?? 0;
  el('rect', { x: -15 * s * 1.3, y: -95 * s * 1.3, width: 13 * s * 1.3, height: 95 * s * 1.3, rx: 5, fill: o.gambe, transform: `rotate(${passo} ${-8 * s} ${-95 * s * 1.3})` }, f);
  el('rect', { x: 2 * s * 1.3, y: -95 * s * 1.3, width: 13 * s * 1.3, height: 95 * s * 1.3, rx: 5, fill: o.gambe, transform: `rotate(${-passo} ${8 * s} ${-95 * s * 1.3})` }, f);
  figura(f, 0, -88 * s * 1.3, { ...o, scala: s * 1.3 * 0.75 });
  return f;
}

function fumetto(parent, x, y, w, h, { coda = 'sx', scritta }) {
  const b = g(parent, { transform: `translate(${x} ${y})` });
  el('rect', { x: 0, y: 0, width: w, height: h, rx: 12, fill: P.bianco }, b);
  const cx = coda === 'sx' ? 18 : w - 18;
  el('path', { d: `M${cx - 8} ${h - 1}L${cx + (coda === 'sx' ? -10 : 10)} ${h + 14}L${cx + 8} ${h - 1}Z`, fill: P.bianco }, b);
  el('text', { x: w / 2, y: h / 2 + 7, 'text-anchor': 'middle', 'font-family': 'Space Grotesk, system-ui, sans-serif', 'font-weight': 600, 'font-size': 20, fill: P.viola }, b).testo = scritta;
  return b;
}

// Brusio di fumetti sovrapposti, con righe, puntini o segni, a opacità diverse.
const BRUSIO = [
  [18, 22, 120, 44, 0.55, 'righe', 'dx'], [150, 10, 74, 34, 0.45, 'puntini', 'dx'], [238, 30, 96, 40, 0.5, 'righe', 'sx'],
  [350, 12, 82, 34, 0.45, 'segni', 'sx'], [436, 26, 108, 44, 0.55, 'righe', 'sx'], [30, 92, 70, 32, 0.4, 'segni', 'dx'],
  [92, 72, 110, 42, 0.75, 'righe', 'dx'], [362, 70, 118, 42, 0.75, 'righe', 'sx'], [474, 100, 70, 32, 0.4, 'puntini', 'sx'],
  [8, 150, 96, 40, 0.6, 'righe', 'dx'], [458, 150, 94, 40, 0.6, 'righe', 'sx'], [210, 84, 60, 30, 0.35, 'puntini', 'sx'],
];
function brusio(parent, fattore = 1) {
  BRUSIO.forEach(([x, y, w, h, op, tipo, coda], i) => {
    const b = g(parent, { transform: `translate(${x} ${y})`, opacity: +(op * fattore).toFixed(3) });
    el('rect', { x: 0, y: 0, width: w, height: h, rx: +(h / 2.4).toFixed(2), fill: P.bianco }, b);
    const cx = coda === 'dx' ? w - h * 0.6 : h * 0.6;
    el('path', { d: `M${cx - 6} ${h - 2}L${cx + (coda === 'dx' ? 9 : -9)} ${h + 11}L${cx + 7} ${h - 2}Z`, fill: P.bianco }, b);
    if (tipo === 'puntini') [0, 1, 2].forEach((k) => el('circle', { cx: w / 2 + (k - 1) * 11, cy: h / 2, r: 3.4, fill: P.lilla }, b));
    else if (tipo === 'segni') el('text', { x: w / 2, y: h / 2 + 6, 'text-anchor': 'middle', 'font-family': 'Space Grotesk, system-ui, sans-serif', 'font-weight': 600, 'font-size': 17, fill: P.medio }, b).testo = ['!', '?', '…', '!?'][i % 4];
    else {
      const n = h > 40 ? 2 : 1;
      for (let k = 0; k < n; k++) el('rect', { x: h * 0.4, y: h / 2 - (n * 12) / 2 + k * 12 + 1, width: +((w - h * 0.8) * (k === n - 1 ? 0.62 : 1)).toFixed(1), height: 6, rx: 3, fill: P.lillaChiaro }, b);
    }
  });
}

// ---------- Busto morbido (home, scelto il 3/12/2026) ----------
// Di fronte, senza mani: le braccia sono solo una piega più scura dell'abito lungo i fianchi.
const OMBRA = { fill: P.scuro, 'fill-opacity': 0.13 };
const CAPELLI_DIETRO = {
  onde: (f, c) => el('path', { d: 'M-24 -158C-30 -190 30 -194 26 -156C34 -124 20 -112 34 -84C12 -92 -10 -94 -32 -84C-20 -110 -34 -124 -24 -158Z', fill: c }, f),
  vento: (f, c) => el('path', { d: 'M-22 -162C-10 -190 32 -184 26 -152C42 -132 74 -122 96 -116C66 -112 34 -116 16 -124Z', fill: c }, f),
  nuvola: (f, c) => [[-20, -168], [0, -178], [20, -168], [-27, -148], [27, -148], [-24, -128], [24, -128], [-12, -180], [12, -180]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 15, fill: c }, f)),
  chignon: (f, c) => el('circle', { cx: 6, cy: -182, r: 13, fill: c }, f),
};
const ONDA = 'M-24 -134C-30 -194 30 -194 24 -134C20 -150 8 -158 -2 -154C-12 -158 -20 -150 -24 -134Z';
const CAPELLI_DAVANTI = {
  onde: ONDA,
  chignon: ONDA,
  vento: 'M-24 -134C-30 -194 30 -194 24 -138C16 -154 2 -160 -10 -152C-16 -150 -22 -144 -24 -134Z',
  nuvola: 'M-22 -140C-20 -190 20 -190 22 -140C10 -156 -10 -156 -22 -140Z',
  caschetto: 'M-26 -126C-32 -196 32 -196 26 -126C20 -134 22 -158 2 -162C-18 -158 -20 -134 -26 -126Z',
};
function busto(parent, x, base, { pelle, capelli, abito, stile, inclina = 0, scala = 1.15 }) {
  const f = g(parent, { transform: `translate(${x} ${base}) scale(${scala})` });
  el('path', { d: 'M-60 0C-62 -50 -54 -88 -24 -100Q0 -106 24 -100C54 -88 62 -50 60 0Z', fill: abito }, f);
  el('path', { d: 'M-40 -95C-56 -82 -62 -44 -60 0H-44C-46 -34 -44 -66 -34 -88Z', ...OMBRA }, f);
  el('path', { d: 'M40 -95C56 -82 62 -44 60 0H44C46 -34 44 -66 34 -88Z', ...OMBRA }, f);
  el('path', { d: 'M-10 -96C-10 -106 -9 -114 -8 -122H8C9 -114 10 -106 10 -96Q0 -91 -10 -96Z', fill: pelle }, f);
  el('path', { d: 'M-10 -100Q0 -94 10 -100L10 -104Q0 -99 -10 -104Z', ...OMBRA }, f);
  const testa = g(f, { transform: `rotate(${inclina} 0 -112)` });
  CAPELLI_DIETRO[stile]?.(testa, capelli);
  el('ellipse', { cx: 0, cy: -146, rx: 22, ry: 26, fill: pelle }, testa);
  el('path', { d: CAPELLI_DAVANTI[stile], fill: capelli }, testa);
  return f;
}

const T = [P.crema, P.lilla, P.viola, P.lillaChiaro, P.medio];
const S = ['chignon', 'lunghi', 'caschetto', 'ricci', 'coda', 'corti'];

// ---------- I disegni ----------
const DISEGNI = {
  // Home: cinque donne diverse, spalla a spalla su due file; una ha i capelli grigi
  insieme(c) {
    busto(c, 145, 332, { pelle: P.pelle[1], capelli: P.bianchi, abito: P.lilla, stile: 'caschetto', inclina: 4, scala: 1.12 });
    busto(c, 360, 328, { pelle: P.pelle[4], capelli: P.capelli[2], abito: P.lillaChiaro, stile: 'nuvola', inclina: -3, scala: 1.12 });
    busto(c, 45, 352, { pelle: P.pelle[3], capelli: P.capelli[0], abito: P.crema, stile: 'chignon', inclina: -5, scala: 1.2 });
    busto(c, 252, 350, { pelle: P.pelle[0], capelli: P.capelli[3], abito: P.viola, stile: 'caschetto', inclina: 3, scala: 1.2 });
    busto(c, 468, 354, { pelle: P.pelle[2], capelli: P.capelli[4], abito: P.crema, stile: 'vento', inclina: -4, scala: 1.2 });
  },
  // Domanda 1: cinque donne sopra la linea dell'acqua, sotto altre donne, di più e sfumate
  sommerso(c) {
    const pelo = 190;
    [[80, 1, 0, 0], [180, 3, 1, 1], [280, 0, 3, 2], [380, 4, 2, 3], [480, 2, 4, 4]].forEach(([x, p, h, s], i) =>
      figura(c, x, pelo, { pelle: P.pelle[p], capelli: P.capelli[h], abito: T[i], stile: S[s], scala: 0.85 }));
    el('rect', { x: 0, y: pelo, width: 560, height: 150, fill: P.lillaChiaro, opacity: 0.55 }, c);
    const sotto = g(c, { transform: `translate(0 ${2 * pelo}) scale(1 -1)`, opacity: 0.3 });
    [[40, 2, 1, 'ricci', P.viola], [120, 4, 3, 'corti', P.crema], [200, 1, 4, 'chignon', P.medio], [280, 3, 0, 'coda', P.lilla],
     [360, 0, 2, 'caschetto', P.viola], [440, 4, 1, 'lunghi', P.crema], [520, 2, 3, 'corti', P.medio]].forEach(([x, p, h, s, a]) =>
      figura(sotto, x, pelo, { pelle: P.pelle[p], capelli: P.capelli[h], abito: a, stile: s, scala: 0.72 }));
    el('line', { x1: 0, x2: 560, y1: pelo, y2: pelo, stroke: P.medio, 'stroke-width': 2 }, c);
  },
  // Domanda 6: tre generazioni con un brusio di fumetti alle spalle
  generazioni(c) {
    brusio(c, 0.85);
    figura(c, 130, 360, { pelle: P.pelle[3], capelli: P.capelli[0], abito: P.lilla, stile: 'coda', scala: 0.95 });
    figura(c, 285, 352, { pelle: P.pelle[1], capelli: P.capelli[3], abito: P.viola, stile: 'lunghi' });
    figura(c, 440, 356, { pelle: P.pelle[0], capelli: P.bianchi, abito: P.crema, stile: 'chignon', scala: 1.2, specchio: true });
  },
  // Domanda 2: una donna al telefono e un'operatrice del 1522 con la cuffia
  chiamata(c) {
    figura(c, 150, 356, { pelle: P.pelle[2], capelli: P.capelli[1], abito: P.viola, stile: 'lunghi', telefono: true });
    figura(c, 420, 360, { pelle: P.pelle[0], capelli: P.capelli[3], abito: P.lilla, stile: 'caschetto', cuffia: true, specchio: true });
    fumetto(c, 225, 40, 110, 50, { scritta: '1522', coda: 'sx' });
    [0, 1, 2].forEach((i) => el('path', { d: `M${262 + i * 14} 140q6 10 0 20`, fill: 'none', stroke: P.medio, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.4 + i * 0.25 }, c));
  },
  // Domanda 3: un sentiero a tappe che porta alla bilancia della giustizia
  percorso(c) {
    el('path', { d: 'M20 320C140 320 160 250 280 250S400 196 440 196', fill: 'none', stroke: P.lillaChiaro, 'stroke-width': 26, 'stroke-linecap': 'round' }, c);
    [[110, 306], [215, 262], [330, 238], [410, 202]].forEach(([x, y]) => el('circle', { cx: x, cy: y, r: 6, fill: P.medio }, c));
    const b = g(c, { transform: 'translate(478 66)' });
    el('path', { d: 'M0 4V126M-30 126H30', stroke: P.viola, 'stroke-width': 6, 'stroke-linecap': 'round' }, b);
    el('path', { d: 'M-52 14H52', stroke: P.viola, 'stroke-width': 6, 'stroke-linecap': 'round' }, b);
    [-52, 52].forEach((x) => {
      el('path', { d: `M${x} 14L${x - 18} 58M${x} 14L${x + 18} 58`, stroke: P.medio, 'stroke-width': 2 }, b);
      el('path', { d: `M${x - 24} 58H${x + 24}A24 16 0 0 1 ${x - 24} 58Z`, fill: P.medio }, b);
    });
    el('circle', { cx: 0, cy: 2, r: 7, fill: P.viola }, b);
    intera(c, 112, 314, { pelle: P.pelle[2], capelli: P.capelli[0], abito: P.lilla, stile: 'coda', gambe: P.scuro, passo: 10, scala: 0.55 });
  },
  // Domanda 4: una panchina vuota con un fiore sulla seduta
  ricordo(c) {
    el('rect', { x: 0, y: 292, width: 560, height: 48, fill: P.lillaChiaro }, c);
    el('ellipse', { cx: 280, cy: 300, rx: 190, ry: 9, fill: P.scuro, opacity: 0.12 }, c);
    const b = g(c, { transform: 'translate(280 296)' });
    [-1, 1].forEach((l) => {
      el('path', { d: `M${l * 150} 0Q${l * 150} -40 ${l * 158} -66L${l * 170} -140`, fill: 'none', stroke: P.scuro, 'stroke-width': 10, 'stroke-linecap': 'round' }, b);
      el('path', { d: `M${l * 150} -62Q${l * 168} -96 ${l * 184} -86`, fill: 'none', stroke: P.scuro, 'stroke-width': 9, 'stroke-linecap': 'round' }, b);
      el('path', { d: `M${l * 132} 0Q${l * 138} -40 ${l * 150} -66`, fill: 'none', stroke: P.scuro, 'stroke-width': 8, 'stroke-linecap': 'round' }, b);
    });
    [[-70, 14], [-56, 12]].forEach(([y, h]) => el('rect', { x: -176, y, width: 352, height: h, rx: h / 2, fill: P.viola }, b));
    [[-144, 16], [-120, 16], [-96, 14]].forEach(([y, h]) => el('rect', { x: -182, y, width: 364, height: h, rx: h / 2, fill: P.viola }, b));
    const f = g(b, { transform: 'translate(-34 -80) rotate(-4)' });
    el('path', { d: 'M8 4C40 6 70 8 104 6', fill: 'none', stroke: P.stelo, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, f);
    el('path', { d: 'M54 6C62 -10 78 -12 86 -8C78 0 66 6 54 6Z', fill: P.stelo }, f);
    for (let a = 0; a < 6; a++) el('ellipse', { cx: 0, cy: -11, rx: 7, ry: 12, fill: P.bianco, transform: `rotate(${a * 60 + 15})` }, f);
    el('circle', { cx: 0, cy: 0, r: 6.5, fill: P.lilla }, f);
  },
};

// Illustrazione di ogni domanda, per id (vedi contenuti/domande.yaml).
export const PER_DOMANDA = { 1: 'sommerso', 6: 'generazioni', 2: 'chiamata', 3: 'percorso', 4: 'ricordo' };

export const NOMI = Object.keys(DISEGNI);

// Il disegno come testo SVG. Decorativo: nascosto ai lettori di schermo.
// fondo: false toglie il riquadro lilla (per i disegni posati su un fondo dello stesso colore);
// inquadratura: un viewBox diverso, per tagliare o allargare la scena.
export function illustrazione(nome, { fondo = true, inquadratura = '0 0 560 340' } = {}) {
  const disegna = DISEGNI[nome];
  if (!disegna) return '';
  prefisso = nome;
  contatore = 0;
  const svg = el('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: inquadratura, 'aria-hidden': 'true', focusable: 'false' });
  disegna(scena(svg, fondo));
  return testo(svg);
}
