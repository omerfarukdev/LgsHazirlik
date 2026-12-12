// Deneme 12 (Aylık deneme, 14 Eylül 2026 - 7 Mayıs 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Pisagor (sabit hipotenüs, iki konum) 1 (M.8.3.1.5), Eşitsizlik + olasılık 1 (M.8.2.3.3), Bütünü değişen iki daire grafiği 1 (M.8.4.1.2), Pisagor + tam kare özdeşliği ve denklem 1 (M.8.3.1.5)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-12"] = window.LGS_DENEME["deneme-12"] || []).push(
{
  id: "dn12-mat-01",
  ders: "matematik",
  konu: "ucgenler",
  kazanim: "M.8.3.1.5",
  zorluk: 3,
  soru: "Ütü masalarının yüksekliği, çapraz duran iki ayağın yerdeki uçları birbirine yaklaştırılarak ya da birbirinden uzaklaştırılarak ayarlanır. Şekilde bir ütü masasının iki ayrı konumdaki yandan görünüşü modellenmiştir. Masanın ayakları, her biri 100 cm uzunluğunda olan iki düz çubuktur. Tabla iki konumda da yere paraleldir ve her çubuğun tablaya bağlı üst ucu, diğer çubuğun yerdeki ucunun tam üstündedir.\nElif, tablasının alt yüzü yerden 80 cm yüksekte olan masayı (1. konum) kendi boyuna göre ayarlamış ve bu yüksekliği 96 cm'ye çıkarmıştır (2. konum).\n**Buna göre masa 1. konumdan 2. konuma getirildiğinde ayakların yerdeki uçları arasındaki uzaklık kaç santimetre azalmıştır?**",
  gorsel: `<svg viewBox="0 0 560 280" role="img" aria-label="Bir ütü masasının iki konumdaki yandan görünüşü. Her konumda 100 santimetrelik iki çubuk çapraz duruyor ve her çubuğun üst ucu, diğer çubuğun yerdeki ucunun tam üstünde. 1. konumda tablanın alt yüzü yerden 80 santimetre, 2. konumda 96 santimetre yüksekte. 2. konumda ayakların yerdeki uçları birbirine daha yakın."><line x1="20" y1="226" x2="540" y2="226" stroke="currentColor" stroke-width="2"/><rect x="30" y="86" width="200" height="12" rx="5" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><line x1="178" y1="98" x2="178" y2="226" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M167 226 V215 H178" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="82" y1="226" x2="178" y2="98" stroke="var(--vurgu)" stroke-width="4" stroke-linecap="round"/><line x1="178" y1="226" x2="82" y2="98" stroke="var(--vurgu2)" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="162" r="4" fill="currentColor"/><line x1="244" y1="98" x2="244" y2="226" stroke="currentColor" stroke-width="1.2"/><path d="M239 107 L244 98 L249 107 M239 217 L244 226 L249 217" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="252" y="167" font-size="16" fill="currentColor">80 cm</text><text x="109.5" y="176" font-size="15" fill="currentColor" text-anchor="end">100 cm</text><line x1="82" y1="242" x2="178" y2="242" stroke="currentColor" stroke-width="1.2"/><path d="M82 236 V248 M178 236 V248" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="130" y="266" font-size="14" fill="currentColor" text-anchor="middle">uçlar arası uzaklık</text><text x="130" y="24" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">1. konum</text><rect x="290" y="60.4" width="200" height="12" rx="5" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><line x1="412.4" y1="72.4" x2="412.4" y2="226" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M401.4 226 V215 H412.4" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="367.6" y1="226" x2="412.4" y2="72.4" stroke="var(--vurgu)" stroke-width="4" stroke-linecap="round"/><line x1="412.4" y1="226" x2="367.6" y2="72.4" stroke="var(--vurgu2)" stroke-width="4" stroke-linecap="round"/><circle cx="390" cy="149.2" r="4" fill="currentColor"/><line x1="504" y1="72.4" x2="504" y2="226" stroke="currentColor" stroke-width="1.2"/><path d="M499 81.4 L504 72.4 L509 81.4 M499 217 L504 226 L509 217" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="512" y="154.2" font-size="16" fill="currentColor">96 cm</text><text x="372.2" y="176" font-size="15" fill="currentColor" text-anchor="end">100 cm</text><line x1="367.6" y1="242" x2="412.4" y2="242" stroke="currentColor" stroke-width="1.2"/><path d="M367.6 236 V248 M412.4 236 V248" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="390" y="266" font-size="14" fill="currentColor" text-anchor="middle">uçlar arası uzaklık</text><text x="390" y="24" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">2. konum</text></svg>`,
  secenekler: ["16", "28", "32", "60"],
  dogru: 2,
  hatalar: [
    "Yükseklikteki artış, uzaklıktaki azalma sanıldı: 96 − 80 = 16. Bir dik üçgende hipotenüs sabitken dik kenarlar aynı miktarda değişmez; her konum için Pisagor bağıntısı ayrı kurulmalıdır.",
    "Ara sonuç cevap sanıldı: 28 cm, 2. konumda ayak uçları arasındaki uzaklıktır. Soru bu uzaklığın ne kadar azaldığını soruyor; 1. konumdaki 60 cm'den çıkarılmalıydı.",
    null,
    "Yalnızca 1. konum hesaplandı: 100^{2} − 80^{2} = 3600 ve √{3600} = 60 cm, 1. konumdaki uzaklıktır. 2. konumdaki uzaklık bulunup aradaki fark alınmadı."
  ],
  aciklama: `Pisagor bağıntısı: Bir dik üçgende dik kenarların uzunluklarının kareleri toplamı, hipotenüsün (dik açının karşısındaki kenarın) uzunluğunun karesine eşittir.
Adım 1: Dik üçgeni gör. Bir çubuğun üst ucu, diğer çubuğun yerdeki ucunun tam üstünde olduğundan şekildeki kesikli çizgi yere diktir. Böylece her konumda bir dik üçgen oluşur: Dik kenarlar, tablanın yüksekliği ile ayak uçları arasındaki uzaklıktır; hipotenüs 100 cm'lik çubuktur.
Adım 2: 1. konumda uzaklığa a de: a^{2} + 80^{2} = 100^{2}. Buradan a^{2} = 10 000 − 6400 = 3600 ve a = √{3600} = 60 cm bulunur. (60, 80, 100 üçlüsü 3, 4, 5 üçlüsünün 20 katıdır.)
Adım 3: 2. konumda uzaklığa b de: b^{2} + 96^{2} = 100^{2}, yani b^{2} = 100^{2} − 96^{2}. İki kare farkı özdeşliği hesabı kolaylaştırır: (100 − 96) · (100 + 96) = 4 · 196 = 784. Buradan b = √{784} = 28 cm bulunur. (28, 96, 100 üçlüsü 7, 24, 25 üçlüsünün 4 katıdır.)
Adım 4: Uzaklıktaki azalma 60 − 28 = 32 cm'dir.
Sağlama: 60^{2} + 80^{2} = 3600 + 6400 = 10 000 ve 28^{2} + 96^{2} = 784 + 9216 = 10 000; ikisi de 100^{2} eder.
Sık yapılan hata: Yükseklik 16 cm arttı diye uzaklığın da 16 cm azaldığını sanmak. Dik kenarlar aynı miktarda değişmez; iki konumu ayrı ayrı hesaplamalısın.
Cevap C.`
},
{
  id: "dn12-mat-02",
  ders: "matematik",
  konu: "esitsizlikler",
  kazanim: "M.8.2.3.3",
  zorluk: 3,
  soru: "Bir açık hava tiyatrosunda seyirci sıraları, sahneye en yakın sıradan başlanarak 1'den 24'e kadar numaralanmıştır. Sahneden uzaklaştıkça bilet fiyatı düşmektedir; bir biletin fiyatının sıra numarasına göre nasıl hesaplandığı tabloda gösterilmiştir.\nOyunun sonunda, üzerlerinde bu sıra numaralarının birer kez yazılı olduğu 24 özdeş karttan biri rastgele çekilecek ve numarası çıkan sıradaki seyirciler oyuncularla tanışacaktır.\n**Buna göre numarası çekilen sıradaki bir biletin fiyatının 220 TL'den az olma olasılığı kaçtır?**",
  gorsel: `<table class="tablo"><tr><th>Sıra numarası</th><td>1</td><td>2</td><td>3</td><td>…</td><td>n</td></tr><tr><th>Bir biletin fiyatı (TL)</th><td>388</td><td>376</td><td>364</td><td>…</td><td>400 − 12n</td></tr></table>`,
  secenekler: ["[[3|8]]", "[[5|12]]", "[[7|12]]", "[[5|8]]"],
  dogru: 0,
  hatalar: [
    null,
    "Sınır dâhil edildi: 15. sıra da sayılarak 10 sıra bulundu ([[10|24]] = [[5|12]]). 15. sıradaki bilet tam 220 TL'dir; 220 TL'den az değildir.",
    "Eşitsizliğin yönü çevrilmedi: −12n < −180 eşitsizliğinde iki taraf −12'ye bölünürken yön değiştirilmeyip n < 15 alındı ve 14 sıra sayıldı ([[14|24]] = [[7|12]]). Oysa öndeki sıralar daha pahalıdır.",
    "İstenen olayın tersi hesaplandı: 1'den 15'e kadar olan 15 sıra sayıldı ([[15|24]] = [[5|8]]). Bu sıralardaki biletler 220 TL ya da daha pahalıdır; soru 220 TL'den ucuz olanları soruyor."
  ],
  aciklama: `Bir eşitsizliğin iki tarafı negatif bir sayıyla çarpılır ya da bölünürse eşitsizlik yön değiştirir. Bir olayın olma olasılığı ise istenen durumların sayısının bütün olası durumların sayısına oranıdır.
Adım 1: Eşitsizliği kur. Tabloya göre n numaralı sıradaki bir biletin fiyatı 400 − 12n TL'dir ve bu fiyat 220 TL'den az olmalıdır: 400 − 12n < 220.
Adım 2: İki taraftan 400 çıkar: −12n < −180.
Adım 3: İki tarafı −12'ye böl. Negatif bir sayıya böldüğün için eşitsizlik yön değiştirir: n > 15.
Adım 4: Sıra numaraları 1'den 24'e kadardır. 15'ten büyük olanlar 16, 17, …, 24'tür; bunlar 24 − 15 = 9 sıradır.
Adım 5: 24 kartın her birinin çekilme şansı eşittir. Olasılık [[9|24]] = [[3|8]] olur.
Sağlama: 15. sıradaki bilet 400 − 12 · 15 = 220 TL'dir; 220, 220'den az olmadığı için bu sıra sayılmaz. 16. sıradaki bilet 400 − 12 · 16 = 208 TL'dir ve koşula uyar.
Sık yapılan hata: −12'ye bölerken eşitsizliğin yönünü çevirmeyi unutup n < 15 bulmak. Sahneden uzaklaştıkça fiyat düştüğüne göre ucuz biletler arka sıralarda olmalıdır; sonucunu böyle denetleyebilirsin.
Cevap A.`
},
{
  id: "dn12-mat-03",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.2",
  zorluk: 4,
  soru: "Bir belediyenin otobüs filosu dizel, doğal gazlı, elektrikli ve hibrit otobüslerden oluşmaktadır. Filodaki otobüs sayılarının türlere göre dağılımı Grafik 1'de gösterilmiştir. Bu filoda 120 elektrikli otobüs vardır.\nBelediye, eskiyen dizel otobüslerin bir kısmını filodan çıkarmıştır. Filoya yeni otobüs alınmamış, öteki türlerdeki otobüslerin sayısı da değişmemiştir. Filonun yeni dağılımı Grafik 2'de gösterilmiştir.\n**Buna göre filodan kaç dizel otobüs çıkarılmıştır?**",
  gorsel: `<svg viewBox="0 0 560 262" role="img" aria-label="İki daire grafiği. Grafik 1, filonun ilk dağılımı: dizel 144 derece, doğal gazlı 108 derece, elektrikli 72 derece, hibrit 36 derece. Grafik 2, filonun yeni dağılımı: dizel 120 derece; doğal gazlı, elektrikli ve hibrit dilimlerinin açıları yazılmamış."><text x="140" y="22" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik 1: Filonun İlk Dağılımı</text><path d="M122 150 L122 72 A78 78 0 0 1 167.8 86.9 Z" fill="var(--vurgu)" fill-opacity="0.22" stroke="currentColor" stroke-width="1.5"/><path d="M122 150 L167.8 86.9 A78 78 0 0 1 196.2 174.1 Z" fill="var(--vurgu2)" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><path d="M122 150 L196.2 174.1 A78 78 0 0 1 47.8 174.1 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M122 150 L47.8 174.1 A78 78 0 0 1 122 72 Z" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/><text x="148.9" y="65.3" font-size="14" font-weight="bold" fill="currentColor" text-anchor="start">Hibrit</text><text x="137.9" y="106" font-size="15" fill="currentColor" text-anchor="middle">36°</text><text x="204.7" y="128.1" font-size="14" font-weight="bold" fill="currentColor" text-anchor="start">Elektrikli</text><text x="171" y="139.1" font-size="15" fill="currentColor" text-anchor="middle">72°</text><text x="122" y="191.7" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Dizel</text><text x="122" y="208.7" font-size="15" fill="currentColor" text-anchor="middle">144°</text><text x="85.4" y="111.4" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Doğal</text><text x="85.4" y="128.4" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">gazlı</text><text x="85.4" y="145.4" font-size="15" fill="currentColor" text-anchor="middle">108°</text><text x="420" y="22" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik 2: Filonun Yeni Dağılımı</text><path d="M397 150 L397 72 A78 78 0 0 1 447.1 90.2 Z" fill="var(--vurgu)" fill-opacity="0.22" stroke="currentColor" stroke-width="1.5"/><path d="M397 150 L447.1 90.2 A78 78 0 0 1 464.5 189 Z" fill="var(--vurgu2)" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><path d="M397 150 L464.5 189 A78 78 0 0 1 329.5 189 Z" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M397 150 L329.5 189 A78 78 0 0 1 397 72 Z" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/><text x="426.8" y="66.2" font-size="14" font-weight="bold" fill="currentColor" text-anchor="start">Hibrit</text><text x="482.7" y="139.9" font-size="14" font-weight="bold" fill="currentColor" text-anchor="start">Elektrikli</text><text x="397" y="191.7" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Dizel</text><text x="397" y="208.7" font-size="15" fill="currentColor" text-anchor="middle">120°</text><text x="357.8" y="123.9" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Doğal</text><text x="357.8" y="140.9" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">gazlı</text></svg>`,
  secenekler: ["180", "60", "40", "36"],
  dogru: 1,
  hatalar: [
    "Son adım atlandı: 180, filoda kalan dizel otobüs sayısıdır. Çıkarılan otobüsleri bulmak için bu sayı baştaki 240 dizel otobüsten çıkarılmalıydı.",
    null,
    "Toplam otobüs sayısı değişmemiş sayıldı: dizel dilimi 144° − 120° = 24° küçüldü diye 600 · [[24|360]] = 40 bulundu. Otobüsler çıkınca toplam 540'a düşer; Grafik 2'deki açılar bu yeni toplama göredir.",
    "Yeni toplam (540) bulundu ama iki grafiğin açı farkı bu toplama uygulandı: 540 · [[24|360]] = 36. İki grafiğin bütünü farklı olduğundan açılar birbirinden çıkarılamaz; önce otobüs sayıları bulunur, sonra onlar çıkarılır."
  ],
  aciklama: `Daire grafiğinde bir dilimin merkez açısı, o dilimin bütün içindeki payıyla orantılıdır. Bütün değişirse aynı sayıdaki otobüsün açısı da değişir; bu yüzden iki ayrı grafiğin açıları doğrudan birbirinden çıkarılamaz.
Adım 1: Grafik 1'den toplam otobüs sayısını bul. Elektrikli dilimi 72°'dir ve [[72|360]] = [[1|5]] olduğundan elektrikli otobüsler filonun beşte biridir. Toplam: 120 · 5 = 600 otobüs.
Adım 2: Dizel dilimi 144°'dir ve [[144|360]] = [[2|5]] eder. Dizel otobüs sayısı 600 · [[2|5]] = 240, öteki üç türün toplamı 600 − 240 = 360 otobüstür.
Adım 3: Grafik 2'de dizel dilimi 120°'dir; öteki üç türün dilimleri toplam 360° − 120° = 240° eder. Bu türlerdeki 360 otobüsün sayısı değişmediğine göre yeni grafikte 240°, 360 otobüsü gösterir.
Adım 4: 240° 360 otobüsü gösteriyorsa 120° bunun yarısını gösterir: filoda 180 dizel otobüs kalmıştır. (Yeni toplam 360 + 180 = 540 otobüstür.)
Adım 5: Çıkarılan dizel otobüs sayısı 240 − 180 = 60'tır.
Sağlama: Yeni filoda dizelin payı [[180|540]] = [[1|3]] olur ve [[1|3]] · 360° = 120° eder; Grafik 2 ile uyumludur.
Sık yapılan hata: Dizel dilimi 24° küçüldü diye 600 otobüsün 24°'lik payını (40 otobüs) almak. Otobüsler çıkınca toplam da azalır; Grafik 2'deki 120°, 600'ün değil 540'ın üçte biridir.
Cevap B.`
},
{
  id: "dn12-mat-04",
  ders: "matematik",
  konu: "ucgenler",
  kazanim: "M.8.3.1.5",
  zorluk: 4,
  soru: "Bir okul yerleşkesindeki A bloğu 24 m, B bloğu 20 m yüksekliğindedir. İki bloğun arasındaki avlunun zemini yataydır; blokların avluya bakan duvarları yere diktir ve bu duvarların dipleri arasındaki uzaklık 22 m'dir. Her bloğun avluya bakan duvarının en üst noktasında bir alıcı anten bulunmaktadır.\nOkul yönetimi avluya bir kablosuz ağ vericisi yerleştirecektir. Verici, şekildeki gibi iki duvarın diplerini birleştiren doğru parçasının üzerindeki bir X noktasına, zemine konacaktır. Sinyalin iki bloğa eşit güçte ulaşması için X noktasının iki alıcıya olan uzaklıkları birbirine eşit olmalıdır.\n**Buna göre X noktası, A bloğunun duvarının dibinden kaç metre uzakta olmalıdır?**",
  gorsel: `<svg viewBox="0 0 560 300" role="img" aria-label="Yatay avlunun iki yanında yere dik duran iki blok. Soldaki A bloğu 24 metre, sağdaki B bloğu 20 metre yüksekliğinde; avluya bakan duvarların dipleri arası 22 metre. Her bloğun avluya bakan duvarının en üst noktasında bir alıcı var. Avlunun zeminindeki X noktası kesikli çizgilerle iki alıcıya bağlanmış. Şekil ölçekli değildir."><line x1="20" y1="236" x2="540" y2="236" stroke="currentColor" stroke-width="2"/><rect x="80" y="44" width="84" height="192" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="340" y="76" width="84" height="160" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><path d="M164 224 H176 V236 M340 224 H328 V236" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="236" y1="236" x2="164" y2="44" stroke="var(--vurgu)" stroke-width="2.5" stroke-dasharray="7 5"/><line x1="236" y1="236" x2="340" y2="76" stroke="var(--vurgu)" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="164" cy="44" r="5.5" fill="var(--vurgu2)" stroke="currentColor" stroke-width="1.2"/><circle cx="340" cy="76" r="5.5" fill="var(--vurgu2)" stroke="currentColor" stroke-width="1.2"/><circle cx="236" cy="236" r="5.5" fill="var(--vurgu)"/><g font-size="14" fill="currentColor"><text x="174" y="36">alıcı</text><text x="330" y="68" text-anchor="end">alıcı</text></g><g font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle"><text x="122" y="145">A bloğu</text><text x="382" y="161">B bloğu</text><text x="236" y="258">X</text></g><line x1="64" y1="44" x2="64" y2="236" stroke="currentColor" stroke-width="1.2"/><path d="M59 53 L64 44 L69 53 M59 227 L64 236 L69 227" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="56" y="145" font-size="16" fill="currentColor" text-anchor="end">24 m</text><line x1="440" y1="76" x2="440" y2="236" stroke="currentColor" stroke-width="1.2"/><path d="M435 85 L440 76 L445 85 M435 227 L440 236 L445 227" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="448" y="161" font-size="16" fill="currentColor">20 m</text><line x1="164" y1="274" x2="340" y2="274" stroke="currentColor" stroke-width="1.2"/><path d="M173 269 L164 274 L173 279 M331 269 L340 274 L331 279" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M164 240 V280 M340 240 V280" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><text x="292" y="294" font-size="16" fill="currentColor" text-anchor="middle">22 m</text><text x="540" y="24" font-size="14" fill="currentColor" text-anchor="end">Şekil ölçekli değildir.</text></svg>`,
  secenekler: ["15", "11", "10", "7"],
  dogru: 3,
  hatalar: [
    "Bilinmeyen yanlış bloğa yazıldı: 15 m, X noktasının B bloğunun dibine olan uzaklığıdır (22 − 7). A bloğundaki alıcı daha yüksekte olduğu için X noktası A bloğuna daha yakın olmalıdır.",
    "Verici avlunun tam ortasına kondu (22 : 2 = 11). Bloklar eşit yükseklikte olsaydı bu doğru olurdu; burada 11^{2} + 24^{2} = 697 ve 11^{2} + 20^{2} = 521 çıkar, uzaklıklar eşit olmaz.",
    "Avlu, blok yükseklikleriyle orantılı bölündü: 22 m, 24 ile 20'nin oranına göre paylaştırılıp A bloğunun yanına 10 m verildi. Eşitlik orantıyla değil Pisagor bağıntısıyla kurulur: 10^{2} + 24^{2} = 676 iken 12^{2} + 20^{2} = 544 eder.",
    null
  ],
  aciklama: `Pisagor bağıntısı: Bir dik üçgende dik kenarların uzunluklarının kareleri toplamı, hipotenüsün uzunluğunun karesine eşittir. Tam kare özdeşliği: (a − b)^{2} = a^{2} − 2ab + b^{2}.
Adım 1: X noktasının A bloğunun dibine uzaklığına x metre de. Dipler arası 22 m olduğundan X'in B bloğunun dibine uzaklığı (22 − x) metredir.
Adım 2: Duvarlar yere dik olduğundan iki dik üçgen oluşur. A tarafında dik kenarlar x ve 24, B tarafında dik kenarlar (22 − x) ve 20'dir; hipotenüsler X'in alıcılara olan uzaklıklarıdır.
Adım 3: Uzaklıklar eşitse kareleri de eşittir: x^{2} + 24^{2} = (22 − x)^{2} + 20^{2}.
Adım 4: Özdeşliği aç: (22 − x)^{2} = 484 − 44x + x^{2}. Denklem x^{2} + 576 = 484 − 44x + x^{2} + 400 olur.
Adım 5: İki taraftaki x^{2} birbirini götürür: 576 = 884 − 44x. Buradan 44x = 308 ve x = 7 bulunur.
Sağlama: A tarafında 7^{2} + 24^{2} = 49 + 576 = 625, B tarafında 15^{2} + 20^{2} = 225 + 400 = 625 olur. İki uzaklık da √{625} = 25 m'dir.
Sık yapılan hata: Vericiyi avlunun ortasına koymak. A bloğundaki alıcı daha yüksekte olduğundan, uzaklıkların eşitlenmesi için verici A bloğuna daha yakın olmalıdır.
Cevap D.`
}
);
