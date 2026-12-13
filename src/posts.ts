import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

// Tarihi gelmemiş yazılar yayınlanmaz. Site her sabah 07:00'de (TR) yeniden kurulur.
export const isLive = (d: { date: Date; draft: boolean }) => !d.draft && d.date.getTime() <= Date.now();

export async function postsFor(lang: Lang) {
  const all = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && isLive(data));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const slugOf = (id: string) => id.split('/').slice(1).join('/');
