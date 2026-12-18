export const langs = ['tr', 'en', 'es'] as const;
export type Lang = (typeof langs)[number];

// Sosyal hesaplar: boş bırakılan bağlantı sitede gösterilmez.
export const social = {
  youtube: {
    tr: 'https://www.youtube.com/@orbenio_tr',
    en: 'https://www.youtube.com/@orbenio.studio',
    es: 'https://www.youtube.com/@orbenio_es',
  },
  instagram: {
    tr: 'https://www.instagram.com/orbenio.tr/',
    en: 'https://www.instagram.com/orbenio.studio/',
    es: 'https://www.instagram.com/orbenio.es/',
  },
  tiktok: 'https://www.tiktok.com/@orbenio0',
  pinterest: 'https://www.pinterest.com/orbeniostudio/',
  etsy: 'https://www.etsy.com/shop/Orbenio',
  shopier: 'https://www.shopier.com/orbenio',
  email: 'studio@orbenio.agency',
  founderInstagram: 'https://www.instagram.com/icmyaren/',
};

// Kit (bülten) form numaraları: haftalık ve günlük, dile göre
export const kitForms = {
  weekly: { tr: '10322109', en: '10322113', es: '10322114' },
  daily: { tr: '10323506', en: '10323511', es: '10323509' },
};

export const handles = { tr: '@orbenio.tr', en: '@orbenio.studio', es: '@orbenio.es' };

export const prefix = (lang: Lang) => (lang === 'tr' ? '' : `/${lang}`);

export const t = {
  tr: {
    htmlLang: 'tr',
    freqLabel: 'Ne sıklıkla?', freqDaily: 'Günlük', freqDailyHint: 'Her sabah 09:00’da günün yazısı', freqWeekly: 'Haftalık', freqWeeklyHint: 'Pazar sabahı haftanın özeti',
    push: { btn: 'Yeni yazı çıkınca bildirim al', short: 'Bildirim al', on: 'Bildirimler açık ✓', or: 'Ya da e-posta yerine:', denied: 'Bildirimler engelli. Tarayıcı ayarlarından orbenio.agency için izin verebilirsin.', ios: 'iPhone\'da önce Paylaş → Ana Ekrana Ekle, sonra siteyi oradan açıp butona bas.', unsupported: 'Bu tarayıcı bildirimleri desteklemiyor.' },
    shop: { nav: 'Mağaza', slug: 'magaza', eyebrow: 'ORBENIO DÜKKÂNI', hello: 'Merhaba! Yeni yıl ajandamız hazır.', sub: 'İç Mimar Yaren Çolakkadıoğlu\'nun gözüyle hazırladığımız sade, ferah sayfalar. Aşağıdan inceleyebilir, beğenirsen Shopier üzerinden hemen satın alabilirsin.', inside: 'İçinde neler var?', buy: "Shopier'da incele ve satın al", view: "Shopier'da incele", more: 'Diğer ürünlerimiz', all: "Shopier'daki tüm ürünler →", note: 'Bunlar dijital ürünlerdir: satın aldıktan sonra PDF dosyalarını indirirsin, kargo gönderilmez. Ödeme ve teslimat Shopier üzerinden yapılır.', soon: 'Yakında Türkçe: çocuklar için duygu kartları ve Haftanın Bilgisi kartları.', teaserTitle: 'Yeni yıl ajandamız hazır', teaserText: '2027 planlayıcımızı ve diğer yazdırılabilir ürünlerimizi incele.', teaserBtn: 'Dükkâna git' },
    column: 'Köşe yazısı', columnsTitle: 'Haftalık blog ve eğitim', columnsSub: 'Her pazartesi gerçek bir kişi kendi gözünden yazıyor. Eğitim yazılarımız da burada.', writer: 'Yazan', photo: 'Fotoğraf', inlineCta: 'Bu tür bilgilerin her hafta e‑postana gelmesini ister misin?', inlineBtn: 'Bültene katıl',
    emailPh: 'ornek@mail.com',
    newsOk: 'Neredeyse tamam! E-postana gelen onay linkine tıkla.',
    newsErr: 'Bir sorun oldu, lütfen tekrar dene.',
    game: { nav: 'Oyun', slug: 'oyun', title: 'Bilgi oyunu', eyebrow: 'OKU, CEVAPLA, PUAN TOPLA', sub: 'Okuduğun her yazının sorularını cevapla. Ne kadar çok okursan o kadar çok puan toplarsın. Her hafta en az bir soru cevapla, serini büyüt.', weekly: 'Haftalık seri', weeks: 'hafta', daily: 'Günlük seri', days: 'gün', points: 'Puan', thisWeek: 'Bu hafta', dayNames: ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'], correct: 'Doğru!', wrong: 'Bu sefer olmadı.', answerWas: 'Doğru cevap:', readPost: 'Yazının tamamını oku →', comeBack: 'Yeni soru yarın burada. Serini bozma!', done: 'Bugünün sorusunu cevapladın.', share: 'Sonucumu paylaş', shared: 'Kopyalandı', note: 'Serin bu tarayıcıda saklanır.', teaser: 'Okuduğun yazıların sorularını cevapla, puan topla, haftalık serini büyüt.', play: 'Oyna', shareText: 'Orbenio günün sorusu' , fromPost: 'YAZIDAN', bonusEyebrow: 'BONUS', bonusTitle: 'Genel kültür soruları', progress: 'Cevaplanan', rules: 'Doğru cevap 10, yanlış cevap 3 puan. Her soru bir kez cevaplanır. Her gün yeni yazılarla yeni sorular eklenir.', quizTitle: 'Bu yazıyı ne kadar iyi okudun?', more: '5 soru daha aç', batchDone: '5 soruyu bitirdin! Devam etmek ister misin?', allDone: 'Şimdilik bütün soruları çözdün. Yeni yazılarla yeni sorular geliyor.', dayMax: 'Bugünlük 30 soruyu tamamladın. Yarın yeni bir tur seni bekliyor!' },
    nav: { blog: 'Blog', videos: 'Videolar', about: 'Hakkımızda', contact: 'İletişim' },
    join: 'Bültene katıl',
    eyebrow: 'HER GÜN YENİ BİR YAZI',
    heroA: 'Her gün ', heroB: 'yeni bir şey', heroC: ' öğren.',
    heroText: 'Mimarlık, tarih, şehirler ve gündelik hayatın arkasındaki “bu neden böyle?” soruları. Kısa videolarla başlayan merakı, her gün yayınlanan yazılarla derinleştiriyoruz.',
    readPosts: 'Yazıları oku', watch: 'Videoları izle',
    thisWeek: 'GÜNÜN YAZISI', readPost: 'Yazıyı oku →',
    blogTitle: 'Blog', blogSub: 'Her gün bir konu, sade ve kaynaklı.', allPosts: 'Tüm yazılar',
    minRead: 'DK OKUMA', minReadLong: 'dk okuma',
    soon: 'Her sabah yeni bir yazı burada.',
    videosA: 'Önce izle, ', videosB: 'sonra', videosC: ' oku.',
    videosText: 'Her gün kısa videolar, her hafta uzun bir YouTube videosu. Türkçe, İngilizce ve İspanyolca.',
    newsA: 'Yeni yazılar ', newsB: 'e‑postana', newsC: ' gelsin.',
    newsText: 'Günlük ya da haftalık, sen seç. Reklam yok, istediğin an ayrılırsın.',
    emailLabel: 'E-posta adresin', subscribe: 'Abone ol',
    aboutEyebrow: 'HAKKIMIZDA', aboutA: 'orbis + bene: ', aboutB: 'iyilik', aboutC: ' döngüsü.',
    about1: 'Orbenio adını Latince “orbis” (döngü, dünya) ve “bene” (iyi) kelimelerinden alır. İnsanlara gerçekten işine yarayacak bilgiyi vermek; karşılığında hem maddi hem manevi fayda kazanmak. Bir iyilik döngüsü.',
    about3: 'Orbenio, İç Mimar Yaren Çolakkadıoğlu tarafından kuruldu.', founderTitle: 'İç Mimar', orgDesc: 'Orbenio, adını Latince orbis (döngü) ve bene (iyi) kelimelerinden alan, fayda alıp vermek üzerine kurulu bir bilgi ve tasarım markasıdır. İç Mimar Yaren Çolakkadıoğlu tarafından kuruldu; mimarlık, tasarım, tarih ve şehirler üzerine faydalı yazılar, videolar, dijital ürünler ve kişiye özel eğitimler sunar.', about2: 'Logomuzdaki göz, her konuya aynı soruyla bakar: “Bu neden böyle?” Bilinen konuları bile başka bir açıdan anlatmaya çalışırız.',
    slogan: 'Her gün yeni bir şey öğren.', slogan2: 'Öğrenme yolculuğunda aramıza katıl.',
    accounts: 'Hesaplar', site: 'Site',
    didYouKnow: 'BUNU BİLİYOR MUYDUN?',
    videoOf: 'BU YAZININ VİDEOSU', watchVideo: 'Videoyu izle →',
    share: 'Paylaş:', copyLink: 'Bağlantıyı kopyala', copied: 'Kopyalandı',
    sources: 'Kaynaklar', readMore: 'Bunları da oku',
    nextWeek: 'Yeni yazılar ',
    metaDesc: 'Orbenio, İç Mimar Yaren Çolakkadıoğlu\'nun kurduğu bir iyilik döngüsü (orbis + bene). Mimarlık, tarih ve şehirler üzerine her gün faydalı bir yazı, video ve eğitim.',
    footerAbout: 'Orbenio, İç Mimar Yaren Çolakkadıoğlu tarafından kurulan bir iyilik döngüsü: orbis + bene.', founderLink: 'Kurucumuzu tanı →',
    founder: { title: 'İç Mimar Yaren Çolakkadıoğlu kimdir?', eyebrow: "ORBENIO'NUN KURUCUSU", meta: 'İç Mimar Yaren Çolakkadıoğlu, Orbenio\'nun kurucusu. Orbenio\'da mimarlık ve şehirler üzerine faydalı yazılar, videolar, dijital ürünler ve kişiye özel eğitimler var.',
      lead: "İç Mimar Yaren Çolakkadıoğlu, Orbenio'nun kurucusudur. Orbenio'yu, faydalı bilgiyi paylaşmak ve karşılığında fayda görmek üzerine kurulu bir iyilik döngüsü olarak kurdu.",
      nameTitle: 'Orbenio adı nereden geliyor?',
      name1: 'Orbenio, Latince “orbis” (döngü, dünya) ve “bene” (iyi) kelimelerinden doğdu: bir iyilik ve fayda döngüsü. Herkesin işine yarayacak bilgiyi paylaşmak, karşılığında hem maddi hem manevi fayda kazanmak.',
      name2: "İç mimarlıkta küçücük bir ayrıntının bütün bir mekâna bakışı değiştirebildiğini gören Yaren, bu bakışı herkesle paylaşmak için Orbenio'yu kurdu. Logodaki göz de her konuya aynı soruyla bakar: “Bu neden böyle?”",
      whatTitle: "Orbenio'da neler var?",
      what: { blog: ['Blog', 'mimarlık, tarih, şehirler ve gündelik hayat üzerine her gün kaynaklı, faydalı bir yazı'], videos: ['Videolar', 'Türkçe, İngilizce ve İspanyolca kısa bilgi videoları'], shop: ['Mağaza', 'İç Mimar gözüyle hazırlanmış 2027 ajandaları, planlayıcılar ve yazdırılabilir setler'], edu: ['Eğitimler', 'İç Mimar Yaren Çolakkadıoğlu ile birebir, kişiye özel yapay zeka ve dijital araç eğitimleri'], game: ['Bilgi oyunu', 'okuduğun yazıların sorularıyla puan topladığın oyun'] },
      moreTitle: 'Daha fazlası', whyLink: "“Merhaba, ben Yaren. Orbenio'yu neden kurdum?” yazısını oku →",
      knows: ['İç mimarlık', 'Mimarlık tarihi', 'Mekân tasarımı', 'Yapay zeka eğitimi'] },
  },
  en: {
    htmlLang: 'en',
    freqLabel: 'How often?', freqDaily: 'Daily', freqDailyHint: 'Today’s article every morning at 9:00 (Istanbul)', freqWeekly: 'Weekly', freqWeeklyHint: 'The week in review on Sunday morning',
    push: { btn: 'Get notified about new articles', short: 'Notifications', on: 'Notifications on ✓', or: 'Or instead of email:', denied: 'Notifications are blocked. You can allow them for orbenio.agency in your browser settings.', ios: 'On iPhone, first tap Share → Add to Home Screen, then open the site from there and tap the button.', unsupported: 'This browser does not support notifications.' },
    shop: { nav: 'Shop', slug: 'shop', eyebrow: 'THE ORBENIO SHOP', hello: 'Hello! Our new-year planner is here.', sub: 'Calm, airy pages designed with an interior architect\'s eye. Take a look below, and if you like it, you can buy it on Etsy.', inside: 'What\'s inside?', buy: 'View and buy on Etsy', view: 'View on Etsy', more: 'More from Orbenio', all: 'All products on Etsy →', note: 'These are digital products: after buying you download the PDF files, nothing is shipped. Payment and download happen on Etsy.', soon: '', teaserTitle: 'Our new-year planner is here', teaserText: 'Take a look at our 2027 planner and our other printables.', teaserBtn: 'Visit the shop' },
    column: 'Column', columnsTitle: 'Columns', columnsSub: 'Every week, a real person, through their own eyes.', writer: 'Written by', photo: 'Photo', inlineCta: 'Want facts like this in your inbox every week?', inlineBtn: 'Join the newsletter',
    emailPh: 'you@email.com',
    newsOk: 'Almost there! Click the confirmation link we just emailed you.',
    newsErr: 'Something went wrong, please try again.',
    game: { nav: 'Play', slug: 'play', title: 'Knowledge game', eyebrow: 'READ, ANSWER, SCORE', sub: 'Answer the questions for every article you read. The more you read, the more points you collect. Answer at least one question a week to grow your streak.', weekly: 'Weekly streak', weeks: 'weeks', daily: 'Daily streak', days: 'days', points: 'Points', thisWeek: 'This week', dayNames: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], correct: 'Correct!', wrong: 'Not this time.', answerWas: 'The answer was:', readPost: 'Read the full article →', comeBack: 'A new question lands here tomorrow. Keep your streak going!', done: 'You’ve answered today’s question.', share: 'Share my result', shared: 'Copied', note: 'Your streak is saved in this browser.', teaser: 'Answer questions about the articles you read, collect points and grow your weekly streak.', play: 'Play', shareText: 'Orbenio question of the day' , fromPost: 'FROM THE ARTICLE', bonusEyebrow: 'BONUS', bonusTitle: 'General knowledge', progress: 'Answered', rules: 'Right answer 10 points, wrong answer 3. Each question can be answered once. New articles bring new questions every day.', quizTitle: 'How well did you read this?', more: 'Open 5 more questions', batchDone: 'You finished 5 questions! Want to keep going?', allDone: 'You’ve answered every question for now. New articles bring new questions.', dayMax: 'That’s 30 questions today. A new round is waiting tomorrow!' },
    nav: { blog: 'Blog', videos: 'Videos', about: 'About', contact: 'Contact' },
    join: 'Join the newsletter',
    eyebrow: 'A NEW ARTICLE EVERY DAY',
    heroA: 'Learn ', heroB: 'something new', heroC: ' every day.',
    heroText: 'Architecture, history, cities and the “why is it like this?” questions behind everyday life. Short videos spark the curiosity; daily articles take it deeper.',
    readPosts: 'Read the articles', watch: 'Watch the videos',
    thisWeek: 'TODAY’S ARTICLE', readPost: 'Read the article →',
    blogTitle: 'Blog', blogSub: 'One topic a day, clear and sourced.', allPosts: 'All articles',
    minRead: 'MIN READ', minReadLong: 'min read',
    soon: 'A new article lands here every morning.',
    videosA: 'Watch first, ', videosB: 'then', videosC: ' read.',
    videosText: 'Short videos every day, one long YouTube video every week. In Turkish, English and Spanish.',
    newsA: 'Get new articles ', newsB: 'in your inbox', newsC: '.',
    newsText: 'Daily or weekly, your choice. No ads, unsubscribe any time.',
    emailLabel: 'Your email address', subscribe: 'Subscribe',
    aboutEyebrow: 'ABOUT', aboutA: 'orbis + bene: a ', aboutB: 'good', aboutC: ' cycle.',
    about1: 'Orbenio comes from the Latin “orbis” (cycle, world) and “bene” (good). We share knowledge that is genuinely useful, and earn both material and personal reward in return. A cycle of good.',
    about3: 'Orbenio was founded by Interior Architect Yaren Çolakkadıoğlu.', founderTitle: 'Interior Architect', orgDesc: 'Orbenio takes its name from the Latin orbis (cycle) and bene (good): a knowledge and design brand built on giving and receiving value. It was founded by Interior Architect Yaren Çolakkadıoğlu and shares useful articles, videos, digital products and one-to-one trainings on architecture, design, history and cities.', about2: 'The eye in our logo looks at every topic with the same question: “Why is it like this?” We try to tell even familiar stories from a different angle.',
    slogan: 'Learn something new every day.', slogan2: 'Join us on the journey of learning.',
    accounts: 'Accounts', site: 'Site',
    didYouKnow: 'DID YOU KNOW?',
    videoOf: 'THE VIDEO', watchVideo: 'Watch the video →',
    share: 'Share:', copyLink: 'Copy link', copied: 'Copied',
    sources: 'Sources', readMore: 'Read next',
    nextWeek: 'Get new articles ',
    metaDesc: 'Orbenio, founded by Interior Architect Yaren Çolakkadıoğlu, is a cycle of good (orbis + bene): a useful article and video every day on architecture, history and cities.',
    footerAbout: 'Orbenio is a cycle of good, orbis + bene, founded by Interior Architect Yaren Çolakkadıoğlu.', founderLink: 'Meet our founder →',
    founder: { title: 'Who is Interior Architect Yaren Çolakkadıoğlu?', eyebrow: 'FOUNDER OF ORBENIO', meta: 'Interior Architect Yaren Çolakkadıoğlu is the founder of Orbenio, where you\'ll find useful articles, videos and digital products on architecture, design and cities.',
      lead: 'Interior Architect Yaren Çolakkadıoğlu is the founder of Orbenio. She set it up as a cycle of good: sharing genuinely useful knowledge and receiving value in return.',
      nameTitle: 'Where does the name Orbenio come from?',
      name1: 'Orbenio comes from the Latin “orbis” (cycle, world) and “bene” (good): a cycle of good and of value. Share knowledge that helps people, and earn both material and personal reward in return.',
      name2: 'As an interior architect, Yaren saw how one small detail can change the way you see a whole space, and founded Orbenio to share that way of looking. The eye in the logo asks the same question of every topic: “Why is it like this?”',
      whatTitle: 'What you can find on Orbenio',
      what: { blog: ['Blog', 'a sourced, useful article every day on architecture, history, cities and everyday life'], videos: ['Videos', 'short knowledge videos in Turkish, English and Spanish'], shop: ['Shop', '2027 planners, agendas and printables designed with an interior architect’s eye'], edu: ['', ''], game: ['Knowledge game', 'a game where you score points answering questions about the articles you read'] },
      moreTitle: 'More', whyLink: 'Read “Hello, I’m Yaren. Why I founded Orbenio” →',
      knows: ['Interior architecture', 'Architectural history', 'Spatial design', 'AI training'] },
  },
  es: {
    htmlLang: 'es',
    freqLabel: '¿Con qué frecuencia?', freqDaily: 'Diario', freqDailyHint: 'El artículo del día cada mañana a las 9:00 (Estambul)', freqWeekly: 'Semanal', freqWeeklyHint: 'El resumen de la semana el domingo por la mañana',
    push: { btn: 'Recibir avisos de nuevos artículos', short: 'Avisos', on: 'Avisos activados ✓', or: 'O en lugar del correo:', denied: 'Los avisos están bloqueados. Puedes permitirlos para orbenio.agency en los ajustes del navegador.', ios: 'En iPhone, primero toca Compartir → Añadir a pantalla de inicio, abre la web desde allí y toca el botón.', unsupported: 'Este navegador no admite avisos.' },
    shop: { nav: 'Tienda', slug: 'tienda', eyebrow: 'LA TIENDA DE ORBENIO', hello: '¡Hola! Ya está aquí nuestra agenda para el nuevo año.', sub: 'Páginas sencillas y luminosas, diseñadas con la mirada de una arquitecta de interiores. Échales un vistazo y, si te gustan, puedes comprarlas en Etsy.', inside: '¿Qué incluye?', buy: 'Ver y comprar en Etsy', view: 'Ver en Etsy', more: 'Más productos de Orbenio', all: 'Todos los productos en Etsy →', note: 'Son productos digitales: tras la compra descargas los archivos PDF, no se envía nada. El pago y la descarga se hacen en Etsy.', soon: '', teaserTitle: 'Ya está aquí nuestra agenda 2027', teaserText: 'Descubre nuestro planificador 2027 y nuestros otros imprimibles.', teaserBtn: 'Ir a la tienda' },
    column: 'Columna', columnsTitle: 'Columnas', columnsSub: 'Cada semana, una persona real, desde su propia mirada.', writer: 'Escrito por', photo: 'Foto', inlineCta: '¿Quieres datos como este en tu correo cada semana?', inlineBtn: 'Únete al boletín',
    emailPh: 'tu@correo.com',
    newsOk: '¡Casi listo! Haz clic en el enlace de confirmación que te hemos enviado.',
    newsErr: 'Algo ha fallado, inténtalo de nuevo.',
    game: { nav: 'Juego', slug: 'juego', title: 'Juego del saber', eyebrow: 'LEE, RESPONDE, SUMA', sub: 'Responde las preguntas de cada artículo que leas. Cuanto más leas, más puntos sumas. Responde al menos una pregunta por semana para alargar tu racha.', weekly: 'Racha semanal', weeks: 'semanas', daily: 'Racha diaria', days: 'días', points: 'Puntos', thisWeek: 'Esta semana', dayNames: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'], correct: '¡Correcto!', wrong: 'Esta vez no.', answerWas: 'La respuesta era:', readPost: 'Lee el artículo completo →', comeBack: 'Mañana hay una pregunta nueva aquí. ¡No rompas tu racha!', done: 'Ya has respondido la pregunta de hoy.', share: 'Compartir mi resultado', shared: 'Copiado', note: 'Tu racha se guarda en este navegador.', teaser: 'Responde preguntas sobre los artículos que lees, suma puntos y alarga tu racha semanal.', play: 'Jugar', shareText: 'Orbenio, la pregunta del día' , fromPost: 'DEL ARTÍCULO', bonusEyebrow: 'EXTRA', bonusTitle: 'Cultura general', progress: 'Respondidas', rules: 'Respuesta correcta 10 puntos, incorrecta 3. Cada pregunta se responde una vez. Cada día llegan preguntas nuevas con los artículos.', quizTitle: '¿Qué tal has leído este artículo?', more: 'Abrir 5 preguntas más', batchDone: '¡Has terminado 5 preguntas! ¿Quieres seguir?', allDone: 'Por ahora has respondido todas las preguntas. Con los nuevos artículos llegan preguntas nuevas.', dayMax: 'Hoy ya has respondido 30 preguntas. ¡Mañana te espera una nueva ronda!' },
    nav: { blog: 'Blog', videos: 'Vídeos', about: 'Sobre nosotros', contact: 'Contacto' },
    join: 'Únete al boletín',
    eyebrow: 'UN ARTÍCULO NUEVO CADA DÍA',
    heroA: 'Aprende ', heroB: 'algo nuevo', heroC: ' cada día.',
    heroText: 'Arquitectura, historia, ciudades y las preguntas de “¿por qué es así?” detrás de la vida cotidiana. Los vídeos cortos despiertan la curiosidad; los artículos diarios la profundizan.',
    readPosts: 'Leer los artículos', watch: 'Ver los vídeos',
    thisWeek: 'EL ARTÍCULO DEL DÍA', readPost: 'Leer el artículo →',
    blogTitle: 'Blog', blogSub: 'Un tema al día, claro y con fuentes.', allPosts: 'Todos los artículos',
    minRead: 'MIN DE LECTURA', minReadLong: 'min de lectura',
    soon: 'Cada mañana llega aquí un artículo nuevo.',
    videosA: 'Primero mira, ', videosB: 'luego', videosC: ' lee.',
    videosText: 'Vídeos cortos cada día y un vídeo largo en YouTube cada semana. En turco, inglés y español.',
    newsA: 'Recibe los artículos nuevos ', newsB: 'en tu correo', newsC: '.',
    newsText: 'Diario o semanal, tú eliges. Sin anuncios, te das de baja cuando quieras.',
    emailLabel: 'Tu correo electrónico', subscribe: 'Suscribirme',
    aboutEyebrow: 'SOBRE NOSOTROS', aboutA: 'orbis + bene: un ciclo ', aboutB: 'del bien', aboutC: '.',
    about1: 'Orbenio viene del latín “orbis” (ciclo, mundo) y “bene” (bien). Compartimos conocimiento realmente útil y, a cambio, ganamos beneficio material y personal. Un ciclo del bien.',
    about3: 'Orbenio fue fundada por la Arquitecta de Interiores Yaren Çolakkadıoğlu.', founderTitle: 'Arquitecta de Interiores', orgDesc: 'Orbenio toma su nombre del latín orbis (ciclo) y bene (bien): una marca de conocimiento y diseño basada en dar y recibir valor. Fue fundada por la Arquitecta de Interiores Yaren Çolakkadıoğlu y comparte artículos, vídeos, productos digitales y formaciones personalizadas sobre arquitectura, diseño, historia y ciudades.', about2: 'El ojo de nuestro logo mira cada tema con la misma pregunta: “¿Por qué es así?” Intentamos contar incluso las historias conocidas desde otro ángulo.',
    slogan: 'Aprende algo nuevo cada día.', slogan2: 'Únete a nuestro viaje de aprendizaje.',
    accounts: 'Cuentas', site: 'Sitio',
    didYouKnow: '¿SABÍAS QUE…?',
    videoOf: 'EL VÍDEO', watchVideo: 'Ver el vídeo →',
    share: 'Compartir:', copyLink: 'Copiar enlace', copied: 'Copiado',
    sources: 'Fuentes', readMore: 'Sigue leyendo',
    nextWeek: 'Recibe los artículos nuevos ',
    metaDesc: 'Orbenio, fundada por la Arquitecta de Interiores Yaren Çolakkadıoğlu, es un ciclo del bien (orbis + bene): cada día un artículo y un vídeo útil sobre arquitectura, historia y ciudades.',
    footerAbout: 'Orbenio es un ciclo del bien, orbis + bene, fundado por la Arquitecta de Interiores Yaren Çolakkadıoğlu.', founderLink: 'Conoce a nuestra fundadora →',
    founder: { title: '¿Quién es la Arquitecta de Interiores Yaren Çolakkadıoğlu?', eyebrow: 'FUNDADORA DE ORBENIO', meta: 'La Arquitecta de Interiores Yaren Çolakkadıoğlu es la fundadora de Orbenio, donde encontrarás artículos, vídeos y productos digitales útiles sobre arquitectura y ciudades.',
      lead: 'La Arquitecta de Interiores Yaren Çolakkadıoğlu es la fundadora de Orbenio. La creó como un ciclo del bien: compartir conocimiento realmente útil y recibir valor a cambio.',
      nameTitle: '¿De dónde viene el nombre Orbenio?',
      name1: 'Orbenio nace del latín “orbis” (ciclo, mundo) y “bene” (bien): un ciclo del bien y del provecho. Compartir conocimiento que ayude a la gente y ganar, a cambio, beneficio material y personal.',
      name2: 'Como arquitecta de interiores, Yaren vio cómo un pequeño detalle puede cambiar la forma de mirar todo un espacio, y fundó Orbenio para compartir esa mirada. El ojo del logo hace la misma pregunta a cada tema: “¿Por qué es así?”',
      whatTitle: 'Qué encontrarás en Orbenio',
      what: { blog: ['Blog', 'cada día un artículo útil y con fuentes sobre arquitectura, historia, ciudades y vida cotidiana'], videos: ['Vídeos', 'vídeos cortos de conocimiento en turco, inglés y español'], shop: ['Tienda', 'agendas, planificadores 2027 e imprimibles diseñados con mirada de arquitecta de interiores'], edu: ['', ''], game: ['Juego del saber', 'un juego en el que sumas puntos respondiendo preguntas de los artículos que lees'] },
      moreTitle: 'Más', whyLink: 'Lee “Hola, soy Yaren. Por qué fundé Orbenio” →',
      knows: ['Arquitectura de interiores', 'Historia de la arquitectura', 'Diseño de espacios', 'Formación en IA'] },
  },
} as const;

// OneSignal web bildirimleri (App ID gizli değildir)
export const oneSignalAppId = '57b79b31-22fd-4740-a537-d0d9186de440';

export const colors = { sari: '#FFE135', mavi: '#4CC9FF', pembe: '#FF7AC0', lavanta: '#B79BFF' };

export function formatDate(d: Date, lang: Lang) {
  const loc = { tr: 'tr-TR', en: 'en-GB', es: 'es-ES' }[lang];
  return d.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
}

// Başlıktaki vurgu kelimesini turuncu yapmak için parçalar
export function splitAccent(text: string, accent?: string) {
  if (!accent || !text.includes(accent)) return [text, '', ''];
  const i = text.indexOf(accent);
  return [text.slice(0, i), accent, text.slice(i + accent.length)];
}
