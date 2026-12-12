// Oyun durumu tarayıcıda (localStorage) tutulur.
export type State = { answers: Record<string, { c: number; ok: boolean }>; points: number };
const KEY = 'orbenio-oyun-v1';

export function loadState(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.answers) return { answers: s.answers, points: s.points || 0 }; }
  } catch {}
  return { answers: {}, points: 0 };
}
export function saveState(s: State) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }

export function todayKey(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
const toUTC = (k: string) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const fromUTC = (t: number) => new Date(t).toISOString().slice(0, 10);
const DAY = 86400000;
export const dayIndex = (start: string, today: string) => Math.round((toUTC(today) - toUTC(start)) / DAY);
const mondayOf = (k: string) => { const t = toUTC(k); const wd = (new Date(t).getUTCDay() + 6) % 7; return t - wd * DAY; };
export const weekDays = (k: string) => Array.from({ length: 7 }, (_, i) => fromUTC(mondayOf(k) + i * DAY));

export function stats(s: State, today: string) {
  const days = new Set(Object.keys(s.answers));
  // Günlük seri: bugünden (bugün cevaplanmadıysa dünden) geriye kesintisiz günler
  let d = toUTC(today); if (!days.has(today)) d -= DAY;
  let dayStreak = 0; while (days.has(fromUTC(d))) { dayStreak++; d -= DAY; }
  // Haftalık seri: bu haftadan (bu hafta cevap yoksa geçen haftadan) geriye kesintisiz haftalar
  const weeks = new Set([...days].map((k) => mondayOf(k)));
  let w = mondayOf(today); if (!weeks.has(w)) w -= 7 * DAY;
  let weekStreak = 0; while (weeks.has(w)) { weekStreak++; w -= 7 * DAY; }
  return { days: dayStreak, weeks: weekStreak };
}
