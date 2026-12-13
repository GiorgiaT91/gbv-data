// Elenchi di domande e fonti, letti da contenuti/domande.yaml e contenuti/fonti.yaml.
import { contenuto, scheda } from './dati.js';

export function domande() {
  return contenuto('domande.yaml');
}

export function domanda(id) {
  return domande().find((d) => d.id === Number(id));
}

// Date delle uscite di ogni fonte, da contenuti/calendario.yaml.
export function calendario() {
  return contenuto('calendario.yaml');
}

// Tutte le fonti; per quelle pronte nome, ente e il resto vengono dalla scheda,
// cadenza e date delle uscite dal calendario.
export function fonti() {
  const voci = new Map(calendario().map((c) => [c.id, c]));
  return contenuto('fonti.yaml').map((f) => {
    const base = f.pronta ? { ...f, ...scheda(f.id) } : f;
    const c = voci.get(f.id);
    if (!c) return base;
    const unita = { ...base, ...c, prossimo_aggiornamento: prossimaUscita(c) };
    return { ...unita, dati_nuovi: datiNuovi(unita) };
  });
}

// Per le fonti con un giorno fisso (ogni_mese_il) la prossima uscita si calcola dal giorno di costruzione del sito.
export function prossimaUscita(c, oggi = new Date()) {
  if (!c.ogni_mese_il) return c.prossimo_aggiornamento;
  const g = Number(c.ogni_mese_il);
  let a = oggi.getFullYear();
  let m = oggi.getMonth();
  if (oggi.getDate() >= g) m += 1;
  if (m > 11) { m = 0; a += 1; }
  return `${a}-${String(m + 1).padStart(2, '0')}-${String(g).padStart(2, '0')}`;
}

// true se la fonte ha pubblicato dopo la data dei dati presenti nel sito.
function datiNuovi(f) {
  const uscita = dataIso(f.ultima_uscita);
  if (!uscita || !f.pronta) return false;
  const nelSito = dataIso(f.ultimo_aggiornamento);
  return !nelSito || uscita > nelSito;
}

export function fontiPronte() {
  return fonti().filter((f) => f.pronta);
}

export function fonte(id) {
  return fonti().find((f) => f.id === id);
}

// Date nei file .yaml: AAAA-MM-GG (anche come oggetto Date) → "25 novembre 2025".
export function dataIso(d) {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(String(d)) ? String(d) : null;
}

export function dataEstesa(d) {
  const iso = dataIso(d);
  // Una data non ancora nota (DA VERIFICARE nelle schede) non si mostra come lavoro in corso.
  if (!iso) return d === 'DA VERIFICARE' ? 'non indicato' : d;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
}

// Mesi interi trascorsi fra una data e il giorno in cui il sito viene costruito.
export function mesiFa(d, oggi = new Date()) {
  const iso = dataIso(d);
  if (!iso) return null;
  const [a, m, g] = iso.split('-').map(Number);
  let mesi = (oggi.getFullYear() - a) * 12 + (oggi.getMonth() + 1 - m);
  if (oggi.getDate() < g) mesi -= 1;
  return Math.max(0, mesi);
}
