// Oyun durumu tarayıcıda (localStorage) tutulur.
// Her soru bir kez cevaplanır. Doğru: 10 puan, yanlış: 3 puan (katıldığın için).
export type Answer = { c: number; ok: boolean; d: string };
export type State = { answers: Record<string, Answer> };
const KEY = 'orbenio-oyun-v2';

export function loadState(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.answers) return { answers: s.answers }; }
  } catch {}
  return { answers: {} };
}
export function saveState(s: State) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }

export function todayKey(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
const toUTC = (k: string) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const DAY = 86400000;
const mondayOf = (k: string) => { const t = toUTC(k); const wd = (new Date(t).getUTCDay() + 6) % 7; return t - wd * DAY; };

export function stats(s: State, today = todayKey()) {
  const list = Object.values(s.answers);
  const points = list.reduce((n, a) => n + (a.ok ? 10 : 3), 0);
  const correct = list.filter((a) => a.ok).length;
  // Haftalık seri: bu haftadan (bu hafta cevap yoksa geçen haftadan) geriye, en az bir soru cevaplanan kesintisiz haftalar
  const weeks = new Set(list.map((a) => mondayOf(a.d)));
  let w = mondayOf(today); if (!weeks.has(w)) w -= 7 * DAY;
  let weekStreak = 0; while (weeks.has(w)) { weekStreak++; w -= 7 * DAY; }
  return { points, answered: list.length, correct, weeks: weekStreak };
}
