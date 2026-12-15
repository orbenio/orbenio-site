import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Her yazı: src/content/blog/<dil>/<adres>.md  (dil: tr, en, es)
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    minutes: z.number(),
    // Kartta görünen kısa başlık ve turuncu kelime(ler)
    cover: z.string(),
    accent: z.string().optional(),
    // Kart rengi: sari | mavi | pembe | lavanta
    color: z.enum(['sari', 'mavi', 'pembe', 'lavanta']).default('sari'),
    // Aynı yazının diğer dillerdeki karşılığını bulmak için ortak anahtar
    key: z.string(),
    // video: o günün videosunun yazısı · bilgi: videodan bağımsız yazı (günlük bültende gider) · kose: köşe yazısı (haftalık) · egitim: eğitim yazısı (altında başvuru formu çıkar)
    kind: z.enum(['video', 'bilgi', 'kose', 'egitim']).default('bilgi'),
    video: z.string().optional(),
    // Kayan şeritteki küçük yuvarlak resim (ör. /icon-256.png). Yoksa yazarın fotoğrafı, o da yoksa kapak görseli.
    thumb: z.string().optional(),
    // Köşe yazılarında yazar (kind: kose). photo: /images/yazarlar/... (isteğe bağlı)
    author: z.object({ name: z.string(), role: z.string().optional(), photo: z.string().optional() }).optional(),
    sources: z.array(z.object({ name: z.string(), url: z.string().optional() })).default([]),
    // Gerçek fotoğraf (Wikimedia Commons vb.). Lisans ve fotoğrafçı mutlaka yazılmalı.
    image: z.object({
      src: z.string(),
      alt: z.string(),
      credit: z.string(),
      license: z.string().optional(),
      // true: yapay zekayla üretilmiş görsel (alt yazıda "Görsel" yazar)
      generated: z.boolean().default(false),
      licenseUrl: z.string().optional(),
      source: z.string().optional(),
      position: z.string().default('center'),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
