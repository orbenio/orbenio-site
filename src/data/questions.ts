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
  {
    q: { tr: 'Roma’daki Pantheon’un kubbesi neden bugün bile rekor sayılır?', en: 'Why is the dome of Rome’s Pantheon still a record holder today?', es: '¿Por qué la cúpula del Panteón de Roma sigue siendo un récord hoy?' },
    o: [
      { tr: 'Dünyanın en büyük donatısız beton kubbesi', en: 'It is the world’s largest unreinforced concrete dome', es: 'Es la mayor cúpula de hormigón sin armar del mundo' },
      { tr: 'Tamamen altınla kaplı', en: 'It is fully covered in gold', es: 'Está totalmente cubierta de oro' },
      { tr: 'En yüksek kubbe o', en: 'It is the tallest dome', es: 'Es la cúpula más alta' },
    ],
    a: 0,
    why: { tr: 'Yaklaşık 1900 yıllık kubbe, içinde çelik olmayan betondan yapılmış en büyük kubbe olmayı sürdürüyor.', en: 'Nearly 1,900 years old, it is still the largest dome made of concrete with no steel inside.', es: 'Con casi 1.900 años, sigue siendo la mayor cúpula de hormigón sin acero en su interior.' },
  },
  {
    q: { tr: 'Eiffel Kulesi ilk yapıldığında nasıl planlanmıştı?', en: 'How was the Eiffel Tower originally planned?', es: '¿Cómo se planeó originalmente la Torre Eiffel?' },
    o: [
      { tr: 'Kalıcı bir kilise kulesi olarak', en: 'As a permanent church tower', es: 'Como el campanario permanente de una iglesia' },
      { tr: 'Geçici bir fuar yapısı olarak', en: 'As a temporary fair structure', es: 'Como una estructura temporal para una feria' },
      { tr: 'Askeri gözetleme kulesi olarak', en: 'As a military watchtower', es: 'Como una torre de vigilancia militar' },
    ],
    a: 1,
    why: { tr: '1889 Paris Dünya Fuarı için yapıldı ve 20 yıllığına izin verilmişti. Radyo anteni olarak işe yarayınca yıkılmadı.', en: 'It was built for the 1889 Paris World’s Fair with a 20-year permit. It survived because it proved useful as a radio antenna.', es: 'Se construyó para la Exposición Universal de París de 1889 con un permiso de 20 años. Se salvó porque resultó útil como antena de radio.' },
    post: 'eiffel-gecici',
  },
  {
    q: { tr: 'Ayasofya’nın bugünkü yapısı kaç yılda tamamlandı?', en: 'How long did it take to build today’s Hagia Sophia?', es: '¿Cuánto se tardó en construir la actual Santa Sofía?' },
    o: [
      { tr: 'Yaklaşık 5 yılda', en: 'About 5 years', es: 'Unos 5 años' },
      { tr: 'Yaklaşık 50 yılda', en: 'About 50 years', es: 'Unos 50 años' },
      { tr: 'Yaklaşık 150 yılda', en: 'About 150 years', es: 'Unos 150 años' },
    ],
    a: 0,
    why: { tr: '532’de başlayan yapı 537’de açıldı. Dev kubbe için bu, şaşırtıcı derecede kısa bir süre.', en: 'Work began in 532 and it opened in 537, astonishingly fast for such a huge dome.', es: 'Las obras empezaron en 532 y se inauguró en 537, una rapidez asombrosa para una cúpula tan enorme.' },
  },
  {
    q: { tr: 'Çin Seddi Ay’dan çıplak gözle görülebilir mi?', en: 'Can the Great Wall of China be seen from the Moon with the naked eye?', es: '¿Se puede ver la Gran Muralla China desde la Luna a simple vista?' },
    o: [
      { tr: 'Evet, kolayca', en: 'Yes, easily', es: 'Sí, fácilmente' },
      { tr: 'Sadece gece', en: 'Only at night', es: 'Solo de noche' },
      { tr: 'Hayır, bu bir efsane', en: 'No, it’s a myth', es: 'No, es un mito' },
    ],
    a: 2,
    why: { tr: 'Duvar çok uzun ama dar ve çevresiyle aynı renkte. Ay’dan görmek mümkün değil.', en: 'The wall is very long but narrow and the same colour as its surroundings. It can’t be seen from the Moon.', es: 'La muralla es muy larga pero estrecha y del mismo color que su entorno. No se ve desde la Luna.' },
  },
  {
    q: { tr: 'Londra’daki “Big Ben” aslında neyin adıdır?', en: 'What does the name “Big Ben” in London actually refer to?', es: '¿A qué se refiere realmente el nombre «Big Ben» en Londres?' },
    o: [
      { tr: 'Saat kulesinin kendisi', en: 'The clock tower itself', es: 'La propia torre del reloj' },
      { tr: 'Kulenin içindeki büyük çan', en: 'The great bell inside the tower', es: 'La gran campana de la torre' },
      { tr: 'Parlamento binası', en: 'The Parliament building', es: 'El edificio del Parlamento' },
    ],
    a: 1,
    why: { tr: 'Big Ben büyük çanın adı. Kulenin resmî adı 2012’den beri Elizabeth Kulesi.', en: 'Big Ben is the name of the great bell. The tower has officially been called the Elizabeth Tower since 2012.', es: 'Big Ben es el nombre de la gran campana. La torre se llama oficialmente Torre Elizabeth desde 2012.' },
  },
  {
    q: { tr: 'Özgürlük Heykeli neden yeşil?', en: 'Why is the Statue of Liberty green?', es: '¿Por qué la Estatua de la Libertad es verde?' },
    o: [
      { tr: 'Bakır yüzeyi zamanla oksitlendi', en: 'Its copper skin oxidised over time', es: 'Su piel de cobre se oxidó con el tiempo' },
      { tr: 'Yeşile boyandı', en: 'It was painted green', es: 'La pintaron de verde' },
      { tr: 'Yosun kapladı', en: 'It is covered in moss', es: 'Está cubierta de musgo' },
    ],
    a: 0,
    why: { tr: 'Heykel ilk yapıldığında bakır rengindeydi. Havayla tepkimeye giren bakır, onu koruyan yeşil bir pas tabakası oluşturdu.', en: 'When it was new it was copper-coloured. The copper reacted with the air and formed a green protective patina.', es: 'Al principio tenía color cobre. El cobre reaccionó con el aire y formó una pátina verde protectora.' },
  },
  {
    q: { tr: 'Mimar Sinan hangi eserine “ustalık eserim” demiştir?', en: 'Which building did Mimar Sinan call his “masterpiece”?', es: '¿Qué edificio llamó Mimar Sinan su «obra maestra»?' },
    o: [
      { tr: 'Şehzade Camii', en: 'Şehzade Mosque', es: 'Mezquita Şehzade' },
      { tr: 'Süleymaniye Camii', en: 'Süleymaniye Mosque', es: 'Mezquita de Süleymaniye' },
      { tr: 'Selimiye Camii', en: 'Selimiye Mosque', es: 'Mezquita Selimiye' },
    ],
    a: 2,
    why: { tr: 'Sinan, Şehzade’yi çıraklık, Süleymaniye’yi kalfalık, Edirne’deki Selimiye’yi ustalık eseri olarak anar.', en: 'Sinan called Şehzade his apprentice work, Süleymaniye his journeyman work and Selimiye in Edirne his masterpiece.', es: 'Sinan llamó a Şehzade su obra de aprendiz, a Süleymaniye su obra de oficial y a Selimiye, en Edirne, su obra maestra.' },
  },
  {
    q: { tr: 'Gotik katedrallerdeki “uçan payandalar” ne işe yarar?', en: 'What do “flying buttresses” do on Gothic cathedrals?', es: '¿Para qué sirven los «arbotantes» de las catedrales góticas?' },
    o: [
      { tr: 'Duvarları dışa iten yükü dışarıdan karşılar', en: 'They take the outward push of the walls from outside', es: 'Reciben desde fuera el empuje de los muros' },
      { tr: 'Yağmur suyunu toplar', en: 'They collect rainwater', es: 'Recogen el agua de lluvia' },
      { tr: 'Sadece süs içindir', en: 'They are only decoration', es: 'Son solo decoración' },
    ],
    a: 0,
    why: { tr: 'Tonozların ağırlığını dışarıdaki payandalara aktarınca duvarlar incelir ve dev vitray pencerelere yer açılır.', en: 'By carrying the vaults’ load to outside supports, the walls could be thinner and hold huge stained-glass windows.', es: 'Al llevar el peso de las bóvedas a apoyos exteriores, los muros pudieron ser más finos y tener enormes vidrieras.' },
  },
  {
    q: { tr: 'Venedik’in binaları neyin üzerinde duruyor?', en: 'What are Venice’s buildings standing on?', es: '¿Sobre qué se apoyan los edificios de Venecia?' },
    o: [
      { tr: 'Yüzen platformların', en: 'Floating platforms', es: 'Plataformas flotantes' },
      { tr: 'Çamura çakılmış ahşap kazıkların', en: 'Wooden piles driven into the mud', es: 'Pilotes de madera clavados en el fango' },
      { tr: 'Çelik ayakların', en: 'Steel legs', es: 'Patas de acero' },
    ],
    a: 1,
    why: { tr: 'Su altında, oksijensiz çamurun içindeki ahşap kazıklar çürümeden yüzyıllardır yükü taşıyor.', en: 'Underwater, in oxygen-poor mud, the wooden piles have carried the load for centuries without rotting.', es: 'Bajo el agua, en un fango pobre en oxígeno, los pilotes de madera llevan siglos soportando la carga sin pudrirse.' },
    post: 'venedik-kazik',
  },
  {
    q: { tr: 'Kolezyum’un asıl adı neydi?', en: 'What was the Colosseum’s original name?', es: '¿Cuál era el nombre original del Coliseo?' },
    o: [
      { tr: 'Flavius Amfitiyatrosu', en: 'The Flavian Amphitheatre', es: 'El Anfiteatro Flavio' },
      { tr: 'Büyük Sirk', en: 'The Great Circus', es: 'El Gran Circo' },
      { tr: 'Sezar Arenası', en: 'Caesar’s Arena', es: 'La Arena de César' },
    ],
    a: 0,
    why: { tr: 'Flavius hanedanı tarafından yaptırıldı. “Kolezyum” adının yakınındaki dev Nero heykelinden geldiği düşünülür.', en: 'It was built by the Flavian dynasty. The name “Colosseum” is thought to come from a giant statue of Nero nearby.', es: 'Lo construyó la dinastía Flavia. Se cree que el nombre «Coliseo» viene de una estatua gigante de Nerón cercana.' },
  },
  {
    q: { tr: 'San Francisco’daki Golden Gate Köprüsü’nün renginin adı nedir?', en: 'What is the name of the Golden Gate Bridge’s colour?', es: '¿Cómo se llama el color del puente Golden Gate?' },
    o: [
      { tr: 'Altın sarısı', en: 'Golden yellow', es: 'Amarillo dorado' },
      { tr: 'Uluslararası Turuncu', en: 'International Orange', es: 'Naranja Internacional' },
      { tr: 'Pas kırmızısı', en: 'Rust red', es: 'Rojo óxido' },
    ],
    a: 1,
    why: { tr: 'Adı “altın” olsa da köprü turuncudur. Bu renk siste görünür kalsın ve çevreyle uyum sağlasın diye seçildi.', en: 'Despite its name, the bridge is orange, chosen to stay visible in fog and blend with the landscape.', es: 'Pese a su nombre, el puente es naranja, elegido para verse en la niebla y armonizar con el paisaje.' },
  },
  {
    q: { tr: 'Barselona’daki Sagrada Família’nın mimarı kimdir?', en: 'Who is the architect of the Sagrada Família in Barcelona?', es: '¿Quién es el arquitecto de la Sagrada Família de Barcelona?' },
    o: [
      { tr: 'Antoni Gaudí', en: 'Antoni Gaudí', es: 'Antoni Gaudí' },
      { tr: 'Le Corbusier', en: 'Le Corbusier', es: 'Le Corbusier' },
      { tr: 'Santiago Calatrava', en: 'Santiago Calatrava', es: 'Santiago Calatrava' },
    ],
    a: 0,
    why: { tr: 'Gaudí 1883’te projeyi devraldı ve hayatının son yıllarını ona adadı. Yapım bugün hâlâ sürüyor.', en: 'Gaudí took over the project in 1883 and devoted his last years to it. Construction is still going on today.', es: 'Gaudí asumió el proyecto en 1883 y le dedicó sus últimos años. Las obras siguen hoy en marcha.' },
  },
  {
    q: { tr: 'Şelalenin üstüne kurulmuş ünlü “Fallingwater” evinin mimarı kimdir?', en: 'Who designed the famous “Fallingwater” house built over a waterfall?', es: '¿Quién diseñó la famosa casa «Fallingwater», construida sobre una cascada?' },
    o: [
      { tr: 'Mies van der Rohe', en: 'Mies van der Rohe', es: 'Mies van der Rohe' },
      { tr: 'Frank Lloyd Wright', en: 'Frank Lloyd Wright', es: 'Frank Lloyd Wright' },
      { tr: 'Zaha Hadid', en: 'Zaha Hadid', es: 'Zaha Hadid' },
    ],
    a: 1,
    why: { tr: 'Wright, evi şelaleye bakacak şekilde değil, doğrudan şelalenin üstüne yerleştirdi. Ev doğanın bir parçası gibi durur.', en: 'Wright placed the house right on top of the waterfall instead of facing it, so it feels part of nature.', es: 'Wright puso la casa justo encima de la cascada en lugar de frente a ella, así parece parte de la naturaleza.' },
  },
  {
    q: { tr: 'Şanlıurfa’daki Göbekli Tepe hakkında hangisi doğru?', en: 'Which is true about Göbekli Tepe in Şanlıurfa, Türkiye?', es: '¿Qué es cierto sobre Göbekli Tepe, en Şanlıurfa (Turquía)?' },
    o: [
      { tr: 'Bir Roma kalesidir', en: 'It is a Roman fort', es: 'Es un fuerte romano' },
      { tr: 'Stonehenge’den binlerce yıl daha eskidir', en: 'It is thousands of years older than Stonehenge', es: 'Es miles de años más antiguo que Stonehenge' },
      { tr: 'Ortaçağ’da yapılmıştır', en: 'It was built in the Middle Ages', es: 'Se construyó en la Edad Media' },
    ],
    a: 1,
    why: { tr: 'Yaklaşık 11.000 yıllık bu dikili taşlar, tarımdan bile önce yapılmış anıtsal yapılardır.', en: 'Around 11,000 years old, its standing stones are monumental structures built even before farming.', es: 'Con unos 11.000 años, sus piedras son estructuras monumentales levantadas incluso antes de la agricultura.' },
  },
  {
    q: { tr: 'Kapadokya’daki Derinkuyu nedir?', en: 'What is Derinkuyu in Cappadocia?', es: '¿Qué es Derinkuyu, en Capadocia?' },
    o: [
      { tr: 'Bir peri bacası', en: 'A fairy chimney', es: 'Una chimenea de hadas' },
      { tr: 'Çok katlı bir yeraltı şehri', en: 'A multi-level underground city', es: 'Una ciudad subterránea de varios niveles' },
      { tr: 'Bir krater gölü', en: 'A crater lake', es: 'Un lago de cráter' },
    ],
    a: 1,
    why: { tr: 'Yumuşak volkanik kayaya oyulmuş şehirde havalandırma bacaları, ahırlar ve kayan taş kapılar bulunur. Binlerce kişi saklanabiliyordu.', en: 'Carved into soft volcanic rock, it has ventilation shafts, stables and rolling stone doors, and could shelter thousands.', es: 'Excavada en roca volcánica blanda, tiene conductos de ventilación, establos y puertas de piedra rodantes, y podía albergar a miles.' },
    post: 'derinkuyu',
  },
  {
    q: { tr: 'Geleneksel Japon evlerinde oda büyüklüğü neyle ölçülür?', en: 'In traditional Japanese homes, what is room size measured in?', es: 'En las casas japonesas tradicionales, ¿con qué se mide el tamaño de una habitación?' },
    o: [
      { tr: 'Tatami hasırı sayısıyla', en: 'The number of tatami mats', es: 'El número de esteras de tatami' },
      { tr: 'Pencere sayısıyla', en: 'The number of windows', es: 'El número de ventanas' },
      { tr: 'Kapı sayısıyla', en: 'The number of doors', es: 'El número de puertas' },
    ],
    a: 0,
    why: { tr: 'Bir oda “6 tatami” ya da “8 tatami” diye tanımlanır. Bugün bile emlak ilanlarında bu ölçü kullanılır.', en: 'A room is described as “6 tatami” or “8 tatami”. Property listings still use this measure today.', es: 'Una habitación se describe como de «6 tatamis» u «8 tatamis». Los anuncios inmobiliarios aún usan esta medida.' },
    post: 'japon-evleri',
  },
  {
    q: { tr: 'Londra’da Leinster Gardens 23–24 numaralı evlerin sırrı nedir?', en: 'What is the secret of 23–24 Leinster Gardens in London?', es: '¿Cuál es el secreto de los números 23–24 de Leinster Gardens, en Londres?' },
    o: [
      { tr: 'Kraliyet ailesine ait gizli bir sığınak', en: 'A secret royal shelter', es: 'Un refugio secreto de la realeza' },
      { tr: 'Arkası boş, metroyu gizleyen sahte bir cephe', en: 'A fake façade hiding the Underground', es: 'Una fachada falsa que oculta el metro' },
      { tr: 'Londra’nın en eski evleri', en: 'London’s oldest houses', es: 'Las casas más antiguas de Londres' },
    ],
    a: 1,
    why: { tr: 'Pencereleri boyanmış bu cephenin arkasında, buharlı trenlerin dumanını çıkarmak için açılmış bir metro hattı var.', en: 'Behind this façade with painted windows is an open stretch of Underground line, built to let steam trains vent smoke.', es: 'Tras esta fachada de ventanas pintadas hay un tramo abierto de metro, hecho para que los trenes de vapor soltaran el humo.' },
    post: 'sahte-cepheler',
  },
  {
    q: { tr: 'Roma betonunu bu kadar dayanıklı yapan malzemelerden biri nedir?', en: 'Which ingredient helped make Roman concrete so durable?', es: '¿Qué ingrediente ayudó a que el hormigón romano fuera tan duradero?' },
    o: [
      { tr: 'Volkanik kül', en: 'Volcanic ash', es: 'Ceniza volcánica' },
      { tr: 'Çelik lif', en: 'Steel fibres', es: 'Fibras de acero' },
      { tr: 'Plastik', en: 'Plastic', es: 'Plástico' },
    ],
    a: 0,
    why: { tr: 'Pozzuoli çevresinden gelen volkanik kül, kireçle tepkimeye girerek özellikle deniz suyunda çok sağlam bir yapı oluşturur.', en: 'Volcanic ash from around Pozzuoli reacts with lime to form a very strong material, especially in seawater.', es: 'La ceniza volcánica de la zona de Pozzuoli reacciona con la cal y forma un material muy resistente, sobre todo en agua de mar.' },
  },
  {
    q: { tr: 'Mısır’daki Büyük Piramit hakkında hangisi doğru?', en: 'Which is true about the Great Pyramid of Giza?', es: '¿Qué es cierto sobre la Gran Pirámide de Guiza?' },
    o: [
      { tr: 'Binlerce yıl dünyanın en yüksek yapısıydı', en: 'It was the world’s tallest structure for thousands of years', es: 'Fue la estructura más alta del mundo durante miles de años' },
      { tr: 'Romalılar tarafından yapıldı', en: 'The Romans built it', es: 'La construyeron los romanos' },
      { tr: 'İçi tamamen boştur', en: 'It is completely hollow', es: 'Está completamente hueca' },
    ],
    a: 0,
    why: { tr: 'Yaklaşık 3.800 yıl boyunca insan yapımı en yüksek yapı olarak kaldı; bu unvanı bir Orta Çağ katedrali aldı.', en: 'It remained the tallest human-made structure for about 3,800 years, until a medieval cathedral took the title.', es: 'Fue la estructura humana más alta durante unos 3.800 años, hasta que una catedral medieval le quitó el título.' },
  },
  {
    q: { tr: 'Floransa Katedrali’nin dev kubbesini kim tasarladı?', en: 'Who designed the huge dome of Florence Cathedral?', es: '¿Quién diseñó la enorme cúpula de la catedral de Florencia?' },
    o: [
      { tr: 'Michelangelo', en: 'Michelangelo', es: 'Miguel Ángel' },
      { tr: 'Filippo Brunelleschi', en: 'Filippo Brunelleschi', es: 'Filippo Brunelleschi' },
      { tr: 'Leonardo da Vinci', en: 'Leonardo da Vinci', es: 'Leonardo da Vinci' },
    ],
    a: 1,
    why: { tr: 'Brunelleschi, kubbeyi dev bir ahşap iskele kalıbı kurmadan, tuğlaları balıksırtı düzende örerek yükseltti.', en: 'Brunelleschi raised the dome without a full wooden centring frame, laying bricks in a herringbone pattern.', es: 'Brunelleschi levantó la cúpula sin una cimbra de madera completa, colocando los ladrillos en espiga.' },
  },
  {
    q: { tr: 'Tac Mahal ne amaçla yapıldı?', en: 'What was the Taj Mahal built as?', es: '¿Para qué se construyó el Taj Mahal?' },
    o: [
      { tr: 'Bir saray', en: 'A palace', es: 'Un palacio' },
      { tr: 'Bir anıt mezar', en: 'A mausoleum', es: 'Un mausoleo' },
      { tr: 'Bir kale', en: 'A fortress', es: 'Una fortaleza' },
    ],
    a: 1,
    why: { tr: 'Babür imparatoru Şah Cihan, onu eşi Mümtaz Mahal’in anısına bir anıt mezar olarak yaptırdı.', en: 'The Mughal emperor Shah Jahan built it as a mausoleum in memory of his wife Mumtaz Mahal.', es: 'El emperador mogol Shah Jahan lo construyó como mausoleo en memoria de su esposa Mumtaz Mahal.' },
  },
  {
    q: { tr: 'Pisa Kulesi aslında neyin parçası?', en: 'What is the Leaning Tower of Pisa actually part of?', es: '¿De qué forma parte realmente la Torre de Pisa?' },
    o: [
      { tr: 'Bir kalenin gözetleme kulesi', en: 'A castle’s watchtower', es: 'La torre de vigilancia de un castillo' },
      { tr: 'Katedralin çan kulesi', en: 'The cathedral’s bell tower', es: 'El campanario de la catedral' },
      { tr: 'Bir deniz feneri', en: 'A lighthouse', es: 'Un faro' },
    ],
    a: 1,
    why: { tr: 'Kule, Pisa Katedrali’nin ayrı duran çan kulesidir; yanında katedral ve vaftizhane bulunur.', en: 'The tower is the free-standing bell tower of Pisa Cathedral, next to the cathedral and the baptistery.', es: 'La torre es el campanario exento de la catedral de Pisa, junto a la catedral y el baptisterio.' },
    post: 'pisa-kulesi',
  },
  {
    q: { tr: 'Küçük bir odada ayna en iyi nereye konur?', en: 'Where does a mirror work best in a small room?', es: '¿Dónde funciona mejor un espejo en una habitación pequeña?' },
    o: [
      { tr: 'Pencerenin karşısına ya da yanına', en: 'Opposite or next to a window', es: 'Frente a una ventana o junto a ella' },
      { tr: 'Kapının arkasına', en: 'Behind the door', es: 'Detrás de la puerta' },
      { tr: 'Tavana', en: 'On the ceiling', es: 'En el techo' },
    ],
    a: 0,
    why: { tr: 'Pencereye bakan ayna gün ışığını odaya geri yansıtır ve manzarayı çoğaltır; oda daha ferah görünür.', en: 'A mirror facing a window bounces daylight back into the room and doubles the view, so the room feels more spacious.', es: 'Un espejo frente a una ventana devuelve la luz del día y duplica las vistas, así la habitación parece más amplia.' },
    post: 'kucuk-oda',
  },
  {
    q: { tr: 'Japonya’da ahşap evlerin vergi amortismanındaki yasal kullanım ömrü kaç yıldır?', en: 'In Japan, what is the legal useful life of a wooden house for tax depreciation?', es: 'En Japón, ¿cuál es la vida útil legal de una casa de madera a efectos fiscales?' },
    o: [
      { tr: '22 yıl', en: '22 years', es: '22 años' },
      { tr: '50 yıl', en: '50 years', es: '50 años' },
      { tr: '100 yıl', en: '100 years', es: '100 años' },
    ],
    a: 0,
    why: { tr: 'Bu süre evin yıkılacağı anlamına gelmez ama piyasa da binaların hızla değer kaybettiği bu bakışı benimsemiştir.', en: 'It doesn’t mean the house falls down, but the market largely shares this view that buildings lose value fast.', es: 'No significa que la casa se caiga, pero el mercado comparte en gran medida esta idea de que los edificios pierden valor rápido.' },
    post: 'japon-evleri',
  },
  {
    q: { tr: 'Süleymaniye Camii’nde kandillerin isi nerede toplanıyordu?', en: 'Where was the lamp soot collected in the Süleymaniye Mosque?', es: '¿Dónde se recogía el hollín de las lámparas en la mezquita de Süleymaniye?' },
    o: [
      { tr: 'Minarelerin tepesinde', en: 'At the top of the minarets', es: 'En lo alto de los minaretes' },
      { tr: 'Ana giriş kapısının üstündeki bir odada', en: 'In a room above the main entrance', es: 'En una sala sobre la entrada principal' },
      { tr: 'Avludaki şadırvanda', en: 'In the courtyard fountain', es: 'En la fuente del patio' },
    ],
    a: 1,
    why: { tr: 'Hava akımı isi giriş kapısının üstündeki odaya taşıyordu; duvarlar temiz kalıyordu.', en: 'The air current carried the soot into the room above the entrance, keeping the walls clean.', es: 'La corriente de aire llevaba el hollín a la sala sobre la entrada y los muros seguían limpios.' },
    post: 'suleymaniye-is',
  },
  {
    q: { tr: 'Süleymaniye’de toplanan is neye dönüştürülüyordu?', en: 'What was the soot collected at Süleymaniye turned into?', es: '¿En qué se convertía el hollín recogido en Süleymaniye?' },
    o: [
      { tr: 'Boyaya', en: 'Wall paint', es: 'Pintura de pared' },
      { tr: 'Gübreye', en: 'Fertiliser', es: 'Abono' },
      { tr: 'Mürekkebe', en: 'Ink', es: 'Tinta' },
    ],
    a: 2,
    why: { tr: 'İs, zamk ve suyla karıştırılınca hat ve kitap yazımında kullanılan siyah mürekkep elde edilir.', en: 'Mixed with gum and water, soot makes the black ink used for calligraphy and books.', es: 'Mezclado con goma y agua, el hollín da la tinta negra de la caligrafía y los libros.' },
    post: 'suleymaniye-is',
  },
  {
    q: { tr: 'Amsterdam’daki bazı kanal evleri neden bilerek öne eğik yapıldı?', en: 'Why were some Amsterdam canal houses built leaning forward on purpose?', es: '¿Por qué algunas casas de los canales de Ámsterdam se construyeron inclinadas a propósito?' },
    o: [
      { tr: 'Kancayla çekilen eşyalar cepheye çarpmasın diye', en: 'So goods hoisted with the hook wouldn’t hit the facade', es: 'Para que lo que se subía con el gancho no chocara con la fachada' },
      { tr: 'Yağmur suyu kanala aksın diye', en: 'So rainwater would run into the canal', es: 'Para que la lluvia cayera al canal' },
      { tr: 'Daha az vergi ödemek için', en: 'To pay less tax', es: 'Para pagar menos impuestos' },
    ],
    a: 0,
    why: { tr: 'Eğim sayesinde çatıdaki kancayla çekilen yük, duvardan ve camlardan uzakta yükselir.', en: 'Thanks to the lean, loads pulled up by the roof hook rise clear of the wall and windows.', es: 'Gracias a la inclinación, la carga sube lejos del muro y de los cristales.' },
    post: 'amsterdam-egik',
  },
  {
    q: { tr: 'İngiltere’de pencere vergisi hangi yıl kaldırıldı?', en: 'In what year was the window tax repealed in England?', es: '¿En qué año se abolió el impuesto sobre las ventanas en Inglaterra?' },
    o: [
      { tr: '1696', en: '1696', es: '1696' },
      { tr: '1926', en: '1926', es: '1926' },
      { tr: '1851', en: '1851', es: '1851' },
    ],
    a: 2,
    why: { tr: '1696’da başlayan vergi, ışıksızlığın sağlığa zararını anlatan doktorların baskısıyla 1851’de kaldırıldı.', en: 'Introduced in 1696, it was repealed in 1851 after doctors argued that lack of light harmed health.', es: 'Creado en 1696, se abolió en 1851 tras la presión de los médicos sobre los daños de la falta de luz.' },
    post: 'pencere-vergisi',
  },
  {
    q: { tr: '"Gün ışığında soygun" deyiminin pencere vergisinden geldiği doğru mu?', en: 'Is it true that "daylight robbery" comes from the window tax?', es: '¿Es cierto que "daylight robbery" viene del impuesto sobre las ventanas?' },
    o: [
      { tr: 'Evet, kesin olarak biliniyor', en: 'Yes, it’s well documented', es: 'Sí, está bien documentado' },
      { tr: 'Bunu destekleyen bir kanıt yok', en: 'There’s no evidence for it', es: 'No hay pruebas de ello' },
      { tr: 'Deyim Fransızcadan geliyor', en: 'It comes from French', es: 'Viene del francés' },
    ],
    a: 1,
    why: { tr: 'Bu açıklama çok yaygın ama bilimsel bir dayanağı bulunmuyor.', en: 'The story is popular, but no scholarly source supports it.', es: 'La historia es muy popular, pero ninguna fuente académica la respalda.' },
    post: 'pencere-vergisi',
  },
  {
    q: { tr: 'Taipei 101’in tepesindeki dev küre ne kadar ağır?', en: 'How heavy is the giant sphere at the top of Taipei 101?', es: '¿Cuánto pesa la enorme esfera de lo alto del Taipei 101?' },
    o: [
      { tr: '660 ton', en: '660 tonnes', es: '660 toneladas' },
      { tr: '66 ton', en: '66 tonnes', es: '66 toneladas' },
      { tr: '6.600 ton', en: '6,600 tonnes', es: '6.600 toneladas' },
    ],
    a: 0,
    why: { tr: '660 tonluk sarkaç, dünyanın en büyük ayarlı kütle sönümleyicisi olarak Guinness rekoru sahibi.', en: 'The 660-tonne pendulum holds the Guinness record for the largest tuned mass damper.', es: 'El péndulo de 660 toneladas tiene el récord Guinness al mayor amortiguador de masa sintonizado.' },
    post: 'taipei-sarkac',
  },
  {
    q: { tr: 'Roma betonundaki beyaz kireç taneleri ne işe yarıyor?', en: 'What do the white lime lumps in Roman concrete do?', es: '¿Para qué sirven los grumos blancos de cal del hormigón romano?' },
    o: [
      { tr: 'Betonu daha beyaz gösteriyor', en: 'They make the concrete look whiter', es: 'Hacen que el hormigón parezca más blanco' },
      { tr: 'Çatlaklara su girince çözünüp onları dolduruyor', en: 'They dissolve and fill cracks when water gets in', es: 'Se disuelven y rellenan las grietas cuando entra agua' },
      { tr: 'Hiçbir işe yaramıyor, karıştırma hatası', en: 'Nothing, they’re a mixing mistake', es: 'Nada, son un error de mezcla' },
    ],
    a: 1,
    why: { tr: 'MIT’nin 2023 çalışmasına göre bu taneler betona kendini onarma özelliği veriyor.', en: 'According to MIT’s 2023 study, these lumps give the concrete its self-healing ability.', es: 'Según el estudio del MIT de 2023, estos grumos dan al hormigón su capacidad de autorrepararse.' },
    post: 'roma-betonu',
  },
  {
    q: { tr: 'İngilizcedeki "kiosk" kelimesi hangi yapıdan geliyor?', en: 'Which building does the English word "kiosk" come from?', es: '¿De qué edificio viene la palabra "quiosco"?' },
    o: [
      { tr: 'Roma tapınağından', en: 'A Roman temple', es: 'De un templo romano' },
      { tr: 'Japon çay evinden', en: 'A Japanese tea house', es: 'De una casa de té japonesa' },
      { tr: 'Osmanlı bahçe köşkünden', en: 'The Ottoman garden pavilion (köşk)', es: 'Del pabellón de jardín otomano (köşk)' },
    ],
    a: 2,
    why: { tr: 'Farsça kökenli köşk kelimesi Türkçeden İtalyanca ve Fransızcaya, oradan da İngilizceye geçti.', en: 'The Persian-rooted word köşk passed from Turkish into Italian and French, then into English.', es: 'La palabra köşk, de origen persa, pasó del turco al italiano y al francés, y de ahí a otros idiomas.' },
    post: 'kiosk-kosk',
  },
  {
    q: { tr: 'Pisa Kulesi depremlerde neden yıkılmadı?', en: 'Why hasn’t the Leaning Tower of Pisa collapsed in earthquakes?', es: '¿Por qué la Torre de Pisa no se ha caído con los terremotos?' },
    o: [
      { tr: 'İçinde çelik bir iskelet var', en: 'It has a steel frame inside', es: 'Tiene una estructura de acero dentro' },
      { tr: 'Yumuşak toprak sayesinde depremle aynı ritimde sallanmıyor', en: 'Thanks to the soft soil it doesn’t shake in step with the quake', es: 'Gracias al suelo blando no vibra al ritmo del terremoto' },
      { tr: 'Bölgede hiç deprem olmadı', en: 'There have been no earthquakes there', es: 'Nunca ha habido terremotos allí' },
    ],
    a: 1,
    why: { tr: '2018’deki çalışmaya göre kuleyi eğen yumuşak toprak, depremde onu koruyan şey oluyor.', en: 'A 2018 study found the same soft soil that tilts the tower protects it in earthquakes.', es: 'Un estudio de 2018 halló que el mismo suelo blando que la inclina la protege en los terremotos.' },
    post: 'pisa-kulesi',
  },
];

export function dayKey(d = new Date()) {
  // Europe/Istanbul tarihine göre YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
