// "Günün sorusu" havuzu. Her gün sıradaki soru gelir; liste bitince başa döner.
// Yeni soru eklemek için listenin SONUNA ekle (sıra değişirse geçmiş günlerin sorusu da değişir).
// a: doğru şıkkın sırası (0, 1, 2). post: ilgili yazının key değeri (isteğe bağlı).

type L = { tr: string; en: string; es: string };
export type Question = { q: L; o: [L, L, L]; a: 0 | 1 | 2; why: L; post?: string };

export const START_DATE = '2026-12-12'; // 1. sorunun günü

export const questions: Question[] = [
  {
    q: { tr: 'Antik Roma’da apartmanın en ucuz katı hangisiydi?', en: 'In ancient Rome, which floor of an apartment block was the cheapest?', es: 'En la antigua Roma, ¿qué planta de un bloque de pisos era la más barata?' },
    o: [
      { tr: 'Zemin kat', en: 'The ground floor', es: 'La planta baja' },
      { tr: 'Orta katlar', en: 'The middle floors', es: 'Las plantas intermedias' },
      { tr: 'En üst kat', en: 'The top floor', es: 'La última planta' },
    ],
    a: 2,
    why: { tr: 'Asansör ve yukarıya su yoktu, yangında kaçmak en zor oradaydı. Zenginler zemin katta otururdu.', en: 'There was no lift and no water upstairs, and escaping a fire was hardest at the top. The rich lived on the ground floor.', es: 'No había ascensor ni agua arriba, y escapar de un incendio era más difícil en lo alto. Los ricos vivían en la planta baja.' },
    post: 'roma-ust-kat',
  },
  {
    q: { tr: 'Uçak pencereleri neden oval yapılır?', en: 'Why are plane windows oval?', es: '¿Por qué las ventanas de los aviones son ovaladas?' },
    o: [
      { tr: 'Gerilimi köşede toplamamak için', en: 'So stress doesn’t gather in corners', es: 'Para que la tensión no se acumule en las esquinas' },
      { tr: 'Daha geniş manzara için', en: 'For a wider view', es: 'Para tener más vistas' },
      { tr: 'Üretimi daha ucuz olduğu için', en: 'Because they’re cheaper to make', es: 'Porque son más baratas de fabricar' },
    ],
    a: 0,
    why: { tr: 'Keskin köşe basınç gerilimini tek noktada toplar ve metal orada yorulup çatlar. Kavis yükü yayar.', en: 'A sharp corner concentrates pressure stress at one point, where the metal fatigues and cracks. A curve spreads the load.', es: 'Una esquina afilada concentra la tensión en un punto, donde el metal se fatiga y se agrieta. Una curva reparte la carga.' },
    post: 'ucak-pencereleri',
  },
  {
    q: { tr: 'Pisa Kulesi’nin yıkılmamasında hangi tesadüfün payı büyüktü?', en: 'Which accident of history helped save the Tower of Pisa?', es: '¿Qué casualidad ayudó a salvar la Torre de Pisa?' },
    o: [
      { tr: 'Bir depremin kuleyi düzeltmesi', en: 'An earthquake straightened it', es: 'Un terremoto la enderezó' },
      { tr: 'İnşaatın yaklaşık bir asır durması', en: 'Construction stopped for about a century', es: 'Las obras se pararon casi un siglo' },
      { tr: 'Kulenin taştan değil ahşaptan yapılması', en: 'It was built of wood, not stone', es: 'Se construyó de madera, no de piedra' },
    ],
    a: 1,
    why: { tr: 'Savaşlar yüzünden verilen uzun arada toprak kulenin ağırlığıyla sıkıştı ve sağlamlaştı.', en: 'During the long pause caused by war, the soil compressed under the tower’s weight and grew stronger.', es: 'Durante la larga pausa por la guerra, el suelo se compactó bajo el peso de la torre y ganó firmeza.' },
    post: 'pisa-kulesi',
  },
  {
    q: { tr: 'Araştırmalara göre mağaza kalabalıklaşınca ne olur?', en: 'According to research, what happens when a store gets crowded?', es: 'Según los estudios, ¿qué pasa cuando una tienda se llena de gente?' },
    o: [
      { tr: 'İnsanlar ürüne daha düşük fiyat biçer', en: 'People value products at a lower price', es: 'La gente valora los productos a un precio menor' },
      { tr: 'Ürünler daha değerli görünür', en: 'Products look more valuable', es: 'Los productos parecen más valiosos' },
      { tr: 'Hiçbir şey değişmez', en: 'Nothing changes', es: 'No cambia nada' },
    ],
    a: 0,
    why: { tr: 'Kalabalık “burası herkesin yeri” mesajı verir; sakin ve boş mağaza ise ayrıcalık hissi yaratır.', en: 'A crowd says “this place is for everyone”; a calm, empty store feels exclusive.', es: 'La multitud dice «esto es para todos»; una tienda tranquila y vacía transmite exclusividad.' },
    post: 'luks-magazalar',
  },
  {
    q: { tr: 'Dünyanın ilk jet yolcu uçağı hangisiydi?', en: 'What was the world’s first jet airliner?', es: '¿Cuál fue el primer avión de pasajeros a reacción del mundo?' },
    o: [
      { tr: 'Boeing 707', en: 'Boeing 707', es: 'Boeing 707' },
      { tr: 'de Havilland Comet', en: 'de Havilland Comet', es: 'de Havilland Comet' },
      { tr: 'Concorde', en: 'Concorde', es: 'Concorde' },
    ],
    a: 1,
    why: { tr: 'Comet 1952’de hizmete girdi. Köşeli pencereleri, uçak tasarımını sonsuza dek değiştirdi.', en: 'The Comet entered service in 1952. Its square windows changed aircraft design forever.', es: 'El Comet entró en servicio en 1952. Sus ventanas cuadradas cambiaron para siempre el diseño de los aviones.' },
    post: 'ucak-pencereleri',
  },
  {
    q: { tr: 'Roma’da çok katlı kira binalarına ne denirdi?', en: 'What were Rome’s multi-storey rented blocks called?', es: '¿Cómo se llamaban los bloques de alquiler de varias plantas en Roma?' },
    o: [
      { tr: 'Villa', en: 'Villa', es: 'Villa' },
      { tr: 'Domus', en: 'Domus', es: 'Domus' },
      { tr: 'İnsula', en: 'Insula', es: 'Insula' },
    ],
    a: 2,
    why: { tr: 'Domus zenginlerin tek ailelik evi, villa kır eviydi. Sıradan Romalıların çoğu insulalarda yaşardı.', en: 'A domus was a wealthy family’s house and a villa a country estate. Most ordinary Romans lived in insulae.', es: 'La domus era la casa de una familia rica y la villa, una finca de campo. La mayoría de los romanos vivía en insulae.' },
    post: 'roma-ust-kat',
  },
  {
    q: { tr: 'Mühendisler 1990’larda Pisa Kulesi’nin eğikliğini nasıl azalttı?', en: 'How did engineers reduce the lean of the Tower of Pisa in the 1990s?', es: '¿Cómo redujeron los ingenieros la inclinación de la Torre de Pisa en los años 90?' },
    o: [
      { tr: 'Kuleyi halatlarla çektiler', en: 'They pulled it with cables', es: 'La tiraron con cables' },
      { tr: 'Kuzey tarafın altından biraz toprak aldılar', en: 'They removed a little soil from under the north side', es: 'Quitaron un poco de tierra bajo el lado norte' },
      { tr: 'Üst katları söküp yeniden yaptılar', en: 'They rebuilt the upper floors', es: 'Reconstruyeron los pisos superiores' },
    ],
    a: 1,
    why: { tr: 'Az miktarda toprak çekilince kule kendi ağırlığıyla yavaşça geri oturdu ve tepesi yaklaşık 40 cm geri geldi.', en: 'With a little soil removed, the tower slowly settled back under its own weight; the top moved back about 40 cm.', es: 'Al quitar un poco de tierra, la torre se asentó despacio con su propio peso; la parte superior retrocedió unos 40 cm.' },
    post: 'pisa-kulesi',
  },
  {
    q: { tr: 'Kemer, üstündeki yükü nasıl taşır?', en: 'How does an arch carry the load above it?', es: '¿Cómo soporta un arco la carga que tiene encima?' },
    o: [
      { tr: 'Kavisi boyunca iki yana dağıtarak', en: 'By spreading it along its curve to both sides', es: 'Repartiéndola a lo largo de su curva hacia los lados' },
      { tr: 'Tam ortasında toplayarak', en: 'By gathering it in the middle', es: 'Concentrándola en el centro' },
      { tr: 'Yükü tamamen yok ederek', en: 'By cancelling it out completely', es: 'Anulándola por completo' },
    ],
    a: 0,
    why: { tr: 'Düz lentoda yük ortada ve köşelerde toplanır. Kemer ise yükü kavis boyunca yanlara aktarır; Roma köprüleri bu yüzden ayakta.', en: 'With a flat lintel the load gathers in the middle and corners. An arch passes it sideways along the curve, which is why Roman bridges still stand.', es: 'Con un dintel plano la carga se acumula en el centro y las esquinas. El arco la lleva hacia los lados; por eso siguen en pie los puentes romanos.' },
    post: 'ucak-pencereleri',
  },
];

export function dayKey(d = new Date()) {
  // Europe/Istanbul tarihine göre YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
