// Orbenio dijital ürünleri. TR → Shopier, EN/ES → Etsy.
// Yeni ürün: ilgili dilin listesine ekle. Görseller mağazanın kendi CDN'inden gelir.
import type { Lang } from '../i18n';

const etsy = (id: string) => `https://www.etsy.com/listing/${id}`;
// size: 794 (kartlar) ya da 1588 (büyük vitrin görseli)
const etsyImg = (a: string, b: string, c: string, size = 794) => `https://i.etsystatic.com/69634561/r/il/${a}/${b}/il_${size}xN.${b}_${c}.jpg`;
const shopier = (id: string) => `https://www.shopier.com/orbenio/${id}`;
const shopierImg = (h: string) => `https://cdn.shopier.app/pictures_large/orbenio_${h}.webp`;

export type Product = { title: string; blurb: string; url: string; img: string; tag?: string };
export type Featured = Product & { gallery: string[]; features: string[] };

export const shopUrl: Record<Lang, string> = {
  tr: 'https://www.shopier.com/orbenio',
  en: 'https://www.etsy.com/shop/Orbenio',
  es: 'https://www.etsy.com/shop/Orbenio',
};

export const featured: Record<Lang, Featured> = {
  tr: {
    title: '2027 Türkçe Dijital Planlayıcı',
    blurb: 'Yıl hedeflerinden günlük önceliklerine kadar 2027\'yi tek bir planlayıcıda topla. GoodNotes ve iPad için köprülü PDF, ayrıca yazdırılabilir A4 ve US Letter.',
    url: shopier('54259568'),
    img: shopierImg('b81993c45547739ee5b6834102893fe8'),
    gallery: ['20e24a3e85bdf2b7bcdb04221fb746ff', '9a1be78df51a4d225efcd2bacbbcaf80', 'ef0b4c750d07933682c981d1dc83069c', '1874d60bfb4f581350dd9099b5c76ebc'].map(shopierImg),
    features: [
      'Yıllık bakış, 2027 hedeflerin ve özel günler',
      '12 aylık takvim, her ay alışkanlık takibi',
      '53 haftalık sayfa, her haftanın başında kaynaklı bir "Haftanın bilgisi"',
      '365 günlük sayfa: saatlik plan, 3 öncelik ve "Bugün öğrendiğim yeni bir şey"',
      'Köprülü: ay sekmesine, sonra güne dokun, kaydırmadan istediğin sayfaya git',
      '3 PDF: dijital planlayıcı, yazdırılabilir A4 ve US Letter',
    ],
  },
  en: {
    title: '2027 Digital Planner',
    blurb: 'Bring your whole 2027 into one planner, from yearly goals to daily priorities. A hyperlinked PDF for GoodNotes and iPad, plus printable A4 and US Letter.',
    url: etsy('4639672243'),
    img: etsyImg('1563be', '9047949870', '8dx9', 1588),
    gallery: [etsyImg('9595df', '9083819463', '4pjm'), etsyImg('1fdc48', '9083819459', '1zr4'), etsyImg('365e8d', '9035998696', 'olxo'), etsyImg('1ec1cd', '9083819457', 'hp6r')],
    features: [
      'Year at a glance, your 2027 goals and special days',
      '12 monthly calendars with a habit tracker',
      '53 weekly pages, each opening with a sourced "Fact of the week"',
      '365 daily pages: hourly plan, top 3 priorities and "Something new I learned today"',
      'Hyperlinked: tap a month tab, then a day, and jump there without scrolling',
      'Digital PDF plus printable A4 and US Letter files',
    ],
  },
  es: {
    title: 'Planificador digital 2027 en español',
    blurb: 'Reúne todo tu 2027 en un solo planificador, de los objetivos del año a las prioridades de cada día. PDF con enlaces para GoodNotes e iPad, y versión imprimible en A4 y Letter.',
    url: etsy('4639899455'),
    img: etsyImg('6b6309', '9095772851', '47zt', 1588),
    gallery: [etsyImg('ae9ff4', '9085562413', '2wew'), etsyImg('76fd00', '9085562407', '42rd'), etsyImg('8babc5', '9085562409', '7jgj'), etsyImg('5a57d1', '9085562411', 'kttb')],
    features: [
      'Vista del año, tus objetivos de 2027 y fechas especiales',
      '12 calendarios mensuales con registro de hábitos',
      '53 páginas semanales que empiezan con un "Dato de la semana" con fuente',
      '365 páginas diarias: plan por horas, 3 prioridades y "Algo nuevo que aprendí hoy"',
      'Con enlaces: toca la pestaña del mes y luego el día, sin desplazarte',
      'PDF digital y archivos imprimibles en A4 y US Letter',
    ],
  },
};

export const products: Record<Lang, Product[]> = {
  tr: [
    { title: '2027 Planlayıcı, 3 renkte', blurb: 'Aynı planlayıcı üç renk seçeneğiyle: Terrakota, Lavanta Gece ve Koyu Mod.', url: shopier('54259915'), img: shopierImg('def9ed661441d4cdc549557347455abe') },
    { title: '2027 Haftalık Ajanda, yan yana iki sayfa', blurb: 'Haftayı iki sayfada yatay gören köprülü Türkçe ajanda. GoodNotes ve iPad için, yazdırılabilir.', url: shopier('54299743'), img: shopierImg('9f252910aff8958be72ce8fad8053b15') },
    { title: 'Duygular Kart Seti', blurb: 'Çocuklar için yazdırılabilir duygu ve sakinleşme kartları. Evde ve sınıfta kullanmak için, A4 ve Letter.', url: shopier('54302702'), img: shopierImg('52ab6545fb8f15d934c4ddbb6c766244') },
    { title: 'Yılbaşı Tombalası ve Yeni Yıl Gecesi Oyun Seti', blurb: 'Yılın son gecesi için tombala, bilgi kartları, zaman kapsülü ve daha fazlası. Yazdırılabilir PDF.', url: shopier('54259442'), img: shopierImg('d0a8d140d0e542e3578a5a24616678a0') },
  ],
  en: [
    { title: '2027 Planner in 3 colors', blurb: 'The same planner in Terracotta, Lavender and Dark Mode.', url: etsy('4639920989'), img: etsyImg('7d19f2', '9095775979', '7mgk') },
    { title: '2027 Weekly Agenda, two-page spread', blurb: 'A horizontal week-on-two-pages agenda for GoodNotes, also printable.', url: etsy('4639915392'), img: etsyImg('159f19', '9047962272', '86t3') },
    { title: 'Feelings Cards for Kids', blurb: 'Printable emotion flashcards and calm-down cards for home and the classroom.', url: etsy('4639923715'), img: etsyImg('8f169c', '9095786297', 'o5vu') },
    { title: 'Fact of the Week Cards', blurb: '53 printable fun fact cards with sources, one for every week of the year.', url: etsy('4639918168'), img: etsyImg('a9aedd', '9047971590', 'nmzu') },
    { title: 'New Year\'s Eve Party Pack 2027', blurb: '90-ball bingo, trivia cards, a time capsule and countdown bags for the last night of the year.', url: etsy('4639665875'), img: etsyImg('ee3dde', '9095762593', 'dp30') },
  ],
  es: [
    { title: 'Planificador 2027 en 3 colores', blurb: 'El mismo planificador en Terracota, Lavanda y Modo oscuro.', url: etsy('4639915002'), img: etsyImg('f1ae03', '9095778811', 'qrm7') },
    { title: 'Agenda semanal 2027 a doble página', blurb: 'Una agenda horizontal con la semana a doble página para GoodNotes, también imprimible.', url: etsy('4639922557'), img: etsyImg('a06dce', '9095784049', 'cce7') },
    { title: 'Tarjetas de emociones para niños', blurb: 'Tarjetas imprimibles de emociones y de calma para casa y el aula.', url: etsy('4639917698'), img: etsyImg('571909', '9095788333', 'gcgt') },
    { title: 'Tarjetas del Dato de la Semana', blurb: '53 tarjetas imprimibles con datos curiosos y sus fuentes, una para cada semana.', url: etsy('4639918696'), img: etsyImg('092c3e', '9095792893', 'rpmh') },
  ],
};
