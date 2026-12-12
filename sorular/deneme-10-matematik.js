// Deneme 10 (Aylık deneme, 14 Eylül 2026 - 23 Nisan 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Eşitsizlikler + veri analizi 1 (M.8.2.3.3), Üçgenler + olasılık 1 (M.8.3.1.2), Üçgenler + kareköklü ifadeler 1 (M.8.3.1.3), Doğrusal denklemler (eğim) + üçgenler + eşitsizlik 1 (M.8.2.2.6)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-10"] = window.LGS_DENEME["deneme-10"] || []).push(
{
  id: "dn10-mat-01",
  ders: "matematik",
  konu: "esitsizlikler",
  kazanim: "M.8.2.3.3",
  zorluk: 3,
  soru: "Bir kürek kulübünün dört haftalık yaz kampına katılan Ada ile Bora'nın ilk üç haftada kürek çektikleri mesafeler aşağıdaki sütun grafiğinde gösterilmiştir.\nAda, kampın 4. haftasında toplam 14 km kürek çekmiştir. Bora ise 4. haftada 5 antrenmana katılacak ve antrenmanların her birinde, kilometre cinsinden aynı tam sayı kadar mesafe çekecektir. Bora, kampın sonunda dört haftalık toplam mesafesinin Ada'nınkinden fazla olmasını istemektedir.\n**Buna göre Bora, 4. haftadaki antrenmanların her birinde en az kaç kilometre kürek çekmelidir?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="Sütun grafiği: Ada ile Bora'nın ilk üç haftada kürek çektikleri mesafeler, kilometre cinsinden"><text x="20" y="52" font-size="14" fill="currentColor">Mesafe (km)</text><rect x="330" y="16" width="18" height="18" fill="var(--vurgu)"/><text x="354" y="30" font-size="15" fill="currentColor">Ada</text><rect x="440" y="16" width="18" height="18" fill="var(--vurgu2)"/><text x="464" y="30" font-size="15" fill="currentColor">Bora</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35"><line x1="80" y1="273" x2="540" y2="273"/><line x1="80" y1="251" x2="540" y2="251"/><line x1="80" y1="229" x2="540" y2="229"/><line x1="80" y1="207" x2="540" y2="207"/><line x1="80" y1="185" x2="540" y2="185"/><line x1="80" y1="163" x2="540" y2="163"/><line x1="80" y1="141" x2="540" y2="141"/><line x1="80" y1="119" x2="540" y2="119"/><line x1="80" y1="97" x2="540" y2="97"/><line x1="80" y1="75" x2="540" y2="75"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="72" y="300">0</text><text x="72" y="278">2</text><text x="72" y="256">4</text><text x="72" y="234">6</text><text x="72" y="212">8</text><text x="72" y="190">10</text><text x="72" y="168">12</text><text x="72" y="146">14</text><text x="72" y="124">16</text><text x="72" y="102">18</text><text x="72" y="80">20</text></g><rect x="112" y="163" width="44" height="132" fill="var(--vurgu)"/><rect x="164" y="207" width="44" height="88" fill="var(--vurgu2)"/><rect x="262" y="97" width="44" height="198" fill="var(--vurgu)"/><rect x="314" y="163" width="44" height="132" fill="var(--vurgu2)"/><rect x="412" y="119" width="44" height="176" fill="var(--vurgu)"/><rect x="464" y="185" width="44" height="110" fill="var(--vurgu2)"/><line x1="80" y1="295" x2="540" y2="295" stroke="currentColor" stroke-width="2"/><line x1="80" y1="62" x2="80" y2="295" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="160" y="320">1. hafta</text><text x="310" y="320">2. hafta</text><text x="460" y="320">3. hafta</text></g></svg>`,
  secenekler: ["31", "30", "7", "6"],
  dogru: 2,
  hatalar: [
    "Son adım atlandı: Bora'nın 4. haftada toplam en az kaç kilometre çekmesi gerektiği (31 km) cevap sanıldı. Soru bir antrenmandaki mesafeyi soruyor; bu mesafe 5 antrenmana eşit paylaştırılmalıydı.",
    "İki hata birden: aradaki 30 km'lik farkı kapatmak yeterli sanıldı ve bu mesafe 5 antrenmana bölünmedi. 30 km ile toplamlar yalnızca eşitlenir; ayrıca soru bir antrenmandaki mesafeyi soruyor.",
    null,
    "Sınır dâhil edildi: 5x > 30 yerine 5x ≥ 30 çözüldü. Bora her antrenmanda 6 km çekerse toplamı 60 km olur; Ada'nın toplamına eşitlenir ama onu geçmez."
  ],
  aciklama: `İki veri grubunu gösteren bir sütun grafiğinde önce her grubun değerlerini ayrı ayrı okuyup toplarsın. "Fazla olmak" eşitliği kabul etmez; bu yüzden eşitsizlik > işaretiyle kurulur.
Adım 1: Grafikten Ada'nın ilk üç haftasını oku: 12 + 18 + 16 = 46 km. 4. haftadaki 14 km ile Ada'nın toplamı 46 + 14 = 60 km olur.
Adım 2: Bora'nın ilk üç haftasını oku: 8 + 12 + 10 = 30 km.
Adım 3: Bora her antrenmanda x km çekerse 4. haftada 5x km çeker. Toplamının Ada'nınkinden fazla olması için 30 + 5x > 60 olmalıdır.
Adım 4: Eşitsizliği çöz: 5x > 30, yani x > 6.
Adım 5: x bir tam sayı olduğundan 6'dan büyük en küçük değer 7'dir.
Sağlama: x = 7 için Bora'nın toplamı 30 + 35 = 65 km olur ve 60'tan fazladır. x = 6 için toplam 60 km olur; Ada'nınkine eşittir, fazla değildir.
Sık yapılan hata: "Fazla" sözcüğünü "en az o kadar" gibi okuyup eşitliği de kabul etmek.
Cevap C.`
},
{
  id: "dn10-mat-02",
  ders: "matematik",
  konu: "ucgenler",
  kazanim: "M.8.3.1.2",
  zorluk: 3,
  soru: "Bir yapı oyuncağı setindeki çubuklar, uçlarındaki mıknatıslar sayesinde birbirine tutunmaktadır. Çubuklar yalnızca uçlarından birleştirilebilmekte, bükülememekte ve kesilememektedir.\nKerem, bu setten aldığı 9 cm ve 14 cm uzunluğundaki iki çubuğu masaya koymuştur. Üçüncü çubuğu ise setin torbasından, içine bakmadan rastgele çekecektir. Torbadaki çubukların uzunlukları ve sayıları aşağıda gösterilmiştir; her çubuğun çekilme şansı eşittir.\n**Buna göre Kerem'in, çektiği çubuk ile masadaki iki çubuğu uç uca birleştirerek bir üçgen oluşturabilme olasılığı kaçtır?**",
  gorsel: `<svg viewBox="0 0 560 320" role="img" aria-label="Masadaki çubuklar: 9 cm ve 14 cm. Torbadaki çubuklar: 5 cm'lik 2 adet, 8 cm'lik 3 adet, 14 cm'lik 4 adet, 20 cm'lik 2 adet, 23 cm'lik 5 adet, 25 cm'lik 4 adet."><text x="24" y="24" font-size="15" font-weight="bold" fill="currentColor">Masadaki çubuklar</text><rect x="24" y="36" width="108" height="10" rx="5" fill="var(--vurgu)"/><text x="144" y="46" font-size="15" fill="currentColor">9 cm</text><rect x="24" y="62" width="168" height="10" rx="5" fill="var(--vurgu)"/><text x="204" y="72" font-size="15" fill="currentColor">14 cm</text><line x1="24" y1="92" x2="536" y2="92" stroke="currentColor" stroke-width="1" opacity="0.4"/><text x="24" y="118" font-size="15" font-weight="bold" fill="currentColor">Torbadaki çubuklar</text><text x="350" y="118" font-size="15" font-weight="bold" fill="currentColor">Uzunluk</text><text x="450" y="118" font-size="15" font-weight="bold" fill="currentColor">Sayı</text><g fill="var(--vurgu2)"><rect x="24" y="136" width="60" height="10" rx="5"/><rect x="24" y="166" width="96" height="10" rx="5"/><rect x="24" y="196" width="168" height="10" rx="5"/><rect x="24" y="226" width="240" height="10" rx="5"/><rect x="24" y="256" width="276" height="10" rx="5"/><rect x="24" y="286" width="300" height="10" rx="5"/></g><g font-size="15" fill="currentColor"><text x="350" y="146">5 cm</text><text x="450" y="146">2 adet</text><text x="350" y="176">8 cm</text><text x="450" y="176">3 adet</text><text x="350" y="206">14 cm</text><text x="450" y="206">4 adet</text><text x="350" y="236">20 cm</text><text x="450" y="236">2 adet</text><text x="350" y="266">23 cm</text><text x="450" y="266">5 adet</text><text x="350" y="296">25 cm</text><text x="450" y="296">4 adet</text></g></svg>`,
  secenekler: ["[[9|20]]", "[[1|2]]", "[[11|20]]", "[[4|5]]"],
  dogru: 0,
  hatalar: [
    null,
    "Çubuklar yerine uzunluk çeşitleri sayıldı: 6 çeşit uzunluktan 3'ü uygun olduğu için [[3|6]] bulundu. Oysa her uzunluktan farklı sayıda çubuk var; olasılık çubuk sayılarıyla hesaplanır.",
    "Koşulun yarısı uygulandı: yalnızca toplam koşuluna bakılıp 23 cm'den kısa olan 11 çubuk uygun sayıldı. 5 cm'lik çubuklar fark koşulunu sağlamaz: 5 + 9 = 14 olduğundan üçgen oluşmaz.",
    "Sınırlar dâhil edildi: 5 cm'lik ve 23 cm'lik çubuklar da uygun sayıldı (16 çubuk). 5 + 9 = 14 ve 9 + 14 = 23 olduğundan bu çubuklarla üç çubuk aynı doğru üzerinde kalır, üçgen oluşmaz."
  ],
  aciklama: `Üçgen eşitsizliği: Bir üçgende her kenarın uzunluğu, diğer iki kenarın uzunlukları toplamından küçük, farkından büyüktür. Toplama ya da farka eşit olursa çubuklar aynı doğru üzerinde üst üste gelir, üçgen oluşmaz.
Adım 1: Masadaki çubuklar 9 cm ve 14 cm'dir. Üçüncü çubuğun uzunluğu c olsun: 14 − 9 < c < 14 + 9, yani 5 < c < 23.
Adım 2: Torbadaki uzunluklara bak: 5 cm uygun değil (sınırda), 8 cm uygun, 14 cm uygun, 20 cm uygun, 23 cm uygun değil (sınırda), 25 cm uygun değil.
Adım 3: Uygun çubukları say: 3 + 4 + 2 = 9 çubuk.
Adım 4: Torbadaki bütün çubukları say: 2 + 3 + 4 + 2 + 5 + 4 = 20 çubuk.
Adım 5: Her çubuğun çekilme şansı eşit olduğundan olasılık, uygun çubuk sayısının bütün çubukların sayısına oranıdır: [[9|20]].
Sağlama: 5 cm'lik çubukla 5 + 9 = 14 olur; iki kısa çubuk uç uca eklendiğinde ancak 14 cm'lik çubuğun boyuna ulaşır, köşe oluşmaz. 23 cm'lik çubukta da 9 + 14 = 23 olur ve aynı şey yaşanır.
Sık yapılan hata: Sınırdaki uzunlukları (5 cm ve 23 cm) uygun saymak.
Cevap A.`
},
{
  id: "dn10-mat-03",
  ders: "matematik",
  konu: "ucgenler",
  kazanim: "M.8.3.1.3",
  zorluk: 4,
  soru: "Bir okulun koridoruna, üçgen biçimli iki mantar pano [BD] kenarları çakışacak biçimde yan yana asılmış ve şekildeki ABCD dörtgeni elde edilmiştir. Panoların birleştiği [BD] kenarı boyunca, bu kenarla aynı uzunlukta alüminyum bir profil takılacaktır.\nŞekilde m(BAD) = 95°, m(BDC) = 100°, |AB| = 6√{5} dm ve |BC| = 9√{6} dm'dir. Takılacak profilin uzunluğu desimetre cinsinden bir tam sayıdır.\n**Buna göre profilin uzunluğu kaç farklı değer alabilir?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="ABCD dörtgeni BD doğru parçasıyla ABD ve BCD üçgenlerine ayrılmıştır. BAD açısı 95 derece, BDC açısı 100 derece, AB kenarı 6 kök 5 desimetre, BC kenarı 9 kök 6 desimetre."><polygon points="310.6,38.7 150,160 420,160" fill="var(--dolgu)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><polygon points="150,160 446,307.4 420,160" fill="var(--dolgu)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="150" y1="160" x2="420" y2="160" stroke="var(--vurgu)" stroke-width="4"/><path d="M293.1 52.0 A22 22 0 0 0 325.3 55.1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M398.0 160.0 A22 22 0 0 0 423.8 181.7" fill="none" stroke="currentColor" stroke-width="1.5"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="307" y="86">95°</text><text x="388" y="200">100°</text></g><g font-size="16" fill="currentColor"><text x="204" y="90" text-anchor="end">6√5 dm</text><text x="282" y="256" text-anchor="end">9√6 dm</text></g><g font-size="17" font-weight="bold" fill="currentColor" text-anchor="middle"><text x="311" y="28">A</text><text x="134" y="166">B</text><text x="455" y="330">C</text><text x="436" y="156">D</text></g><text x="24" y="330" font-size="14" fill="currentColor">Şekil ölçekli değildir.</text></svg>`,
  secenekler: ["8", "9", "10", "27"],
  dogru: 1,
  hatalar: [
    "Yaklaşık değer hatası: √{6} ≈ 2,4 alınıp 9√{6} ≈ 21,6 bulundu ve 22 dışarıda bırakıldı. Katsayıyı kök içine alırsan 9√{6} = √{486} olur; 22^{2} = 484 < 486 olduğundan 22 de uygundur.",
    null,
    "Alt sınır yanlış belirlendi: 13 de sayıldı. 6√{5} = √{180} sayısı 13'ten büyüktür (13^{2} = 169); 13 dm'lik [BD], [AB]'den kısa kalır. Oysa [BD], ABD üçgeninin en uzun kenarı olmalıdır.",
    "Kenar-açı ilişkisi yerine üçgen eşitsizliği kullanıldı: [AB], [BC] ve [BD] aynı üçgenin kenarları sanılıp 9√{6} − 6√{5} < |BD| < 9√{6} + 6√{5} yazıldı (9'dan 35'e 27 değer). Oysa [AB] ile [BC] farklı üçgenlerin kenarlarıdır."
  ],
  aciklama: `Bir üçgende büyük açının karşısında uzun kenar bulunur. Geniş açı (90°'den büyük açı) bir üçgenin en büyük açısıdır; çünkü öteki iki açının toplamı 90°'den küçük kalır. Bu yüzden geniş açının karşısındaki kenar, üçgenin en uzun kenarıdır.
Adım 1: ABD üçgeninde m(BAD) = 95° geniş açıdır ve karşısındaki kenar [BD]'dir. Öyleyse [BD] bu üçgenin en uzun kenarıdır: |BD| > |AB| = 6√{5}.
Adım 2: BCD üçgeninde m(BDC) = 100° geniş açıdır ve karşısındaki kenar [BC]'dir. Öyleyse [BC] bu üçgenin en uzun kenarıdır: |BD| < |BC| = 9√{6}.
Adım 3: Katsayıları kök içine al: 6√{5} = √{36 · 5} = √{180} ve 9√{6} = √{81 · 6} = √{486}. Yani √{180} < |BD| < √{486}. [AD] ve [CD] kenarlarının uzunlukları verilmediği için başka bir sınırlama yoktur.
Adım 4: 13^{2} = 169 ve 14^{2} = 196 olduğundan √{180}, 13 ile 14 arasındadır. 22^{2} = 484 ve 23^{2} = 529 olduğundan √{486}, 22 ile 23 arasındadır.
Adım 5: |BD| tam sayı olduğundan 14, 15, 16, 17, 18, 19, 20, 21 ve 22 değerlerini alabilir: 22 − 14 + 1 = 9 değer.
Sağlama: En küçük değer 14 için 14^{2} = 196 > 180, en büyük değer 22 için 22^{2} = 484 < 486; ikisi de aralığın içindedir. 13 ve 23 ise aralığın dışında kalır.
Sık yapılan hata: Köklü sayıyı yaklaşık değerle çarpmak. Sınıra yakın durumlarda katsayıyı kök içine alıp tam karelerle karşılaştır.
Cevap B.`
},
{
  id: "dn10-mat-04",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.6",
  zorluk: 4,
  soru: "Bir şenlik alanına kurulacak çadırın tepe örtüsü, önden bakıldığında şekildeki gibi ABC ikizkenar üçgeni biçimindedir; |AB| = |AC| ve |BC| = 7,2 m'dir. Örtünün A tepe noktası, [BC]'ye dik duran ayarlı bir direkle taşınmaktadır. Direğin örtünün içinde kalan [AH] bölümünün uzunluğu yalnızca 25 cm'nin tam katı olan değerlere (25 cm, 50 cm, 75 cm, …) ayarlanabilmektedir.\nKullanım kılavuzuna göre yağmur suyunun örtüde birikmemesi için [AB] ve [AC] yüzeylerinin eğimi en az [[1|3]], örtünün rüzgârdan zarar görmemesi için de en fazla [[5|8]] olmalıdır.\n**Buna göre [AH] bölümü, kılavuza uygun kaç farklı uzunluğa ayarlanabilir?**",
  gorsel: `<svg viewBox="0 0 560 290" role="img" aria-label="Çadırın önden görünüşü: ABC ikizkenar üçgeni, AB ile AC eşit, BC tabanı 7,2 metre. A tepe noktasından BC'ye dik inen direk BC'yi H noktasında kesiyor."><line x1="40" y1="262" x2="520" y2="262" stroke="currentColor" stroke-width="2"/><polygon points="280,70 80,170 480,170" fill="var(--dolgu)" stroke="none"/><line x1="80" y1="170" x2="480" y2="170" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="280" y1="70" x2="80" y2="170" stroke="currentColor" stroke-width="2.5"/><line x1="280" y1="70" x2="480" y2="170" stroke="currentColor" stroke-width="2.5"/><line x1="177.3" y1="114.6" x2="182.7" y2="125.4" stroke="currentColor" stroke-width="2"/><line x1="382.7" y1="114.6" x2="377.3" y2="125.4" stroke="currentColor" stroke-width="2"/><line x1="80" y1="170" x2="80" y2="262" stroke="currentColor" stroke-width="3"/><line x1="480" y1="170" x2="480" y2="262" stroke="currentColor" stroke-width="3"/><line x1="280" y1="170" x2="280" y2="262" stroke="currentColor" stroke-width="3"/><line x1="280" y1="70" x2="280" y2="170" stroke="var(--vurgu)" stroke-width="4"/><path d="M280 158 H292 V170" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="86" y1="215" x2="474" y2="215" stroke="currentColor" stroke-width="1.2"/><path d="M95 210 L86 215 L95 220 M465 210 L474 215 L465 220" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="380" y="207" font-size="16" fill="currentColor" text-anchor="middle">7,2 m</text><text x="292" y="248" font-size="14" fill="currentColor">ayarlı direk</text><g font-size="17" font-weight="bold" fill="currentColor" text-anchor="middle"><text x="280" y="58">A</text><text x="64" y="176">B</text><text x="497" y="176">C</text><text x="266" y="190">H</text></g></svg>`,
  secenekler: ["10", "9", "6", "5"],
  dogru: 3,
  hatalar: [
    "İki hata birden: yatay uzunluk olarak tabanın tamamı (720 cm) alındı ve bulunan 240 cm'lik alt sınır 25'in katı olmadığı için aşağıya, 225 cm'ye yuvarlandı; 225'ten 450'ye 10 değer sayıldı.",
    "Yatay uzunluk olarak tabanın tamamı alındı: |AH| : 720 oranıyla 240 ≤ |AH| ≤ 450 bulundu (250'den 450'ye 9 değer). Oysa bir yüzeyin yatay uzunluğu tabanın yarısıdır; çünkü ikizkenar üçgende tabana inen yükseklik tabanı ortalar.",
    "Alt sınır yanlış yuvarlandı: 120 cm 25'in katı olmadığı için 100 cm de sayıldı. 100 cm'de eğim [[100|360]] = [[5|18]] olur ve [[1|3]]'ten küçüktür; en küçük uygun uzunluk 125 cm'dir.",
    null
  ],
  aciklama: `Eğim, dikey uzunluğun yatay uzunluğa oranıdır. İkizkenar üçgende tepe köşesinden tabana indirilen yükseklik aynı zamanda kenarortaydır; yani tabanı iki eş parçaya böler.
Adım 1: [AH] ⟂ [BC] ve |AB| = |AC| olduğundan H, [BC]'nin orta noktasıdır: |BH| = |HC| = 7,2 : 2 = 3,6 m = 360 cm.
Adım 2: [AB] yüzeyinin dikey uzunluğu |AH|, yatay uzunluğu |BH| = 360 cm'dir. Yüzeyin eğimi |AH| : 360 olur; [AC] yüzeyi için de aynıdır.
Adım 3: Eğim en az [[1|3]] olmalı: |AH| : 360 ≥ [[1|3]], yani |AH| ≥ 120 cm.
Adım 4: Eğim en fazla [[5|8]] olmalı: |AH| : 360 ≤ [[5|8]], yani |AH| ≤ 225 cm.
Adım 5: 120'den küçük olmayan ve 225'i geçmeyen 25'in katları: 125, 150, 175, 200, 225. Beş farklı uzunluk vardır.
Sağlama: 125 cm'de eğim [[125|360]] = [[25|72]] olur; [[1|3]] = [[24|72]] olduğundan koşulu sağlar. 225 cm'de eğim [[225|360]] = [[5|8]] olur; "en fazla" sınırı dâhil ettiği için bu da uygundur.
Sık yapılan hata: Yatay uzunluk olarak tabanın tamamını (720 cm) almak. Her yüzey, tabanın yalnızca yarısı kadar yatay yol alır.
Cevap D.`
}
);
