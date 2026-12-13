# orbenio.agency

Orbenio'nun web sitesi. [Astro](https://astro.build) ile yapılmış statik bir site; `main` dalına her gönderimde GitHub Pages'e otomatik yayınlanır.

## Yeni blog yazısı eklemek

Her dil için bir dosya: `src/content/blog/tr/`, `en/`, `es/`. Üç dosyada da aynı `key` değeri olmalı (dil düğmesi bununla karşılığını bulur).

```md
---
title: "Başlık"
summary: "Bir iki cümlelik özet."
date: 2026-12-19
category: "Mimarlık tarihi"
minutes: 4
cover: "Kartta görünen kısa başlık"
accent: "turuncu kelime"   # cover ve title içinde aynen geçmeli
color: mavi                # sari | mavi | pembe | lavanta
key: ortak-anahtar
video: https://...         # isteğe bağlı
sources:
  - name: "Kaynak adı"
    url: https://...       # isteğe bağlı
---

Metin. `## Ara başlık`, ve `> ` ile başlayan satır "Bunu biliyor muydun?" kutusu olur.
```

## Ayarlar

Sosyal hesap bağlantıları ve tüm arayüz metinleri: `src/i18n.ts`.

## Yerelde çalıştırmak

```
npm install
npm run dev
```

## Bilgi oyunu

Sorular `src/data/questions.ts` içinde. Her soru `post` alanıyla bir yazıya bağlanır ve o yazı yayına girince oyunda ve yazının altında görünür. Okur istediği kadar soru cevaplar; puan ve haftalık seri tarayıcıda saklanır. Yeni soruları listenin sonuna ekle.

## Günlük yayın

Tarihi gelmemiş yazılar sitede görünmez. Site her sabah 07:00'de (İstanbul) GitHub Actions ile yeniden kurulur (GitHub bazen 1-2 saat geciktirir), o günün yazısı yayına girer. Yeni yazıya ileri bir tarih vermek yeterli.

## Bülten (Kit)

Sitedeki formda okur günlük ya da haftalık seçer; her dil için iki ayrı Kit formu var (`src/i18n.ts` → `kitForms`).
Her sabah 07:00'deki zamanlanmış yayından sonra (mail Kit'te 09:00'a zamanlanır) `scripts/newsletter.mjs` çalışır:
- Günlük: o gün yayına giren `kind: bilgi` yazısı günlük abonelere gider.
- Haftalık (pazar): son 7 günün yazıları özet olarak gider.
Bunun için GitHub deposunda `KIT_API_KEY` adlı bir Actions secret'ı (Kit → Settings → Developer → V4 API key) tanımlı olmalı. Yoksa bülten adımı sessizce atlanır.
