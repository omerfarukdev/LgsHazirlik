// Deneme 8 (Aylık deneme, 14 Eylül 2026 - 26 Mart 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Olasılık + üslü ifadeler 1 (M.8.5.1.5), Çarpanlara ayırma + denklem 1 (M.8.2.1.4), Doğrusal ilişki: iki parçalı grafik 1 (M.8.2.2.5), Eğim + rasyonel katsayılı denklem 1 (M.8.2.2.6)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-8"] = window.LGS_DENEME["deneme-8"] || []).push(
{
  id: "dn8-mat-01",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 3,
  soru: "Bir okulun matematik şenliğinde, 8 eş dilime ayrılmış aşağıdaki çark kullanılmaktadır. Çarkın her diliminde bir üslü ifade yazılıdır. Oyuna 10 puanla başlayan bir öğrenci çarkı bir kez çevirir ve okun gösterdiği dilimdeki ifadenin değeri, öğrencinin puanına eklenir.\nÇark durduğunda ok dilimlerden birinin içini gösterir ve okun her dilimi gösterme şansı eşittir.\n**Buna göre çarkı çeviren bir öğrencinin puanının 10'dan az olma olasılığı kaçtır?**",
  gorsel: `<svg viewBox="0 0 560 325" role="img" aria-label="Sekiz eş dilimli çark; dilimlerde üslü ifadeler yazılı"><path d="M280 178 L228.3 53.3 A135 135 0 0 1 331.7 53.3 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><path d="M280 178 L331.7 53.3 A135 135 0 0 1 404.7 126.3 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M280 178 L404.7 126.3 A135 135 0 0 1 404.7 229.7 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><path d="M280 178 L404.7 229.7 A135 135 0 0 1 331.7 302.7 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M280 178 L331.7 302.7 A135 135 0 0 1 228.3 302.7 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><path d="M280 178 L228.3 302.7 A135 135 0 0 1 155.3 229.7 Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M280 178 L155.3 229.7 A135 135 0 0 1 155.3 126.3 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><path d="M280 178 L155.3 126.3 A135 135 0 0 1 228.3 53.3 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="280" cy="178" r="7" fill="currentColor"/><path d="M267 10 L293 10 L280 40 Z" fill="var(--vurgu)" stroke="currentColor" stroke-width="1.5"/><g font-size="19" fill="currentColor" text-anchor="middle"><text x="280" y="94">(−2)<tspan dy="-9" font-size="14">4</tspan></text><text x="345.1" y="120.9">−2<tspan dy="-9" font-size="14">2</tspan></text><text x="372" y="186">2<tspan dy="-9" font-size="14">−3</tspan></text><text x="345.1" y="251.1">(−2)<tspan dy="-9" font-size="14">3</tspan></text><text x="280" y="278">(−2)<tspan dy="-9" font-size="14">0</tspan></text><text x="214.9" y="251.1">2<tspan dy="-9" font-size="14">−1</tspan></text><text x="188" y="186">−2<tspan dy="-9" font-size="14">0</tspan></text><text x="214.9" y="120.9">(−2)<tspan dy="-9" font-size="14">−2</tspan></text></g></svg>`,
  secenekler: ["[[3|8]]", "[[1|2]]", "[[5|8]]", "[[3|4]]"],
  dogru: 0,
  hatalar: [
    null,
    "(−2)^{0} ifadesi −1 sanıldı ve negatif ifadeler 4 tane sayıldı. Oysa sıfırdan farklı her sayının 0. kuvveti 1'dir: (−2)^{0} = 1. Değeri −1 olan ifade, eksi işaretinin kuvvetin dışında kaldığı −2^{0} ifadesidir.",
    "Tabanı negatif olan kuvvetlerin hep negatif çıkacağı sanıldı: (−2)^{4} ve (−2)^{-2} de negatif sayılıp 5 dilim bulundu. Oysa negatif bir sayının çift kuvveti pozitiftir: (−2)^{4} = 16 ve (−2)^{-2} = [[1|4]].",
    "Negatif üssün sonucu negatif yaptığı sanıldı: 2^{-3}, 2^{-1} ve (−2)^{-2} de negatif sayılıp 6 dilim bulundu. Oysa negatif üs işareti değiştirmez: 2^{-3} = [[1|8]], 2^{-1} = [[1|2]] ve (−2)^{-2} = [[1|4]]."
  ],
  aciklama: `Bir olayın olma olasılığı, istenen durumların sayısının bütün olası durumların sayısına oranıdır. Çark 8 eş dilimli olduğundan 8 olası durum vardır ve her birinin şansı eşittir.
Adım 1: Soruyu sadeleştir. Okun gösterdiği değer puana eklendiğine göre puanın 10'dan az olması için bu değer negatif olmalıdır. Öyleyse değeri negatif olan dilimleri sayacaksın.
Adım 2: Paranteze dikkat et. (−2)^{4} ifadesinde taban −2'dir. −2^{2} ifadesinde ise taban 2'dir; eksi işareti kuvvetin dışında kalır ve sonuca sonradan eklenir.
Adım 3: Sekiz ifadenin değerini bul. (−2)^{4} = 16; −2^{2} = −4; 2^{-3} = [[1|8]]; (−2)^{3} = −8; (−2)^{0} = 1; 2^{-1} = [[1|2]]; −2^{0} = −1; (−2)^{-2} = [[1|4]].
Adım 4: Negatif olanlar −2^{2}, (−2)^{3} ve −2^{0} ifadeleridir: 3 dilim.
Adım 5: Olasılık = [[3|8]].
Sağlama: Geri kalan 5 dilimin değeri pozitiftir (16, [[1|8]], 1, [[1|2]], [[1|4]]); 3 + 5 = 8 dilim eder.
Sık yapılan hata: Negatif üssün sonucu negatif yaptığını sanmak. Negatif üs sayının işaretini değiştirmez; 2^{-3}, 2^{3} sayısının çarpmaya göre tersidir, yani [[1|8]] eder ve pozitiftir.
Cevap A.`
},
{
  id: "dn8-mat-02",
  ders: "matematik",
  konu: "cebirsel-ifadeler",
  kazanim: "M.8.2.1.4",
  zorluk: 3,
  soru: "Bir ayna atölyesinde biri kare, diğeri dikdörtgen biçimli iki ayna kesilmiştir. Aynaların alanları şekilde santimetrekare cinsinden verilmiştir. Dikdörtgen aynanın uzun kenarı, kare aynanın bir kenarıyla aynı uzunluktadır.\nAynaların çevresi boyunca ince bir ahşap çıta çakılacaktır. Kare aynanın çevresi için tam 84 cm çıta kullanılmıştır.\n**Buna göre dikdörtgen aynanın çevresi için kaç santimetre çıta gerekir?**",
  gorsel: `<svg viewBox="0 0 520 240" role="img" aria-label="Alanı 4x² + 20x + 25 cm² olan kare ayna ve alanı 4x² − 25 cm² olan dikdörtgen ayna"><rect x="50" y="30" width="168" height="168" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="300" y="110" width="168" height="88" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="134" y="106">Alan</text><text x="134" y="130">4x² + 20x + 25 cm²</text><text x="384" y="148">Alan</text><text x="384" y="172">4x² − 25 cm²</text><text x="134" y="224">Kare ayna</text><text x="384" y="224">Dikdörtgen ayna</text></g></svg>`,
  secenekler: ["32", "44", "64", "74"],
  dogru: 2,
  hatalar: [
    "Yarı çevre cevap sanıldı: kenar uzunlukları toplandı (21 + 11 = 32) ama dikdörtgenin karşılıklı kenarları için 2 ile çarpılmadı.",
    "İki kare farkı ile farkın karesi karıştırıldı: 4x^{2} − 25 ifadesi (2x − 5)^{2} sanılınca ayna, kenarı 11 cm olan bir kare gibi düşünüldü ve 4 · 11 = 44 bulundu. Oysa (2x − 5)^{2} = 4x^{2} − 20x + 25'tir.",
    null,
    "Kısa kenar yanlış bulundu: (2x − 5), uzun kenardan yalnızca 5 eksik sanılıp 21 − 5 = 16 alındı ve 2 · (21 + 16) = 74 bulundu. Oysa (2x − 5), (2x + 5)'ten 10 eksiktir."
  ],
  aciklama: `Çarpanlara ayırma, bir ifadeyi çarpım biçiminde yazmaktır. Burada iki özdeşlik işini görür: a^{2} + 2ab + b^{2} = (a + b)^{2} (tam kare) ve a^{2} − b^{2} = (a − b)(a + b) (iki kare farkı).
Adım 1: Kare aynanın alanını çarpanlarına ayır: 4x^{2} + 20x + 25 = (2x)^{2} + 2 · 2x · 5 + 5^{2} = (2x + 5)^{2}. Karenin bir kenarı (2x + 5) cm'dir.
Adım 2: Karenin çevresi 84 cm olduğundan bir kenarı 84 : 4 = 21 cm'dir. 2x + 5 = 21 denkleminden 2x = 16 ve x = 8 bulunur.
Adım 3: Dikdörtgen aynanın alanını çarpanlarına ayır: 4x^{2} − 25 = (2x − 5)(2x + 5). Uzun kenar karenin kenarına eşit olduğundan (2x + 5) = 21 cm'dir; kısa kenar (2x − 5) = 2 · 8 − 5 = 11 cm'dir.
Adım 4: Dikdörtgenin çevresi 2 · (21 + 11) = 64 cm'dir.
Sağlama: Dikdörtgenin alanı 21 · 11 = 231 cm² eder. x = 8 için 4 · 8^{2} − 25 = 256 − 25 = 231 çıkar; tutuyor.
Sık yapılan hata: 4x^{2} − 25 ifadesini (2x − 5)^{2} sanmak. İki kare farkında iki terim vardır ve çarpanlar farklıdır; farkın karesinde ise üç terim vardır.
Cevap C.`
},
{
  id: "dn8-mat-03",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.5",
  zorluk: 4,
  soru: "Bir baskı atölyesi okullara tişört basmaktadır. Atölye, bir siparişteki ilk 20 tişörtün her biri için aynı ücreti, 20'den sonraki her tişört için ise daha düşük bir ücreti almaktadır. Bir siparişteki tişört sayısına göre ödenecek toplam ücret aşağıdaki grafikte gösterilmiştir; grafik iki doğru parçasından oluşmaktadır.\n8/A sınıfı bu atölyeye 16 tişörtlük bir sipariş vermiştir. Ayrı bir sipariş veren 8/B sınıfının ödediği ücret, 8/A sınıfının ödediği ücretin 2 katıdır.\n**Buna göre 8/B sınıfı kaç tişört sipariş etmiştir?**",
  gorsel: `<svg viewBox="0 0 560 350" role="img" aria-label="Tişört sayısına göre toplam ücret grafiği; (0, 0), (20, 1000) ve (30, 1400) noktalarından geçen iki doğru parçası"><text x="16" y="22" font-size="15" fill="currentColor">Toplam ücret (TL)</text><text x="544" y="342" font-size="15" fill="currentColor" text-anchor="end">Tişört sayısı (adet)</text><line x1="70" y1="300" x2="540" y2="300" stroke="currentColor" stroke-width="2"/><line x1="70" y1="300" x2="70" y2="34" stroke="currentColor" stroke-width="2"/><path d="M540 300 L530 295 L530 305 Z" fill="currentColor"/><path d="M70 34 L65 44 L75 44 Z" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6" fill="none"><path d="M290 300 L290 160 L70 160"/><path d="M400 300 L400 104 L70 104"/></g><path d="M70 300 L290 160 L400 104 L510 48" fill="none" stroke="var(--vurgu)" stroke-width="3"/><circle cx="290" cy="160" r="5" fill="var(--vurgu)"/><circle cx="400" cy="104" r="5" fill="var(--vurgu)"/><g font-size="15" fill="currentColor"><text x="62" y="165" text-anchor="end">1000</text><text x="62" y="109" text-anchor="end">1400</text><text x="62" y="318" text-anchor="end">0</text><text x="290" y="320" text-anchor="middle">20</text><text x="400" y="320" text-anchor="middle">30</text></g></svg>`,
  secenekler: ["40", "35", "32", "15"],
  dogru: 1,
  hatalar: [
    "Bütün tişörtler indirimli ücretten hesaplandı: 1600 : 40 = 40. Oysa düşük ücret yalnızca 20'den sonraki tişörtler içindir; ilk 20 tişörtün her biri 50 TL'dir.",
    null,
    "Doğru orantı kuruldu: ücret 2 katına çıkınca tişört sayısının da 2 katına çıkacağı sanıldı (2 · 16 = 32). Oysa 20'den sonra tişört başına ücret düştüğü için toplam ücret tişört sayısıyla orantılı değildir.",
    "Ara sonuç cevap sanıldı: düşük ücretle alınan tişört sayısı bulundu (600 : 40 = 15) ama ilk 20 tişört bu sayıya eklenmedi."
  ],
  aciklama: `Doğrusal bir grafikte birim başına ücret, dikey değişimin yatay değişime bölünmesiyle bulunur. Grafik kırılıyorsa her doğru parçasının ücreti ayrı hesaplanır.
Adım 1: İlk doğru parçası (0, 0) ve (20, 1000) noktalarından geçer. İlk 20 tişörtün her biri 1000 : 20 = 50 TL'dir.
Adım 2: İkinci doğru parçası (20, 1000) ve (30, 1400) noktalarından geçer. 30 − 20 = 10 tişört için 1400 − 1000 = 400 TL ödenir; 20'den sonraki her tişört 400 : 10 = 40 TL'dir.
Adım 3: 8/A sınıfı 16 tişört almıştır. 16, 20'den az olduğundan ücret 16 · 50 = 800 TL'dir.
Adım 4: 8/B sınıfı 2 · 800 = 1600 TL ödemiştir. 1600 TL, 20 tişörtün ücreti olan 1000 TL'den fazladır; yani sipariş 20 tişörtü geçmiştir.
Adım 5: Tişört sayısına x de: 1000 + 40 · (x − 20) = 1600. Buradan 40 · (x − 20) = 600, x − 20 = 15 ve x = 35 bulunur.
Sağlama: 20 · 50 + 15 · 40 = 1000 + 600 = 1600 TL.
Sık yapılan hata: İkinci doğru parçasının ücretini 1400 : 30 diye hesaplamak. Bu doğru parçası orijinden geçmez; ücreti bulmak için iki nokta arasındaki değişime bakmalısın.
Cevap B.`
},
{
  id: "dn8-mat-04",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.6",
  zorluk: 4,
  soru: "Bir su parkındaki kaydırağın yandan görünüşü şekilde modellenmiştir. Kaydırak, eğimleri birbirinden farklı iki düz bölümden oluşmaktadır. Kulenin tepesinden başlayan 1. bölümün eğimi [[2|3]], zemin seviyesindeki havuzda biten 2. bölümün eğimi [[1|4]]'tür.\nKulenin yüksekliği 20 m, kaydırağın başlangıç noktası ile bitiş noktası arasındaki yatay uzaklık 40 m'dir.\n**Buna göre iki bölümün birleştiği noktanın zeminden yüksekliği kaç metredir?**",
  gorsel: `<svg viewBox="0 0 560 330" role="img" aria-label="20 metre yüksekliğindeki kuleden başlayıp 40 metre yatay uzaklıkta zemine inen iki bölümlü kaydırak"><line x1="30" y1="270" x2="545" y2="270" stroke="currentColor" stroke-width="2"/><rect x="56" y="50" width="14" height="220" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="500" y="270" width="44" height="9" fill="var(--vurgu2)" opacity="0.6"/><path d="M70 50 L334 226 L510 270" fill="none" stroke="var(--vurgu)" stroke-width="4" stroke-linejoin="round"/><line x1="334" y1="226" x2="334" y2="270" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="334" cy="226" r="5" fill="var(--vurgu)"/><g stroke="currentColor" stroke-width="1.5"><line x1="38" y1="50" x2="38" y2="270"/><line x1="32" y1="50" x2="44" y2="50"/><line x1="32" y1="270" x2="44" y2="270"/><line x1="70" y1="296" x2="510" y2="296"/><line x1="70" y1="290" x2="70" y2="302"/><line x1="510" y1="290" x2="510" y2="302"/></g><g font-size="15" fill="currentColor"><text x="26" y="160" text-anchor="middle" transform="rotate(-90 26 160)">20 m</text><text x="290" y="318" text-anchor="middle">40 m</text><text x="222" y="126" text-anchor="start">1. bölüm</text><text x="424" y="232" text-anchor="middle">2. bölüm</text><text x="346" y="254" text-anchor="start">?</text><text x="528" y="260" text-anchor="middle">Havuz</text></g></svg>`,
  secenekler: ["16", "10", "5", "4"],
  dogru: 3,
  hatalar: [
    "Ara sonuç cevap sanıldı: 16 m, 1. bölüm boyunca inilen dikey uzunluktur. Birleşme noktasının yüksekliği için bu değer kulenin yüksekliğinden çıkarılmalıydı (20 − 16 = 4).",
    "Yüksekliğin iki bölüme eşit paylaşıldığı sanıldı (20 : 2 = 10). Eğimler farklı olduğundan böyle bir kaydırağın yatay uzunlukları 15 m ve 40 m olurdu; toplamları 40 m etmez.",
    "Yatay uzaklığın iki bölüme eşit paylaşıldığı sanıldı: 2. bölümün yatay uzunluğu 20 m alınıp 20 · [[1|4]] = 5 bulundu. Oysa bu durumda iki bölümde inilen dikey uzunlukların toplamı 20 m etmez.",
    null
  ],
  aciklama: `Eğim, dikey uzunluğun yatay uzunluğa oranıdır. Öyleyse dikey uzunluk = eğim · yatay uzunluk olur.
Adım 1: 1. bölümün yatay uzunluğuna x metre de. Toplam yatay uzaklık 40 m olduğundan 2. bölümün yatay uzunluğu (40 − x) metredir.
Adım 2: Dikey uzunlukları yaz. 1. bölümde inilen dikey uzunluk [[2x|3]] metre, 2. bölümde inilen dikey uzunluk [[40 − x|4]] metredir.
Adım 3: İki bölümde toplam 20 m inilir: [[2x|3]] + [[40 − x|4]] = 20.
Adım 4: Paydalardan kurtulmak için eşitliğin iki tarafını 12 ile çarp: 8x + 3 · (40 − x) = 240. Buradan 8x + 120 − 3x = 240, 5x = 120 ve x = 24 bulunur.
Adım 5: 1. bölümde inilen dikey uzunluk [[2|3]] · 24 = 16 m'dir. Birleşme noktasının zeminden yüksekliği 20 − 16 = 4 m'dir.
Sağlama: 2. bölümün yatay uzunluğu 40 − 24 = 16 m, dikey uzunluğu 4 m'dir; eğimi [[4|16]] = [[1|4]] çıkar.
Sık yapılan hata: x'i ya da 1. bölümde inilen 16 m'yi cevap sanmak. Soru, birleşme noktasının zeminden yüksekliğini soruyor; son adımı atlama.
Cevap D.`
}
);
