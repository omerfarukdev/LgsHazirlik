// Deneme 6 (Aylık deneme, 14 Eylül 2026 - 26 Şubat 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Veri analizi + denklem 1 (M.8.4.1.2), Doğrusal ilişki tablosu 1 (M.8.2.2.3), Koordinat sistemi + denklem 1 (M.8.2.2.2), Kareköklü ifadeler + EKOK 1 (M.8.1.3.3)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-6"] = window.LGS_DENEME["deneme-6"] || []).push(
{
  id: "dn6-mat-01",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.2",
  zorluk: 3,
  soru: "Bir radyo kanalının 24 saatlik yayın akışı müzik, haber, söyleşi ve spor programlarından oluşmaktadır. Her program türüne bir günde ayrılan sürenin dağılımı aşağıdaki daire grafiğinde gösterilmiştir. Grafikte müzik, haber ve spor dilimlerinin merkez açıları x'e bağlı olarak yazılmış, söyleşi diliminin merkez açısı ise dik açı işaretiyle belirtilmiştir.\n**Buna göre bu kanalda bir günde müzik programlarına ayrılan süre, haber programlarına ayrılan süreden kaç dakika fazladır?**",
  gorsel: `<svg viewBox="0 0 420 320" role="img" aria-label="Yayın akışının program türlerine dağılımını gösteren daire grafiği">
<text x="210" y="26" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik: Bir Günlük Yayın Akışının Dağılımı</text>
<g stroke="currentColor" stroke-width="1.5">
<path d="M210 180 L210.0 55.0 A125 125 0 0 1 305.8 260.3 Z" fill="var(--dolgu)"/>
<path d="M210 180 L305.8 260.3 A125 125 0 0 1 147.5 288.3 Z" fill="none"/>
<path d="M210 180 L147.5 288.3 A125 125 0 0 1 101.7 117.5 Z" fill="var(--dolgu)"/>
<path d="M210 180 L101.7 117.5 A125 125 0 0 1 210.0 55.0 Z" fill="none"/>
</g>
<path d="M201.0 195.6 L185.4 186.6 L194.4 171.0" fill="none" stroke="var(--vurgu)" stroke-width="2"/>
<circle cx="190.9" cy="183.3" r="2" fill="var(--vurgu)"/>
<g font-size="15" fill="currentColor" text-anchor="middle">
<text x="278" y="142" font-weight="bold">Müzik</text>
<text x="278" y="162">(3x + 10)°</text>
<text x="226" y="248" font-weight="bold">Haber</text>
<text x="226" y="268">(2x)°</text>
<text x="135" y="208" font-weight="bold">Söyleşi</text>
<text x="170" y="104" font-weight="bold">Spor</text>
<text x="170" y="124">(x + 20)°</text>
</g>
</svg>`,
  secenekler: ["520", "360", "260", "200"],
  dogru: 3,
  hatalar: [
    "Müzik programlarının süresi cevap sanıldı: 130° · 4 = 520 dakika. Soru farkı soruyor; haber programlarının 320 dakikası çıkarılmalıydı.",
    "Denklemde işaret hatası yapıldı: 6x + 120 = 360 eşitliğinde 120 karşıya geçerken çıkarılmayıp eklendi, 6x = 480 ve x = 80 bulundu. Bu durumda açı farkı 90°, süre farkı 360 dakika çıkar. Doğrusu 6x = 240, x = 40'tır.",
    "Dik açı toplama katılmadı: (3x + 10) + 2x + (x + 20) = 360 yazılınca x = 55, açı farkı 65° ve süre farkı 65 · 4 = 260 dakika bulunur. Söyleşi diliminin 90°'si de 360°'nin içindedir.",
    null
  ],
  aciklama: `Daire grafiğinde bütün dilimlerin merkez açılarının toplamı 360°'dir ve her dilimin açısı, o dilimin bütün içindeki payıyla orantılıdır.
Adım 1: Dik açı 90°'dir. Dört dilimin açılarını topla: (3x + 10) + 2x + 90 + (x + 20) = 360.
Adım 2: Denklemi çöz: 6x + 120 = 360, 6x = 240, x = 40.
Adım 3: Müzik dilimi 3 · 40 + 10 = 130°, haber dilimi 2 · 40 = 80°'dir. Aradaki fark 130° − 80° = 50°'dir.
Adım 4: Bir gün 24 · 60 = 1440 dakikadır. 360° 1440 dakikayı gösterdiğinden 1° 4 dakikaya karşılık gelir. 50° · 4 = 200 dakika.
Sağlama: Açılar 130° + 80° + 90° + 60° = 360° eder. Müzik 130 · 4 = 520 dakika, haber 80 · 4 = 320 dakika sürer; fark 200 dakikadır.
Sık yapılan hata: Dik açı işaretini görmeyip 90°'yi toplama katmamak.
Cevap D.`
},
{
  id: "dn6-mat-02",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.3",
  zorluk: 3,
  soru: "Üç boyutlu (3B) yazıcılar, bir modeli ince katmanları üst üste basarak oluşturur. Bir tasarım atölyesindeki 3B yazıcı, her modelin altına önce sabit kalınlıkta bir taban plakası basmakta, ardından kalınlıkları birbirine eşit olan katmanları bu plakanın üzerine eklemektedir. Tabloda, taban plakasından sonra basılan katman sayısına göre modelin taban plakası dâhil toplam yüksekliği verilmiştir.\n**Buna göre toplam yüksekliği 4,5 cm olacak bir model için taban plakasından sonra kaç katman basılmalıdır?**",
  gorsel: `<table class="tablo"><tr><th>Basılan katman sayısı</th><td>60</td><td>110</td><td>160</td></tr><tr><th>Toplam yükseklik (mm)</th><td>15</td><td>25</td><td>35</td></tr></table>`,
  secenekler: ["240", "225", "210", "180"],
  dogru: 2,
  hatalar: [
    "Taban plakası çıkarılacağına eklendi: (45 + 3) : 0,2 = 240. Taban plakası toplam yüksekliğin içindedir; katmanlara kalan yükseklik 45 − 3 = 42 mm'dir.",
    "Taban plakası hesaba katılmadı: 45 : 0,2 = 225. Toplam yüksekliğin 3 mm'si taban plakasıdır; katmanlar yalnızca 42 mm'yi doldurur.",
    null,
    "Doğru orantı kuruldu: 15 mm için 60 katman gerekiyorsa 45 mm için 180 katman gerekir sanıldı. Taban plakası yüzünden yükseklik katman sayısıyla doğru orantılı değildir; 60 katmanın kendi yüksekliği 15 mm değil 12 mm'dir."
  ],
  aciklama: `Doğrusal ilişkide değişkenlerden biri eşit miktarlarda arttıkça öteki de eşit miktarlarda artar. Burada katman sayısı bağımsız değişken, toplam yükseklik ona bağlı olan bağımlı değişkendir.
Adım 1: Tabloda katman sayısı 60'tan 110'a çıkınca (50 artış) yükseklik 15 mm'den 25 mm'ye çıkıyor (10 mm artış). Bir katmanın kalınlığı 10 : 50 = 0,2 mm'dir.
Adım 2: 60 katmanın yüksekliği 60 · 0,2 = 12 mm'dir. Toplam yükseklik 15 mm olduğundan taban plakası 15 − 12 = 3 mm'dir. Katman sayısı x, toplam yükseklik y (mm) ise ilişki y = 0,2x + 3 olur.
Adım 3: Birimleri eşitle: 4,5 cm = 45 mm.
Adım 4: 45 = 0,2x + 3 denklemini çöz: 0,2x = 42, x = 42 : 0,2 = 210.
Sağlama: 210 · 0,2 + 3 = 42 + 3 = 45 mm. Tablodaki 160 katman için de 160 · 0,2 + 3 = 35 mm çıkar.
Sık yapılan hata: Tabloyu doğru orantı gibi okumak. Başlangıç değeri (taban plakası) sıfır olmadığı için yükseklik, katman sayısıyla doğru orantılı değildir.
Cevap C.`
},
{
  id: "dn6-mat-03",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.2",
  zorluk: 4,
  soru: "Bir belediye, yapacağı parkın planını koordinat sistemi üzerinde hazırlamaktadır. Park, kenarları koordinat eksenlerine paralel olan dikdörtgen biçiminde olacaktır. Parkın bir köşesi şekilde gösterilen A noktasıdır. A köşesinin çaprazındaki C köşesi, koordinat sisteminin IV. bölgesinde bulunan ve koordinatları tam sayı olan bir nokta olarak seçilecektir. Parkın çevresine çekilecek çitin uzunluğu planda 30 birimdir.\n**Buna göre C köşesi kaç farklı noktada seçilebilir?**",
  gorsel: `<svg viewBox="0 0 480 440" role="img" aria-label="Koordinat sistemi ve A noktası"><g stroke="currentColor" stroke-width="1" opacity="0.22"><line x1="30" y1="26" x2="30" y2="416"/><line x1="56" y1="26" x2="56" y2="416"/><line x1="82" y1="26" x2="82" y2="416"/><line x1="108" y1="26" x2="108" y2="416"/><line x1="134" y1="26" x2="134" y2="416"/><line x1="160" y1="26" x2="160" y2="416"/><line x1="186" y1="26" x2="186" y2="416"/><line x1="212" y1="26" x2="212" y2="416"/><line x1="238" y1="26" x2="238" y2="416"/><line x1="264" y1="26" x2="264" y2="416"/><line x1="290" y1="26" x2="290" y2="416"/><line x1="316" y1="26" x2="316" y2="416"/><line x1="342" y1="26" x2="342" y2="416"/><line x1="368" y1="26" x2="368" y2="416"/><line x1="394" y1="26" x2="394" y2="416"/><line x1="420" y1="26" x2="420" y2="416"/><line x1="446" y1="26" x2="446" y2="416"/><line x1="30" y1="416" x2="446" y2="416"/><line x1="30" y1="390" x2="446" y2="390"/><line x1="30" y1="364" x2="446" y2="364"/><line x1="30" y1="338" x2="446" y2="338"/><line x1="30" y1="312" x2="446" y2="312"/><line x1="30" y1="286" x2="446" y2="286"/><line x1="30" y1="260" x2="446" y2="260"/><line x1="30" y1="234" x2="446" y2="234"/><line x1="30" y1="208" x2="446" y2="208"/><line x1="30" y1="182" x2="446" y2="182"/><line x1="30" y1="156" x2="446" y2="156"/><line x1="30" y1="130" x2="446" y2="130"/><line x1="30" y1="104" x2="446" y2="104"/><line x1="30" y1="78" x2="446" y2="78"/><line x1="30" y1="52" x2="446" y2="52"/><line x1="30" y1="26" x2="446" y2="26"/></g><g stroke="currentColor" stroke-width="2" fill="none"><line x1="22" y1="130" x2="462" y2="130"/><path d="M454 125 L462 130 L454 135"/><line x1="160" y1="424" x2="160" y2="12"/><path d="M155 20 L160 12 L165 20"/></g><g font-size="14" fill="currentColor" text-anchor="middle"><text x="56" y="147">−4</text><text x="82" y="147">−3</text><text x="108" y="147">−2</text><text x="134" y="147">−1</text><text x="186" y="147">1</text><text x="212" y="147">2</text><text x="238" y="147">3</text><text x="264" y="147">4</text><text x="290" y="147">5</text><text x="316" y="147">6</text><text x="342" y="147">7</text><text x="368" y="147">8</text><text x="394" y="147">9</text><text x="420" y="147">10</text></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="153" y="57">3</text><text x="153" y="83">2</text><text x="153" y="109">1</text><text x="153" y="161">−1</text><text x="153" y="187">−2</text><text x="153" y="213">−3</text><text x="153" y="239">−4</text><text x="153" y="265">−5</text><text x="153" y="291">−6</text><text x="153" y="317">−7</text><text x="153" y="343">−8</text><text x="153" y="369">−9</text><text x="153" y="395">−10</text></g><text x="468" y="122" font-size="16" font-style="italic" fill="currentColor" text-anchor="middle">x</text><text x="174" y="18" font-size="16" font-style="italic" fill="currentColor" text-anchor="middle">y</text><circle cx="82" cy="78" r="5" fill="var(--vurgu)"/><text x="72" y="69" font-size="17" font-weight="bold" fill="var(--vurgu)" text-anchor="middle">A</text></svg>`,
  secenekler: ["9", "11", "15", "24"],
  dogru: 0,
  hatalar: [
    null,
    "Eksenlerin üzerindeki noktalar da sayıldı: (10, 0) ve (0, −10) noktaları çevre koşulunu sağlar; ama eksenlerin üzerindeki noktalar hiçbir bölgeye ait değildir, IV. bölgede sayılmaz.",
    "A'nın apsisinin işareti göz ardı edildi: yatay kenar a + 3 yerine a − 3 alınınca a − b = 16 bulunur ve 15 nokta sayılır. −3 ile a arasındaki uzaklık a − (−3) = a + 3 birimdir.",
    "Çevre ikiye bölünmedi: iki komşu kenarın toplamı 15 yerine 30 alınınca a − b = 25 bulunur ve 24 nokta sayılır. Dikdörtgenin çevresi, iki komşu kenarın toplamının 2 katıdır."
  ],
  aciklama: `Koordinat sisteminde eksenlere paralel bir doğru parçasının uzunluğu, uç noktalarının değişen koordinatları arasındaki farktır. IV. bölgedeki noktaların apsisi pozitif, ordinatı negatiftir; eksenlerin üzerindeki noktalar hiçbir bölgeye ait değildir.
Adım 1: Şekilden A(−3, 2) okunur. C(a, b) olsun; C IV. bölgede olduğundan a pozitif, b negatiftir.
Adım 2: Kenarlar eksenlere paralel olduğundan dikdörtgenin yatay kenarı a − (−3) = a + 3 birim, dikey kenarı 2 − b birimdir.
Adım 3: Çevre 30 birim olduğundan iki komşu kenarın toplamı 15 birimdir: (a + 3) + (2 − b) = 15, yani a − b = 10.
Adım 4: a ve b tam sayıdır; a en az 1, b en çok −1 olmalıdır. a = 1 için b = −9, a = 2 için b = −8, …, a = 9 için b = −1 bulunur. a = 10 olursa b = 0 çıkar; bu nokta x ekseninin üzerindedir, IV. bölgede değildir.
Adım 5: a, 1'den 9'a kadar 9 değer alır; C köşesi 9 farklı noktada seçilebilir.
Sağlama: C(4, −6) için kenarlar 7 ve 8 birimdir; çevre 2 · (7 + 8) = 30 birim eder.
Sık yapılan hata: (10, 0) ve (0, −10) noktalarını da IV. bölgede saymak.
Cevap A.`
},
{
  id: "dn6-mat-04",
  ders: "matematik",
  konu: "karekoklu-ifadeler",
  kazanim: "M.8.1.3.3",
  zorluk: 4,
  soru: "Bir okulun çatısına iki sıra hâlinde güneş paneli yerleştirilecektir. Üst sıraya yalnızca K panelleri, alt sıraya yalnızca L panelleri konacaktır. İki panel türü de kare biçimlidir ve kenar uzunlukları şekilde verilmiştir. Paneller, aralarında boşluk kalmadan yan yana dizilecek; iki sıra aynı hizadan başlayacak ve aynı hizada bitecektir. Çatının bu iş için ayrılan bölümü 20 m uzunluğunda olduğundan sıraların uzunluğu 200 dm'yi geçmeyecektir.\n**Buna göre çatıya en fazla kaç panel yerleştirilebilir?**",
  gorsel: `<svg viewBox="0 0 520 244" role="img" aria-label="Üst sırada K panelleri, alt sırada L panelleri">
<g stroke="currentColor" stroke-width="1.5">
<rect x="40" y="50" width="50" height="50" fill="var(--dolgu)"/><rect x="90" y="50" width="50" height="50" fill="var(--dolgu)"/><rect x="140" y="50" width="50" height="50" fill="var(--dolgu)"/><rect x="430" y="50" width="50" height="50" fill="var(--dolgu)"/>
<rect x="40" y="100" width="60" height="60" fill="none"/><rect x="100" y="100" width="60" height="60" fill="none"/><rect x="160" y="100" width="60" height="60" fill="none"/><rect x="420" y="100" width="60" height="60" fill="none"/>
</g>
<g stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"><line x1="40" y1="22" x2="40" y2="218"/><line x1="480" y1="44" x2="480" y2="218"/></g>
<g font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">
<text x="65" y="81">K</text><text x="115" y="81">K</text><text x="165" y="81">K</text><text x="455" y="81">K</text>
<text x="70" y="136">L</text><text x="130" y="136">L</text><text x="190" y="136">L</text><text x="450" y="136">L</text>
<text x="310" y="80">. . .</text><text x="320" y="135">. . .</text>
</g>
<g stroke="var(--vurgu)" stroke-width="1.5"><line x1="40" y1="38" x2="90" y2="38"/><line x1="40" y1="33" x2="40" y2="43"/><line x1="90" y1="33" x2="90" y2="43"/><line x1="40" y1="172" x2="100" y2="172"/><line x1="40" y1="167" x2="40" y2="177"/><line x1="100" y1="167" x2="100" y2="177"/></g>
<g font-size="15" font-weight="bold" fill="var(--vurgu)" text-anchor="middle"><text x="70" y="28">√50 dm</text><text x="74" y="192">√72 dm</text></g>
<g stroke="currentColor" stroke-width="1.5"><line x1="40" y1="212" x2="480" y2="212"/><path d="M48 207 L40 212 L48 217" fill="none"/><path d="M472 207 L480 212 L472 217" fill="none"/></g>
<text x="260" y="234" font-size="15" fill="currentColor" text-anchor="middle">Sıraların uzunluğu en çok 200 dm</text>
</svg>`,
  secenekler: ["11", "44", "51", "55"],
  dogru: 1,
  hatalar: [
    "Yalnızca ilk hizalanma bulundu: 6 K paneli ile 5 L paneli 30√{2} dm'de aynı hizaya gelir ve toplam 11 panel eder. Bu uzunluk yaklaşık 42 dm'dir; soru en fazla panel sayısını soruyor ve aynı düzen 200 dm'ye dört kez sığar.",
    null,
    "Aynı hizada bitme koşulu uygulanmadı: sıralar ayrı ayrı doldurulunca üst sıraya 28 K, alt sıraya 23 L paneli sığar ve toplam 51 bulunur. Oysa 28 · 5√{2} = 140√{2} ile 23 · 6√{2} = 138√{2} eşit değildir; sıralar aynı hizada bitmez.",
    "Uzunluk sınırı denetlenmedi: düzen beş kez tekrarlanırsa sıraların uzunluğu 150√{2} dm olur. 150√{2} = √{45 000}, 200 = √{40 000} olduğundan bu uzunluk 200 dm'yi aşar. √{2} çarpanını hesaba katmayıp uzunluğu 150 dm sanmak bu hataya götürür."
  ],
  aciklama: `Kareköklü bir ifadeyi a√{b} biçiminde yazmak için kök içindeki sayıyı, biri tam kare olan iki çarpana ayırırsın: √{50} = √{25 · 2} = 5√{2}. Tersine, katsayıyı kök içine almak için karesini alırsın: 5√{2} = √{25 · 2} = √{50}.
Adım 1: Kenar uzunluklarını sadeleştir: √{50} = 5√{2} dm ve √{72} = √{36 · 2} = 6√{2} dm.
Adım 2: Üst sırada n tane K, alt sırada m tane L paneli olsun. Sıralar aynı hizada bittiğine göre uzunlukları eşittir: n · 5√{2} = m · 6√{2}, yani 5n = 6m. 5 ile 6'nın en küçük ortak katı 30 olduğundan en küçük çözüm n = 6, m = 5'tir. Bu düzende 11 panel vardır ve sıraların uzunluğu 30√{2} dm'dir.
Adım 3: Sıralar ancak bu düzen tekrarlanarak uzatılabilir: 60√{2}, 90√{2}, 120√{2}, 150√{2}, …
Adım 4: 200 dm'yi geçmeyen en uzun sırayı bul. Katsayıları kök içine al: 120√{2} = √{28 800}, 150√{2} = √{45 000} ve 200 = √{40 000}. 28 800 < 40 000 < 45 000 olduğundan 120√{2} dm sığar, 150√{2} dm sığmaz.
Adım 5: Düzen 4 kez tekrarlanır: 4 · 6 = 24 K paneli ve 4 · 5 = 20 L paneli, toplam 44 panel.
Sağlama: 24 · 5√{2} = 120√{2} ve 20 · 6√{2} = 120√{2}; iki sıra eşit uzunluktadır. √{2} yaklaşık 1,41 olduğundan bu uzunluk yaklaşık 170 dm'dir.
Sık yapılan hata: İlk hizalanmada durmak ya da iki sırayı birbirinden bağımsız doldurmak.
Cevap B.`
}
);
