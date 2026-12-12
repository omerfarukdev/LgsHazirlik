// Deneme 4 (Aylık deneme, 14 Eylül 2026 - 15 Ocak 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Veri analizi + üslü ifadeler 1 (M.8.4.1.1), Olasılık + cebirsel ifadeler 1 (M.8.5.1.5), Cebirsel ifadeler + çarpanlar ve katlar 1 (M.8.2.1.3), Olasılık + veri analizi + EKOK 1 (M.8.5.1.5)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-4"] = window.LGS_DENEME["deneme-4"] || []).push(
{
  id: "dn4-mat-01",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.1",
  zorluk: 3,
  soru: "Bir matbaadaki K ve L baskı makinelerinin mart, nisan, mayıs ve haziran aylarında bastığı broşür sayıları aşağıdaki çizgi grafiğinde bin adet cinsinden gösterilmiştir.\nBu matbaada basılan her broşür için 8 · 10^{-3} kg kâğıt kullanılmaktadır. Matbaa sorumlusu, iki makinenin bastığı broşür sayıları arasındaki farkın en fazla olduğu ayı inceleyecektir.\n**Buna göre bu ayda iki makinenin bastığı broşürlerin tamamı için kullanılan kâğıdın kütlesinin kilogram cinsinden bilimsel gösterimi aşağıdakilerden hangisidir?**",
  gorsel: `<svg viewBox="0 0 560 365" role="img" aria-label="Çizgi grafiği: K ve L makinelerinin mart, nisan, mayıs ve haziran aylarında bastığı broşür sayıları, bin adet"><text x="280" y="20" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Grafik: K ve L Makinelerinin Bastığı Broşür Sayıları</text><text x="12" y="50" font-size="14" fill="currentColor">Broşür sayısı (bin adet)</text><line x1="286" y1="45" x2="322" y2="45" stroke="var(--vurgu)" stroke-width="3"/><circle cx="304" cy="45" r="5.5" fill="var(--vurgu)"/><text x="330" y="50" font-size="14" fill="currentColor">K makinesi</text><line x1="420" y1="45" x2="456" y2="45" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="8 5"/><rect x="431.5" y="38.5" width="13" height="13" fill="var(--vurgu2)"/><text x="464" y="50" font-size="14" fill="currentColor">L makinesi</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.3"><line x1="64" y1="295" x2="540" y2="295"/><line x1="64" y1="270" x2="540" y2="270"/><line x1="64" y1="245" x2="540" y2="245"/><line x1="64" y1="220" x2="540" y2="220"/><line x1="64" y1="195" x2="540" y2="195"/><line x1="64" y1="170" x2="540" y2="170"/><line x1="64" y1="145" x2="540" y2="145"/><line x1="64" y1="120" x2="540" y2="120"/><line x1="64" y1="95" x2="540" y2="95"/><line x1="64" y1="70" x2="540" y2="70"/></g><g stroke="currentColor" stroke-width="1" opacity="0.15"><line x1="130" y1="70" x2="130" y2="320"/><line x1="250" y1="70" x2="250" y2="320"/><line x1="370" y1="70" x2="370" y2="320"/><line x1="490" y1="70" x2="490" y2="320"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="56" y="325">0</text><text x="56" y="300">5</text><text x="56" y="275">10</text><text x="56" y="250">15</text><text x="56" y="225">20</text><text x="56" y="200">25</text><text x="56" y="175">30</text><text x="56" y="150">35</text><text x="56" y="125">40</text><text x="56" y="100">45</text><text x="56" y="75">50</text></g><line x1="64" y1="320" x2="540" y2="320" stroke="currentColor" stroke-width="2"/><line x1="64" y1="60" x2="64" y2="320" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="130" y="342">Mart</text><text x="250" y="342">Nisan</text><text x="370" y="342">Mayıs</text><text x="490" y="342">Haziran</text></g><polyline points="130,145 250,120 370,195 490,70" fill="none" stroke="var(--vurgu)" stroke-width="3"/><polyline points="130,220 250,145 370,95 490,120" fill="none" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="8 5"/><rect x="123.5" y="213.5" width="13" height="13" fill="var(--vurgu2)"/><rect x="243.5" y="138.5" width="13" height="13" fill="var(--vurgu2)"/><rect x="363.5" y="88.5" width="13" height="13" fill="var(--vurgu2)"/><rect x="483.5" y="113.5" width="13" height="13" fill="var(--vurgu2)"/><circle cx="130" cy="145" r="5.5" fill="var(--vurgu)"/><circle cx="250" cy="120" r="5.5" fill="var(--vurgu)"/><circle cx="370" cy="195" r="5.5" fill="var(--vurgu)"/><circle cx="490" cy="70" r="5.5" fill="var(--vurgu)"/></svg>`,
  secenekler: ["7,2 · 10^{2}", "5,6 · 10^{2}", "7,2 · 10^{1}", "5,6 · 10^{1}"],
  dogru: 1,
  hatalar: [
    "Farkın en fazla olduğu ay yerine toplam baskının en fazla olduğu ay (haziran, 90 bin adet) alındı. Haziranda iki makinenin farkı yalnızca 10 bin adettir; fark en fazla mayıstadır.",
    null,
    "İki hata birlikte: farkın değil toplam baskının en fazla olduğu ay (haziran) alındı; 72 · 10^{1} bilimsel gösterime çevrilirken de üs artırılmadı.",
    "Doğru ay bulundu ama bilimsel gösterime çevirirken üs artırılmadı: 56 · 10^{1} sayısında virgül bir basamak sola kayınca üs 1 artar ve 5,6 · 10^{2} olur."
  ],
  aciklama: `Bilimsel gösterim, bir sayının a · 10^{n} biçiminde yazılmasıdır; burada a sayısı 1 ya da 1'den büyük, 10'dan küçük olmalıdır.
Adım 1: Grafikten her ayın değerlerini oku ve farkları bul (bin adet). Mart: 35 − 20 = 15. Nisan: 40 − 35 = 5. Mayıs: 45 − 25 = 20. Haziran: 50 − 40 = 10. Fark en fazla mayıs ayındadır.
Adım 2: Mayısta iki makinenin bastığı toplam broşür 25 + 45 = 70 bin adettir. "Bin" 10^{3} demektir: 70 · 10^{3} = 7 · 10^{4} broşür.
Adım 3: Kâğıdın kütlesini bul. Sayıları kendi arasında çarp, üsleri topla: 7 · 10^{4} · 8 · 10^{-3} = 56 · 10^{1} kg (çünkü 4 + (−3) = 1).
Adım 4: Bilimsel gösterime çevir. 56 sayısı 10'dan büyük olduğu için virgülü bir basamak sola kaydır ve üssü 1 artır: 56 · 10^{1} = 5,6 · 10^{2} kg.
Sağlama: 70 000 · 0,008 = 560 ve 5,6 · 10^{2} = 560.
Sık yapılan hata: "Farkın en fazla olduğu ay" yerine çizgilerin en yüksekte olduğu ayı almak. Fark için iki çizginin birbirine uzaklığına bakmalısın.
Cevap B.`
},
{
  id: "dn4-mat-02",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 3,
  soru: "Bir okulun yıl sonu gösterisinde kırmızı tişörtlü öğrenciler, n sıra ve her sırada n öğrenci olacak biçimde kare düzeninde dizilmiştir (n bir pozitif tam sayıdır). Daha sonra gösteriye beyaz tişörtlü öğrenciler katılmış ve düzen, aşağıdaki şekilde gösterildiği gibi (n + 2) sıra ve her sırada (n + 3) öğrenci olan bir dikdörtgene tamamlanmıştır.\nGösterinin sonunda bu öğrencilerden biri rastgele seçilerek sahneye çağrılacaktır.\n**Buna göre seçilen öğrencinin beyaz tişörtlü olma olasılığını veren cebirsel ifade aşağıdakilerden hangisidir?**",
  gorsel: `<svg viewBox="0 0 560 300" role="img" aria-label="Öğrencilerin son dizilişi: n sıra ve her sırada n öğrenciden oluşan kırmızı tişörtlü kare düzen, beyaz tişörtlü öğrencilerle n artı 2 sıra ve her sırada n artı 3 öğrenci olan dikdörtgene tamamlanmıştır"><rect x="170" y="66" width="240" height="216" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="170" y="66" width="168" height="168" fill="var(--vurgu)" fill-opacity="0.25" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="170" y1="52" x2="410" y2="52"/><line x1="170" y1="46" x2="170" y2="58"/><line x1="338" y1="46" x2="338" y2="58"/><line x1="410" y1="46" x2="410" y2="58"/><line x1="154" y1="66" x2="154" y2="282"/><line x1="148" y1="66" x2="160" y2="66"/><line x1="148" y1="234" x2="160" y2="234"/><line x1="148" y1="282" x2="160" y2="282"/></g><text x="254" y="38" font-size="15" fill="currentColor" text-anchor="middle">n öğrenci</text><text x="374" y="38" font-size="15" fill="currentColor" text-anchor="middle">3 öğrenci</text><text x="142" y="155" font-size="15" fill="currentColor" text-anchor="end">n sıra</text><text x="142" y="263" font-size="15" fill="currentColor" text-anchor="end">2 sıra</text><text x="254" y="146" font-size="15" fill="currentColor" text-anchor="middle">Kırmızı tişörtlü</text><text x="254" y="166" font-size="15" fill="currentColor" text-anchor="middle">öğrenciler</text><text x="290" y="263" font-size="15" fill="currentColor" text-anchor="middle">Beyaz tişörtlü öğrenciler</text></svg>`,
  secenekler: ["[[6|n^{2} + 6]]", "[[5n + 6|n^{2}]]", "[[5n + 12|n^{2} + 5n + 6]]", "[[5n + 6|n^{2} + 5n + 6]]"],
  dogru: 3,
  hatalar: [
    "Çarpım eksik yapıldı: (n + 2) · (n + 3) = n^{2} + 6 sanıldı; yalnızca ilk terimler ile son terimler çarpıldı, 3n ve 2n terimleri unutuldu. Bu yüzden beyaz tişörtlüler 6, bütün öğrenciler n^{2} + 6 kişi bulundu.",
    "Olası durum sayısı yanlış alındı: beyaz tişörtlülerin sayısı, baştaki n^{2} öğrenciye bölündü. Seçim son düzendeki bütün öğrenciler, yani (n + 2) · (n + 3) kişi arasından yapılır.",
    "Köşedeki öğrenciler iki kez sayıldı: alttaki 2 sıra için 2 · (n + 3), sağdaki bölüm için 3 · (n + 2) alınıp toplandı. Sağ alt köşedeki 2 · 3 = 6 öğrenci iki bölümde de sayıldığı için 5n + 12 çıktı; doğrusu 5n + 6'dır.",
    null
  ],
  aciklama: `Bir olayın olma olasılığı, istenen durumların sayısının bütün olası durumların sayısına bölümüdür. İki cebirsel ifade çarpılırken birinci ifadenin her terimi, ikinci ifadenin her terimiyle çarpılır ve benzer terimler toplanır.
Adım 1: Kırmızı tişörtlü öğrenci sayısını yaz: n sıra, her sırada n öğrenci olduğundan n · n = n^{2}.
Adım 2: Son düzendeki bütün öğrencilerin sayısını bul: (n + 2) · (n + 3) = n · n + n · 3 + 2 · n + 2 · 3 = n^{2} + 3n + 2n + 6 = n^{2} + 5n + 6.
Adım 3: Beyaz tişörtlü öğrenci sayısı, bu ikisinin farkıdır: (n^{2} + 5n + 6) − n^{2} = 5n + 6.
Adım 4: Olasılık, beyaz tişörtlülerin sayısının bütün öğrencilerin sayısına bölümüdür: [[5n + 6|n^{2} + 5n + 6]].
Sağlama: n = 2 al. Önce 2 · 2 = 4 kırmızı tişörtlü öğrenci vardır. Son düzen 4 sıra ve her sırada 5 öğrenci, yani 4 · 5 = 20 kişidir; beyaz tişörtlüler 20 − 4 = 16 kişidir. İfadede n yerine 2 yazınca [[5 · 2 + 6|4 + 10 + 6]] = [[16|20]] çıkar.
Sık yapılan hata: (n + 2) · (n + 3) çarpımını n^{2} + 6 diye yazıp ortadaki 3n ve 2n terimlerini unutmak.
Cevap D.`
},
{
  id: "dn4-mat-03",
  ders: "matematik",
  konu: "cebirsel-ifadeler",
  kazanim: "M.8.2.1.3",
  zorluk: 4,
  soru: "Bir belediye, kare biçimli bir meydanın zeminini kenar uzunluğu 1 m olan kare biçimli beton plakalarla kaplamıştır. Meydanın içinde, kenarları meydanın kenarlarına paralel olan kare biçimli bir süs havuzu vardır; havuzun bulunduğu yere plaka döşenmemiştir.\nMeydanın kenar uzunluğu a metre, havuzun kenar uzunluğu b metredir; a ve b birer pozitif tam sayıdır. Plakalar kesilmeden kullanılmış ve meydanın havuz dışında kalan zemininin tamamı tam 144 plakayla kaplanmıştır.\n**Buna göre meydanın kenar uzunluğu olan a kaç farklı değer alabilir?**",
  gorsel: `<svg viewBox="0 0 560 325" role="img" aria-label="Kenar uzunluğu a metre olan kare biçimli meydan ve içinde kenar uzunluğu b metre olan kare biçimli süs havuzu"><rect x="160" y="30" width="240" height="240" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="262" y="104" width="100" height="100" fill="var(--vurgu)" fill-opacity="0.3" stroke="currentColor" stroke-width="2"/><text x="312" y="150" font-size="14" fill="currentColor" text-anchor="middle">Süs</text><text x="312" y="168" font-size="14" fill="currentColor" text-anchor="middle">havuzu</text><text x="174" y="54" font-size="15" fill="currentColor">Meydan</text><g stroke="currentColor" stroke-width="1.5"><line x1="160" y1="286" x2="400" y2="286"/><line x1="160" y1="280" x2="160" y2="292"/><line x1="400" y1="280" x2="400" y2="292"/><line x1="262" y1="92" x2="362" y2="92"/><line x1="262" y1="86" x2="262" y2="98"/><line x1="362" y1="86" x2="362" y2="98"/></g><text x="280" y="308" font-size="15" fill="currentColor" text-anchor="middle">a m</text><text x="312" y="82" font-size="15" fill="currentColor" text-anchor="middle">b m</text></svg>`,
  secenekler: ["4", "5", "7", "8"],
  dogru: 0,
  hatalar: [
    null,
    "Sınır durumu gözden kaçtı: 12 · 12 çifti de sayıldı. Bu çiftte a = 12 ve b = 0 olur; yani meydanda havuz yoktur. Oysa b pozitif bir tam sayıdır.",
    "12 · 12 çifti elendi ama öteki çiftler denetlenmedi: 1 · 144, 3 · 48 ve 9 · 16 çiftlerinde iki çarpanın toplamı tek sayıdır, bu yüzden a tam sayı çıkmaz.",
    "144'ün bütün çarpan çiftleri sayıldı. Oysa 1 · 144, 3 · 48 ve 9 · 16 çiftlerinde a tam sayı çıkmaz (örneğin 1 · 144 için a = 72,5 olur); 12 · 12 çiftinde ise b = 0 olur."
  ],
  aciklama: `İki kare farkı özdeşliği: a^{2} − b^{2} = (a − b) · (a + b).
Adım 1: Her plaka 1 m² yer kaplar. Plaka döşenen zeminin alanı, meydanın alanından havuzun alanı çıkarılarak bulunur: a^{2} − b^{2} = 144.
Adım 2: Özdeşliği uygula: (a − b) · (a + b) = 144. Demek ki a − b ile a + b, çarpımları 144 olan iki pozitif tam sayıdır.
Adım 3: 144'ün çarpan çiftlerini yaz: 1 · 144, 2 · 72, 3 · 48, 4 · 36, 6 · 24, 8 · 18, 9 · 16, 12 · 12. Her çiftte küçük çarpan a − b, büyük çarpan a + b olur.
Adım 4: İki çarpanın toplamı (a − b) + (a + b) = 2a, farkı (a + b) − (a − b) = 2b eder. Yani toplamın yarısı a'yı, farkın yarısı b'yi verir. 1 + 144 = 145, 3 + 48 = 51 ve 9 + 16 = 25 tek sayıdır; bu çiftlerde a tam sayı çıkmaz.
Adım 5: Kalan çiftleri dene. 2 · 72 için a = 37, b = 35. 4 · 36 için a = 20, b = 16. 6 · 24 için a = 15, b = 9. 8 · 18 için a = 13, b = 5. 12 · 12 için a = 12, b = 0 çıkar; havuzun kenarı 0 olamayacağından bu çift de elenir.
Adım 6: a'nın alabileceği değerler 13, 15, 20 ve 37'dir; yani 4 farklı değer vardır.
Sağlama: 13^{2} − 5^{2} = 169 − 25 = 144 ve 20^{2} − 16^{2} = 400 − 256 = 144.
Sık yapılan hata: Çarpan çiftlerinin hepsini saymak. Her çiftte a ile b'nin pozitif tam sayı çıkıp çıkmadığına bakmalısın.
Cevap A.`
},
{
  id: "dn4-mat-04",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 4,
  soru: "Zehra, bir dil öğrenme uygulamasında kelime kartlarından oluşan bir deste hazırlamıştır. Her kart yalnızca bir konuya aittir ve destedeki kartların konulara göre dağılımı aşağıdaki daire grafiğinde gösterilmiştir. Destedeki kart sayısı 150'den azdır.\nZehra daha sonra desteye meslekler konusundan 20 yeni kart eklemiştir. Uygulama her açılışta destedeki kartlardan birini rastgele göstermektedir.\n**Buna göre ekleme yapıldıktan sonra açılışta gösterilen kartın meslekler konusundan olma olasılığı en az kaçtır?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="Daire grafiği: Destedeki kartların konulara göre dağılımı. Yiyecekler 150 derece, hayvanlar 90 derece, meslekler 72 derece, renkler 48 derece"><text x="280" y="22" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Grafik: Destedeki Kartların Konulara Göre Dağılımı</text><path d="M280 182 L280 70 A112 112 0 0 1 336 278.99 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M280 182 L336 278.99 A112 112 0 0 1 183.01 238 Z" fill="var(--vurgu)" fill-opacity="0.22" stroke="currentColor" stroke-width="1.5"/><path d="M280 182 L183.01 238 A112 112 0 0 1 196.77 107.06 Z" fill="var(--vurgu2)" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><path d="M280 182 L196.77 107.06 A112 112 0 0 1 280 70 Z" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/><text x="347.07" y="169.03" font-size="15" fill="currentColor" text-anchor="middle">150°</text><text x="402.25" y="154.24" font-size="15" fill="currentColor" font-weight="bold" text-anchor="start">Yiyecekler</text><text x="262.03" y="254.07" font-size="15" fill="currentColor" text-anchor="middle">90°</text><text x="247.24" y="318.25" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Hayvanlar</text><text x="210.94" y="179.74" font-size="15" fill="currentColor" text-anchor="middle">72°</text><text x="154.13" y="173.77" font-size="15" fill="currentColor" font-weight="bold" text-anchor="end">Meslekler</text><text x="251.76" y="123.56" font-size="15" fill="currentColor" text-anchor="middle">48°</text><text x="228.52" y="64.38" font-size="15" fill="currentColor" font-weight="bold" text-anchor="end">Renkler</text></svg>`,
  secenekler: ["[[2|5]]", "[[11|30]]", "[[11|35]]", "[[1|5]]"],
  dogru: 2,
  hatalar: [
    "Yalnızca en küçük ortak kat düşünüldü: deste 60 kart sayılıp [[32|80]] = [[2|5]] bulundu. Oysa 150'den az olan 120 de olabilir; deste 120 kartken olasılık daha küçük çıkar.",
    "Deste 120 kart alındı ama eklenen kartlar yalnızca meslek kartlarına sayıldı, toplama eklenmedi: [[44|120]] = [[11|30]]. Ekleme yapılınca destedeki kart sayısı da 140 olur.",
    null,
    "Eklenen 20 kart hesaba katılmadı; grafikteki oran ([[72|360]] = [[1|5]]) cevap sanıldı. Bu, ekleme yapılmadan önceki olasılıktır."
  ],
  aciklama: `Daire grafiğinde bir dilimin bütüne oranı, merkez açısının 360°'ye oranıdır. Bir olayın olma olasılığı ise istenen durumların sayısının bütün olası durumların sayısına bölümüdür.
Adım 1: Dilimleri kesre çevir. Yiyecekler: [[150|360]] = [[5|12]]. Hayvanlar: [[90|360]] = [[1|4]]. Meslekler: [[72|360]] = [[1|5]]. Renkler: [[48|360]] = [[2|15]].
Adım 2: Her konudaki kart sayısı doğal sayı olmalıdır; bu yüzden ilk destedeki kart sayısı 12'nin, 4'ün, 5'in ve 15'in ortak katıdır. EKOK(12, 4, 5, 15) = 60 olduğundan bu sayı 60'ın bir katıdır. 60'ın 150'den küçük katları 60 ve 120'dir; yani iki durum vardır.
Adım 3: Deste 60 kartsa meslek kartları 60 · [[1|5]] = 12 tanedir. 20 kart eklenince meslek kartları 32, deste 80 kart olur. Olasılık: [[32|80]] = [[2|5]].
Adım 4: Deste 120 kartsa meslek kartları 120 · [[1|5]] = 24 tanedir. 20 kart eklenince meslek kartları 44, deste 140 kart olur. Olasılık: [[44|140]] = [[11|35]].
Adım 5: İki olasılığı karşılaştır. Paydaları eşitle: [[2|5]] = [[14|35]]. [[11|35]], [[14|35]]'ten küçüktür; olasılık en az [[11|35]] olur.
Sağlama: Aynı 20 kart büyük desteye eklenince oranı daha az değiştirir; bu yüzden küçük olasılığın 120 kartlık destede çıkması beklenen sonuçtur.
Sık yapılan hata: EKOK'u bulunca destede tam 60 kart olduğunu sanmak. Soru "150'den az" dediği için 60'ın öteki katlarına da bakmalısın.
Cevap C.`
}
);
