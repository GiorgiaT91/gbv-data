// Colori dei grafici. Stessi valori del foglio di stile (src/stili/globale.css),
// scritti qui perché gli attributi dei disegni SVG non leggono le variabili CSS
// in modo affidabile. Se cambi un colore qui, aggiornalo anche nel foglio di stile.
export const C = {
  accento: '#5A2D82',      // partner o ex; dato principale
  familiare: '#8E6BB3',    // altro familiare; seconda voce
  lilla: '#C4B2D9',        // terza voce chiara
  grigio: '#B5B5AF',       // conoscente; reato estinto
  grigioChiaro: '#DCDCD6', // altre persone; sconosciuto
  grigioBordo: '#D9D9D4',  // altre persone (omicidi); = --bordo
  lillaMedio: '#B9A6CC',   // anno precedente; = --lilla-medio
  uomini: '#8A8A84',
  bianco: '#FFFFFF',
  bordo: '#8A8A84',
  griglia: '#E6E6E1',
  testo: '#16181D',
  testo3: '#55585F',
};

// Colore del testo da scrivere sopra un riempimento.
export function testoSu(colore) {
  return [C.accento, C.familiare].includes(colore) ? C.bianco : C.testo;
}

export function percentuale(n, decimali = 0) {
  return n.toLocaleString('it-IT', { minimumFractionDigits: decimali, maximumFractionDigits: decimali });
}

// Periodi di registrazione del 1522 (e, in generale, fasi di una serie con rotture).
export const PERIODI = {
  precedente: '#8A8A84',  // sistema precedente
  riferimento: '#5A2D82', // periodo di riferimento
  passaggio: '#B4651E',   // passaggio
  nuovo: '#8A4A12',       // nuovo sistema
};

// Fasce di sfondo dei periodi.
export const PERIODI_SFONDO = {
  precedente: '#F1F0EC',  // = --grigio
  riferimento: '#EFE9F5',
  passaggio: '#F6F1E8',
};

// "41,7%" a partire da una parte e un totale.
export function quota(parte, totale, decimali = 1) {
  return `${percentuale((100 * parte) / totale, decimali)}%`;
}

// Illustrazioni (src/lib/illustrazioni.js). I primi sei sono colori del sito (stessi valori di globale.css);
// crema, stelo, carnagioni e capelli esistono solo nei disegni.
export const ILL = {
  fondo: '#F1ECF6',       // = --accento-chiaro
  viola: '#5A2D82',       // = --accento
  scuro: '#2E1748',       // = --accento-scuro
  lilla: '#A993D3',       // = --scala-3
  lillaChiaro: '#D3C6EA', // = --scala-2
  medio: '#7A5DB5',       // = --scala-4
  bianco: '#FFFFFF',
  crema: '#FBF5EC',
  stelo: '#6E7F5E',       // gambo e foglia del fiore
  bianchi: '#C9C4CC',     // capelli bianchi
  pelle: ['#F1C7A1', '#D49A73', '#A86A43', '#7B4B2C', '#5B3621'],
  capelli: ['#1F1A24', '#3A2A22', '#24181F', '#5A3A28', '#141218'],
};
