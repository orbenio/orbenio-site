// Orbenio bülteni: Kit API ile günlük ve haftalık e-posta gönderir.
// Kullanım: KIT_API_KEY=... node scripts/newsletter.mjs [daily|weekly|auto] [--dry]
//  - daily : bugün (İstanbul) yayına giren "bilgi" yazısını günlük abonelere yollar
//  - weekly: son 7 günün yazılarını haftalık abonelere özet olarak yollar
//  - auto  : her gün daily; pazar günleri ayrıca weekly
// Aynı e-posta iki kez gitmez: Kit'teki yayın açıklamasına bakılır.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const SITE = 'https://orbenio.agency';
const API = 'https://api.kit.com/v4';
const KEY = process.env.KIT_API_KEY;
const mode = process.argv[2] || 'auto';
const DRY = process.argv.includes('--dry');

const FORMS = {
  weekly: { tr: 10322109, en: 10322113, es: 10322114 },
  daily: { tr: 10323506, en: 10323511, es: 10323509 },
};
const PREFIX = { tr: '', en: '/en', es: '/es' };
const TXT = {
  tr: { read: 'Yazının tamamını oku', dyk: 'Bunu biliyor muydun?', weekSubj: 'Orbenio: haftanın yazıları', weekIntro: 'Bu hafta sitede yayınlanan yazılar:', foot: 'Her gün yeni bir şey öğren.', unsub: 'Bu e-postaları artık istemiyorsan', unsubLink: 'buradan ayrılabilirsin', dailyTag: 'Günlük TR', weeklyTag: 'Haftalık TR' },
  en: { read: 'Read the full article', dyk: 'Did you know?', weekSubj: 'Orbenio: this week’s articles', weekIntro: 'Articles published on the site this week:', foot: 'Learn something new every day.', unsub: 'Don’t want these emails anymore?', unsubLink: 'Unsubscribe here', dailyTag: 'Daily EN', weeklyTag: 'Weekly EN' },
  es: { read: 'Leer el artículo completo', dyk: '¿Sabías que…?', weekSubj: 'Orbenio: los artículos de la semana', weekIntro: 'Artículos publicados esta semana en la web:', foot: 'Aprende algo nuevo cada día.', unsub: '¿Ya no quieres recibir estos correos?', unsubLink: 'Date de baja aquí', dailyTag: 'Diario ES', weeklyTag: 'Semanal ES' },
};

const dayKey = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const weekday = (d) => new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Istanbul', weekday: 'short' }).format(d);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function loadPosts(lang) {
  const dir = path.join('src/content/blog', lang);
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const data = parse(m[1]);
    const quote = (m[2].match(/^>\s?(.+)$/m) || [])[1] || '';
    return { slug: f.replace(/\.md$/, ''), data, date: new Date(data.date), quote, url: `${SITE}${PREFIX[lang]}/blog/${f.replace(/\.md$/, '')}/` };
  }).filter((p) => !p.data.draft);
}

async function kit(method, url, body) {
  if (DRY && method !== 'GET') { console.log('[dry]', method, url, body ? JSON.stringify(body).slice(0, 200) : ''); return {}; }
  const r = await fetch(API + url, { method, headers: { 'X-Kit-Api-Key': KEY, Accept: 'application/json', 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  if (!r.ok) throw new Error(`${method} ${url} -> ${r.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

async function formSubscribers(formId) {
  const out = []; let after = null;
  do {
    const q = new URLSearchParams({ per_page: '1000', status: 'active' }); if (after) q.set('after', after);
    const res = await kit('GET', `/forms/${formId}/subscribers?${q}`);
    out.push(...(res.subscribers || []).map((s) => s.email_address));
    after = res.pagination?.has_next_page ? res.pagination.end_cursor : null;
  } while (after);
  return out;
}

// Formdaki aboneleri ilgili etikete ekler ve etiketin id'sini döndürür
async function syncTag(name, formId) {
  const tag = (await kit('POST', '/tags', { name })).tag;
  const emails = await formSubscribers(formId);
  for (const email_address of emails) await kit('POST', `/tags/${tag?.id}/subscribers`, { email_address });
  return { id: tag?.id, count: emails.length };
}

async function alreadySent(description) {
  let after = null;
  do {
    const q = new URLSearchParams({ per_page: '100' }); if (after) q.set('after', after);
    const res = await kit('GET', `/broadcasts?${q}`);
    if ((res.broadcasts || []).some((b) => b.description === description)) return true;
    after = res.pagination?.has_next_page ? res.pagination.end_cursor : null;
  } while (after);
  return false;
}

function shell(lang, inner) {
  const t = TXT[lang];
  return `<div style="font-family:Arial,Helvetica,sans-serif;color:#0E4A36;max-width:600px;margin:0 auto">
<p style="margin:0 0 20px"><img src="${SITE}/logo.png" alt="Orbenio" width="140" style="height:auto"></p>
${inner}
<p style="margin:32px 0 0;font-weight:bold">${t.foot}</p>
<p style="margin:16px 0 0;font-size:12px;color:#3E6F5E">${t.unsub} <a href="{{ unsubscribe_url }}" style="color:#3E6F5E">${t.unsubLink}</a>.</p>
</div>`;
}

function postBlock(lang, p, big = true) {
  const t = TXT[lang]; const d = p.data;
  const img = d.image ? `<p style="margin:0 0 16px"><img src="${d.image.src.startsWith('/') ? SITE + d.image.src : d.image.src}" alt="${esc(d.image.alt)}" width="600" style="width:100%;height:auto;border-radius:16px"></p>` : '';
  return `${big ? img : ''}<h2 style="margin:0 0 10px;font-size:${big ? 26 : 20}px;line-height:1.25">${esc(d.title)}</h2>
<p style="margin:0 0 14px;font-size:16px;line-height:1.55">${esc(d.summary)}</p>
${big && p.quote ? `<p style="margin:0 0 16px;padding:16px;border-radius:12px;background:#4CC9FF;font-size:15px"><b>${t.dyk}</b><br>${esc(p.quote)}</p>` : ''}
<p style="margin:0 0 ${big ? 0 : 24}px"><a href="${p.url}" style="display:inline-block;background:#0E4A36;color:#fff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:bold">${t.read} →</a></p>`;
}

async function sendBroadcast({ lang, subject, preview, description, html, tagId }) {
  if (await alreadySent(description)) { console.log(`Zaten gönderilmiş: ${description}`); return; }
  const now = new Date();
  // Site 07:00'de kurulur; mail Kit üzerinden tam 09:00'da (İstanbul, UTC+3) çıkar. Geç kalınırsa 2 dk sonra.
  const nine = new Date(`${dayKey(now)}T09:00:00+03:00`);
  const sendAt = new Date(Math.max(nine.getTime(), now.getTime() + 2 * 60000));
  await kit('POST', '/broadcasts', {
    subject, preview_text: preview, description, content: html, public: false,
    published_at: now.toISOString(), send_at: sendAt.toISOString(),
    thumbnail_url: null, thumbnail_alt: null, email_address: null,
    subscriber_filter: [{ all: [{ type: 'tag', ids: [tagId] }], any: null, none: null }],
  });
  console.log(`Gönderildi: ${description}`);
}

async function daily() {
  const today = dayKey(new Date());
  for (const lang of ['tr', 'en', 'es']) {
    const post = loadPosts(lang).find((p) => p.data.kind === 'bilgi' && dayKey(p.date) === today);
    if (!post) { console.log(`[${lang}] Bugün günlük bülten için bilgi yazısı yok.`); continue; }
    const tag = await syncTag(TXT[lang].dailyTag, FORMS.daily[lang]);
    if (!tag.count) { console.log(`[${lang}] Günlük abone yok.`); continue; }
    await sendBroadcast({ lang, subject: post.data.title, preview: post.data.summary, description: `orbenio-daily-${lang}-${today}`, html: shell(lang, postBlock(lang, post)), tagId: tag.id });
  }
}

async function weekly() {
  const now = new Date(); const today = dayKey(now); const weekAgo = new Date(now.getTime() - 7 * 86400000);
  for (const lang of ['tr', 'en', 'es']) {
    const posts = loadPosts(lang).filter((p) => dayKey(p.date) <= today && dayKey(p.date) > dayKey(weekAgo)).sort((a, b) => b.date - a.date);
    if (!posts.length) { console.log(`[${lang}] Bu hafta yazı yok.`); continue; }
    const tag = await syncTag(TXT[lang].weeklyTag, FORMS.weekly[lang]);
    if (!tag.count) { console.log(`[${lang}] Haftalık abone yok.`); continue; }
    const inner = `<h1 style="margin:0 0 8px;font-size:28px">${TXT[lang].weekSubj.replace('Orbenio: ', '')}</h1><p style="margin:0 0 24px">${TXT[lang].weekIntro}</p>` + posts.map((p) => postBlock(lang, p, false)).join('<hr style="border:0;border-top:1px solid #E6ECE9;margin:0 0 24px">');
    await sendBroadcast({ lang, subject: TXT[lang].weekSubj, preview: posts.map((p) => p.data.title).slice(0, 3).join(' · '), description: `orbenio-weekly-${lang}-${today}`, html: shell(lang, inner), tagId: tag.id });
  }
}

if (!KEY) { console.log('KIT_API_KEY tanımlı değil, bülten atlandı.'); process.exit(0); }
try {
  if (mode === 'daily' || mode === 'auto') await daily();
  if (mode === 'weekly' || (mode === 'auto' && weekday(new Date()) === 'Sun')) await weekly();
} catch (e) { console.error(e.message); process.exit(1); }
