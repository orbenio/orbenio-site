import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export async function postsFor(lang: Lang) {
  const all = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const slugOf = (id: string) => id.split('/').slice(1).join('/');
