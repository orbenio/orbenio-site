import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

// Tarihi gelmemiş yazılar yayınlanmaz. Site her sabah 07:00'de (TR) yeniden kurulur.
// Saat önemli değil: tarihi bugüne (İstanbul) gelen yazı o sabahki kurulumda yayına girer.
const dayKey = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
export const isLive = (d: { date: Date; draft: boolean }) => !d.draft && dayKey(d.date) <= dayKey(new Date());

export async function postsFor(lang: Lang) {
  const all = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && isLive(data));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

// Ana sayfada bir hafta boyunca en üstte sabit duran yazılar: en son eğitim yazısı ve en son haftalık blog.
const WEEK = 7 * 24 * 3600 * 1000;
export function pinnedOf(posts: any[]) {
  const fresh = (x: any) => x && Date.now() - x.data.date.getTime() < WEEK;
  const egitim = posts.find((x) => x.data.kind === 'egitim');
  const kose = posts.find((x) => x.data.kind === 'kose');
  return { egitim: fresh(egitim) ? egitim : undefined, kose: fresh(kose) ? kose : undefined, daily: posts.find((x) => x.data.kind === 'video' || x.data.kind === 'bilgi') };
}
export const thumbOf = (x: any) => x.data.thumb ?? x.data.author?.photo ?? x.data.image?.src;
