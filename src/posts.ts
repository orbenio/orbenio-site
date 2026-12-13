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
