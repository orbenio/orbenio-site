// Web bildirimi: o gün (İstanbul) yayına giren yazılar için, dil etiketine göre OneSignal bildirimi.
// Her sabahki zamanlanmış çalışmada çalışır; bildirim 09:00'a zamanlanır. Anahtar yoksa sessizce çıkar.
// Kullanım: node scripts/push.mjs [--dry]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from 'yaml';

const APP_ID = '57b79b31-22fd-4740-a537-d0d9186de440';
const KEY = process.env.ONESIGNAL_REST_API_KEY;
const DRY = process.argv.includes('--dry');
const SITE = 'https://orbenio.agency';
const PREFIX = { tr: '', en: '/en', es: '/es' };
const MANY = {
  tr: (n) => `Bugün Orbenio'da ${n} yeni yazı`,
  en: (n) => `${n} new articles on Orbenio today`,
  es: (n) => `${n} artículos nuevos hoy en Orbenio`,
};
const dayKey = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

function todays(lang, today) {
  const dir = path.join('src/content/blog', lang);
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const data = parse(fs.readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]);
    return { data, url: `${SITE}${PREFIX[lang]}/blog/${f.replace(/\.md$/, '')}/` };
  }).filter((p) => !p.data.draft && dayKey(new Date(p.data.date)) === today);
}

// Aynı gün iki kez çalışırsa ikinci bildirim gitmesin (OneSignal 30 gün hatırlar)
const uuidFrom = (s) => { const h = crypto.createHash('sha256').update(s).digest('hex'); return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`; };

if (!KEY && !DRY) { console.log('ONESIGNAL_REST_API_KEY yok, bildirim atlanıyor.'); process.exit(0); }
const now = new Date();
const today = dayKey(now);
const nine = new Date(`${today}T09:00:00+03:00`);
for (const lang of ['tr', 'en', 'es']) {
  const posts = todays(lang, today);
  if (!posts.length) { console.log(`[${lang}] Bugün yeni yazı yok.`); continue; }
  const one = posts.length === 1 ? posts[0] : null;
  const body = {
    app_id: APP_ID,
    target_channel: 'push',
    filters: [{ field: 'tag', key: 'lang', relation: '=', value: lang }],
    headings: { en: one ? one.data.title : MANY[lang](posts.length) },
    contents: { en: one ? one.data.summary : posts.map((p) => p.data.title).join(' · ') },
    url: one ? one.url : `${SITE}${PREFIX[lang]}/blog/`,
    ...(one?.data.image ? { chrome_web_image: one.data.image.src } : {}),
    ...(nine > now ? { send_after: nine.toISOString() } : {}),
    idempotency_key: uuidFrom(`orbenio-push-${lang}-${today}`),
  };
  if (DRY) { console.log('[dry]', JSON.stringify(body)); continue; }
  const r = await fetch('https://api.onesignal.com/notifications', { method: 'POST', headers: { Authorization: `Key ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { console.error(`[${lang}] Hata ${r.status}:`, JSON.stringify(j)); process.exitCode = 1; continue; }
  console.log(`[${lang}] Bildirim: ${body.headings.en} (${j.id || 'id yok'})`);
}
