// Deneme 5 (Aylık deneme, 14 Eylül 2026 - 12 Şubat 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Cebirsel ifadeler + denklem 1 (M.8.2.1.2), Olasılık + koordinat sistemi 1 (M.8.5.1.5), Veri analizi + denklem 1 (M.8.4.1.1), Özdeşlik + çarpanlar 1 (M.8.2.1.3)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-5"] = window.LGS_DENEME["deneme-5"] || []).push(
{
  id: "dn5-mat-01",
  ders: "matematik",
  konu: "cebirsel-ifadeler",
  kazanim: "M.8.2.1.2",
  zorluk: 3,
  soru: "Bir fidanlıkta domates fideleri, gözlü fide tepsilerinde yetiştirilmektedir. Kare biçimli eski tepside x sıra ve her sırada x göz vardır. Fidanlık, raflara daha iyi sığdığı için dikdörtgen biçimli yeni tepsilere geçmiştir. Yeni tepsinin sıra sayısı eski tepsininkinden 4 eksik, bir sırasındaki göz sayısı ise eski tepsininkinden 6 fazladır. İki tepsideki toplam göz sayısı birbirine eşittir.\n**Buna göre yeni tepside kaç sıra vardır?**",
  gorsel: `<svg viewBox="0 0 560 225" role="img" aria-label="Eski ve yeni fide tepsisinin sıra ve göz sayıları"><rect x="80" y="60" width="120" height="120" rx="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="96" cy="76" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="96" cy="92" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="96" cy="108" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="112" cy="76" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="112" cy="92" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="112" cy="108" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="128" cy="76" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="128" cy="92" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="128" cy="108" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="144" cy="92" r="1.8" fill="currentColor"/><circle cx="112" cy="122" r="1.8" fill="currentColor"/><circle cx="152" cy="92" r="1.8" fill="currentColor"/><circle cx="112" cy="128" r="1.8" fill="currentColor"/><circle cx="160" cy="92" r="1.8" fill="currentColor"/><circle cx="112" cy="134" r="1.8" fill="currentColor"/><rect x="340" y="80" width="180" height="80" rx="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="356" cy="96" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="356" cy="112" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="356" cy="128" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="372" cy="96" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="372" cy="112" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="372" cy="128" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="388" cy="96" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="388" cy="112" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="388" cy="128" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="404" cy="112" r="1.8" fill="currentColor"/><circle cx="372" cy="142" r="1.8" fill="currentColor"/><circle cx="412" cy="112" r="1.8" fill="currentColor"/><circle cx="372" cy="148" r="1.8" fill="currentColor"/><circle cx="420" cy="112" r="1.8" fill="currentColor"/><circle cx="372" cy="154" r="1.8" fill="currentColor"/><g font-size="15" fill="currentColor"><text x="140" y="48" text-anchor="middle">Her sırada x göz</text><text x="72" y="125" text-anchor="end">x sıra</text><text x="430" y="68" text-anchor="middle">Her sırada (x + 6) göz</text><text x="332" y="125" text-anchor="end">(x − 4) sıra</text><text x="140" y="208" text-anchor="middle" font-weight="bold">Eski tepsi</text><text x="430" y="208" text-anchor="middle" font-weight="bold">Yeni tepsi</text></g></svg>`,
  secenekler: ["20", "18", "12", "8"],
  dogru: 3,
  hatalar: [
    "Denklemin son adımında 2'ye bölme unutuldu: 2x − 24 = 0 eşitliğinden x = 24 bulunup 24 − 4 = 20 denildi. Oysa 2x = 24 ise x = 12'dir.",
    "x doğru bulundu ama sorulan karıştırıldı: 12 + 6 = 18, yeni tepsinin bir sırasındaki göz sayısıdır. Sıra sayısı 12 − 4 = 8'dir.",
    "Ara sonuç cevap sanıldı: x = 12, eski tepsinin sıra sayısıdır. Yeni tepsinin sıra sayısı bundan 4 eksiktir.",
    null
  ],
  aciklama: `Sıra sayısı ile bir sıradaki göz sayısını çarparsan tepsideki toplam göz sayısını bulursun. İki tepsinin göz sayıları eşit olduğundan bu iki çarpımı birbirine eşitleyip bir denklem kurabilirsin.
Adım 1: Eski tepside x sıra ve her sırada x göz vardır: toplam x · x = x^{2} göz.
Adım 2: Yeni tepside (x − 4) sıra ve her sırada (x + 6) göz vardır: toplam (x − 4)(x + 6) göz. Çarpımı aç: (x − 4)(x + 6) = x^{2} + 6x − 4x − 24 = x^{2} + 2x − 24.
Adım 3: Göz sayıları eşittir: x^{2} + 2x − 24 = x^{2}. İki taraftan x^{2} çıkarılınca birinci dereceden bir denklem kalır: 2x − 24 = 0. Buradan 2x = 24 ve x = 12 bulunur.
Adım 4: Yeni tepsinin sıra sayısı x − 4 = 12 − 4 = 8'dir.
Sağlama: Eski tepside 12 · 12 = 144 göz vardır. Yeni tepside 8 sıra ve her sırada 12 + 6 = 18 göz vardır: 8 · 18 = 144. İki sayı eşittir.
Sık yapılan hata: x'i bulunca durmak. Soru x'i değil, yeni tepsinin sıra sayısını soruyor.
Cevap D.`
},
{
  id: "dn5-mat-02",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 3,
  soru: "Bir meydandaki kuru havuzun zeminine şekildeki gibi bir koordinat sistemi çizilmiş ve koordinatları tam sayı olan 48 noktanın her birine birer fıskiye yerleştirilmiştir. Şekilde her fıskiye bir nokta ile gösterilmiştir. Akşam gösterisinde bilgisayar bu fıskiyelerden birini rastgele seçip çalıştırmaktadır; her fıskiyenin seçilme şansı eşittir.\n**Buna göre çalışan fıskiyenin, koordinat sisteminin IV. bölgesinde olma olasılığı kaçtır?**",
  gorsel: `<svg viewBox="0 0 480 370" role="img" aria-label="Koordinat sisteminde tam sayı koordinatlı 48 noktadaki fıskiyeler"><g stroke="currentColor" stroke-width="1" opacity="0.22"><line x1="65" y1="40" x2="65" y2="340"/><line x1="115" y1="40" x2="115" y2="340"/><line x1="165" y1="40" x2="165" y2="340"/><line x1="265" y1="40" x2="265" y2="340"/><line x1="315" y1="40" x2="315" y2="340"/><line x1="365" y1="40" x2="365" y2="340"/><line x1="415" y1="40" x2="415" y2="340"/><line x1="40" y1="315" x2="440" y2="315"/><line x1="40" y1="265" x2="440" y2="265"/><line x1="40" y1="165" x2="440" y2="165"/><line x1="40" y1="115" x2="440" y2="115"/><line x1="40" y1="65" x2="440" y2="65"/></g><g stroke="currentColor" stroke-width="2" fill="none"><line x1="28" y1="215" x2="456" y2="215"/><polyline points="448,209 456,215 448,221"/><line x1="215" y1="350" x2="215" y2="24"/><polyline points="209,32 215,24 221,32"/></g><g font-size="15" fill="currentColor" font-style="italic"><text x="462" y="220">x</text><text x="226" y="30">y</text></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="58" y="238">−3</text><text x="108" y="238">−2</text><text x="158" y="238">−1</text><text x="258" y="238">1</text><text x="308" y="238">2</text><text x="358" y="238">3</text><text x="408" y="238">4</text></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="203" y="320">−2</text><text x="203" y="270">−1</text><text x="203" y="170">1</text><text x="203" y="120">2</text><text x="203" y="70">3</text><text x="203" y="238">0</text></g><g fill="var(--vurgu)"><circle cx="65" cy="315" r="6"/><circle cx="115" cy="315" r="6"/><circle cx="165" cy="315" r="6"/><circle cx="215" cy="315" r="6"/><circle cx="265" cy="315" r="6"/><circle cx="315" cy="315" r="6"/><circle cx="365" cy="315" r="6"/><circle cx="415" cy="315" r="6"/><circle cx="65" cy="265" r="6"/><circle cx="115" cy="265" r="6"/><circle cx="165" cy="265" r="6"/><circle cx="215" cy="265" r="6"/><circle cx="265" cy="265" r="6"/><circle cx="315" cy="265" r="6"/><circle cx="365" cy="265" r="6"/><circle cx="415" cy="265" r="6"/><circle cx="65" cy="215" r="6"/><circle cx="115" cy="215" r="6"/><circle cx="165" cy="215" r="6"/><circle cx="215" cy="215" r="6"/><circle cx="265" cy="215" r="6"/><circle cx="315" cy="215" r="6"/><circle cx="365" cy="215" r="6"/><circle cx="415" cy="215" r="6"/><circle cx="65" cy="165" r="6"/><circle cx="115" cy="165" r="6"/><circle cx="165" cy="165" r="6"/><circle cx="215" cy="165" r="6"/><circle cx="265" cy="165" r="6"/><circle cx="315" cy="165" r="6"/><circle cx="365" cy="165" r="6"/><circle cx="415" cy="165" r="6"/><circle cx="65" cy="115" r="6"/><circle cx="115" cy="115" r="6"/><circle cx="165" cy="115" r="6"/><circle cx="215" cy="115" r="6"/><circle cx="265" cy="115" r="6"/><circle cx="315" cy="115" r="6"/><circle cx="365" cy="115" r="6"/><circle cx="415" cy="115" r="6"/><circle cx="65" cy="65" r="6"/><circle cx="115" cy="65" r="6"/><circle cx="165" cy="65" r="6"/><circle cx="215" cy="65" r="6"/><circle cx="265" cy="65" r="6"/><circle cx="315" cy="65" r="6"/><circle cx="365" cy="65" r="6"/><circle cx="415" cy="65" r="6"/></g></svg>`,
  secenekler: ["[[1|6]]", "[[3|16]]", "[[1|4]]", "[[5|16]]"],
  dogru: 0,
  hatalar: [
    null,
    "Bölgeler saat yönünde numaralandı: sol üstteki II. bölgenin 9 fıskiyesi sayılıp [[9|48]] = [[3|16]] bulundu. Numaralama saatin tersi yönündedir; IV. bölge sağ alttadır.",
    "Dört bölgede eşit sayıda fıskiye olduğu sanılıp noktalar sayılmadan [[1|4]] denildi. Oysa bölgelerdeki fıskiye sayıları farklıdır (12, 9, 6 ve 8); 13 fıskiye de eksenlerin üzerindedir.",
    "Eksenlerin üzerindeki fıskiyeler de IV. bölgeye katıldı: 5 · 3 = 15 nokta sayılıp [[15|48]] = [[5|16]] bulundu. Eksenlerin üzerindeki noktalar hiçbir bölgede sayılmaz."
  ],
  aciklama: `Koordinat sisteminde eksenler düzlemi dört bölgeye ayırır. Bölgeler sağ üstten başlanarak saatin tersi yönünde numaralanır: I. bölge sağ üst, II. bölge sol üst, III. bölge sol alt, IV. bölge sağ alttır. Eksenlerin üzerindeki noktalar hiçbir bölgede sayılmaz. Bir olayın olasılığı, istenen durumların sayısının bütün durumların sayısına oranıdır.
Adım 1: IV. bölgedeki noktaların apsisi (x) pozitif, ordinatı (y) negatiftir.
Adım 2: Şekildeki noktalarda pozitif apsisler 1, 2, 3 ve 4; negatif ordinatlar −1 ve −2'dir. IV. bölgede 4 · 2 = 8 fıskiye vardır.
Adım 3: Bütün fıskiyelerin sayısı 48'dir (8 sütun, 6 satır: 8 · 6 = 48).
Adım 4: Olasılık [[8|48]] = [[1|6]] olur.
Sağlama: I. bölgede 4 · 3 = 12, II. bölgede 3 · 3 = 9, III. bölgede 3 · 2 = 6, IV. bölgede 8 fıskiye vardır. x ekseninin üzerinde 8, y ekseninin üzerinde 6 fıskiye bulunur; orijindeki fıskiye iki eksende de sayıldığından eksenlerin üzerinde 8 + 6 − 1 = 13 fıskiye vardır. 12 + 9 + 6 + 8 + 13 = 48.
Sık yapılan hata: (3, 0) ya da (0, −2) gibi eksen üzerindeki noktaları da bir bölgeye katmak.
Cevap A.`
},
{
  id: "dn5-mat-03",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.1",
  zorluk: 4,
  soru: "Bir okulun okuma şenliğinde, hafta içi beş günde okuduğu sayfa sayılarının aritmetik ortalaması ile ortancası (medyanı) birbirine eşit olan öğrencilere \"Dengeli Okur\" rozeti verilmektedir.\nElif ile Kerem'in bu beş günde okudukları sayfa sayıları aşağıdaki sütun grafiğinde gösterilmiştir. Kerem'in cuma günü okuduğu sayfa sayısı grafiğe işlenmemiştir. Şenliğin sonunda Elif de Kerem de rozet almıştır. Ayrıca Kerem'in cuma günü okuduğu sayfa sayısı, Elif'in cuma günü okuduğu sayfa sayısından fazladır.\n**Buna göre Kerem cuma günü kaç sayfa okumuştur?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="Elif ile Kerem'in beş günde okudukları sayfa sayıları"><text x="20" y="36" font-size="14" fill="currentColor">Sayfa sayısı</text><rect x="330" y="14" width="18" height="18" fill="var(--vurgu)"/><text x="354" y="28" font-size="15" fill="currentColor">Elif</text><rect x="430" y="14" width="18" height="18" fill="var(--vurgu2)"/><text x="454" y="28" font-size="15" fill="currentColor">Kerem</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35"><line x1="70" y1="260" x2="530" y2="260"/><line x1="70" y1="220" x2="530" y2="220"/><line x1="70" y1="180" x2="530" y2="180"/><line x1="70" y1="140" x2="530" y2="140"/><line x1="70" y1="100" x2="530" y2="100"/><line x1="70" y1="60" x2="530" y2="60"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="305">0</text><text x="62" y="265">4</text><text x="62" y="225">8</text><text x="62" y="185">12</text><text x="62" y="145">16</text><text x="62" y="105">20</text><text x="62" y="65">24</text></g><rect x="80" y="140" width="34" height="160" fill="var(--vurgu)"/><rect x="118" y="150" width="34" height="150" fill="var(--vurgu2)"/><rect x="172" y="200" width="34" height="100" fill="var(--vurgu)"/><rect x="210" y="180" width="34" height="120" fill="var(--vurgu2)"/><rect x="264" y="80" width="34" height="220" fill="var(--vurgu)"/><rect x="302" y="100" width="34" height="200" fill="var(--vurgu2)"/><rect x="356" y="160" width="34" height="140" fill="var(--vurgu)"/><rect x="394" y="120" width="34" height="180" fill="var(--vurgu2)"/><rect x="448" y="120" width="34" height="180" fill="var(--vurgu)"/><g font-size="14" fill="currentColor" text-anchor="middle"><text x="97" y="134">16</text><text x="135" y="144">15</text><text x="189" y="194">10</text><text x="227" y="174">12</text><text x="281" y="74">22</text><text x="319" y="94">20</text><text x="373" y="154">14</text><text x="411" y="114">18</text><text x="465" y="114">18</text><text x="503" y="288" font-size="20" font-weight="bold">?</text></g><line x1="70" y1="300" x2="530" y2="300" stroke="currentColor" stroke-width="2"/><line x1="70" y1="48" x2="70" y2="300" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="116" y="325">Pazartesi</text><text x="208" y="325">Salı</text><text x="300" y="325">Çarşamba</text><text x="392" y="325">Perşembe</text><text x="484" y="325">Cuma</text></g></svg>`,
  secenekler: ["10", "15", "25", "35"],
  dogru: 2,
  hatalar: [
    "Tek durum incelendi: Kerem'in ortancası 15 kabul edilip (65 + x) : 5 = 15 eşitliğinden x = 10 bulundu. Bu değer rozet kuralını sağlar; ama Kerem cuma günü Elif'ten (18 sayfa) fazla okumuştur, 10 olamaz.",
    "Kural yanlış okundu: Kerem'in ortalaması Elif'in ortalamasına (16) eşitlenip (65 + x) : 5 = 16 eşitliğinden x = 15 bulundu. Kural, her öğrencinin kendi ortalaması ile kendi ortancasını karşılaştırır.",
    null,
    "Ortanca, veriler sıralanmadan bulundu: haftanın ortasındaki çarşamba gününün değeri (20) ortanca sanılıp (65 + x) : 5 = 20 eşitliğinden x = 35 bulundu. Ortanca için veriler önce küçükten büyüğe sıralanır."
  ],
  aciklama: `Aritmetik ortalama, verilerin toplamının veri sayısına bölümüdür. Ortanca (medyan), veriler küçükten büyüğe sıralandığında tam ortada kalan değerdir; beş veride sıralamanın 3. değeridir.
Adım 1: Grafikten Kerem'in ilk dört gününü oku: 15, 12, 20 ve 18 sayfa. Toplamları 65'tir. Cuma günü okuduğu sayfa sayısına x dersen ortalama (65 + x) : 5 olur.
Adım 2: Elif cuma günü 18 sayfa okumuştur. Kerem daha fazla okuduğuna göre x, 18'den büyüktür.
Adım 3: Kerem'in verilerini sırala. x, 18'den büyük olduğundan 12, 15 ve 18 sıralamanın ilk üç değeridir; 20 ile x son iki sıradadır. Sıralamanın 3. değeri, yani ortanca 18'dir.
Adım 4: Rozet kuralına göre ortalama ortancaya eşittir: (65 + x) : 5 = 18. İki tarafı 5 ile çarp: 65 + x = 90. Buradan x = 25 bulunur.
Sağlama: Kerem'in verileri sıralanınca 12, 15, 18, 20, 25 olur. Toplam 90, ortalama 90 : 5 = 18, ortanca 18; kural sağlanır ve 25, 18'den büyüktür. Elif'e de bak: 10, 14, 16, 18, 22 sıralamasında ortanca 16, ortalama 80 : 5 = 16; o da rozeti hak etmiştir.
Sık yapılan hata: Bilinmeyen değerin sıralamadaki yerini düşünmeden ortancayı seçmek. x küçük olsaydı ortanca 15 olur ve x = 10 çıkardı; bu değer kuralı sağlar ama "Elif'ten fazla" koşuluna uymaz.
Cevap C.`
},
{
  id: "dn5-mat-04",
  ders: "matematik",
  konu: "cebirsel-ifadeler",
  kazanim: "M.8.2.1.3",
  zorluk: 4,
  soru: "Bir belediye, kare biçimli bir meydanın zeminini kare biçimli eş parke taşlarıyla döşeyecektir. Meydanın ortasında kare biçimli bir çim alan vardır ve çim alana taş döşenmeyecektir. Şekilde, meydanın ve çim alanın birer kenarı boyunca yan yana kaç taş sığdığı gösterilmiştir. Taşlar kesilmeden ve aralarında boşluk bırakılmadan döşenecek, meydanın çim alan dışında kalan bölümü tamamen kaplanacaktır.\nTaşlar, her birinde eşit sayıda taş bulunan paletlerle getirilecektir. Getirilen taşların tamamı kullanılacak, hiç taş artmayacaktır.\n**Buna göre bir paletteki taş sayısı aşağıdakilerden hangisi __olamaz__?**",
  gorsel: `<svg viewBox="0 0 420 350" role="img" aria-label="Kare biçimli meydan ve ortasındaki kare biçimli çim alan"><rect x="75" y="20" width="270" height="270" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="150" y="95" width="120" height="120" fill="var(--vurgu2)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5"><line x1="150" y1="231" x2="270" y2="231"/><line x1="150" y1="225" x2="150" y2="237"/><line x1="270" y1="225" x2="270" y2="237"/><line x1="75" y1="306" x2="345" y2="306"/><line x1="75" y1="300" x2="75" y2="312"/><line x1="345" y1="300" x2="345" y2="312"/></g><g font-size="15" fill="currentColor" text-anchor="middle"><text x="210" y="64">Taş döşenecek bölüm</text><text x="210" y="160">Çim alan</text><text x="210" y="253">24 taş</text><text x="210" y="328">54 taş</text></g></svg>`,
  secenekler: ["52", "75", "90", "117"],
  dogru: 1,
  hatalar: [
    "52'nin çarpanları tek bir çarpanın içinde arandı: 52 = 2^{2} · 13 ne 30'u ne de 78'i böler. Oysa 30'daki 2 ile 78'deki 2 · 13 birleşince 52 elde edilir; 2 340 : 52 = 45 palet olur.",
    null,
    "3^{2} gözden kaçtı: 30'da da 78'de de birer tane 3 vardır, çarpımda 3^{2} bulunur. 90 = 2 · 3^{2} · 5 olduğundan 2 340 : 90 = 26 palet olur.",
    "117 asal çarpanlarına ayrılmadan, büyük göründüğü için elendi. 117 = 3^{2} · 13'tür; 3^{2} de 13 de taş sayısının çarpanları arasındadır. 2 340 : 117 = 20 palet olur."
  ],
  aciklama: `Hiç taş artmayacağına göre bir paletteki taş sayısı, toplam taş sayısının bir çarpanı (böleni) olmalıdır. Toplam taş sayısını iki kare farkı özdeşliğiyle kolayca çarpanlarına ayırabilirsin: a^{2} − b^{2} = (a − b)(a + b).
Adım 1: Meydanın tamamına 54 · 54 = 54^{2} taş sığar. Çim alanın kapladığı yere 24 · 24 = 24^{2} taş sığardı. Döşenecek taş sayısı 54^{2} − 24^{2} olur.
Adım 2: İki kare farkını çarpanlarına ayır: 54^{2} − 24^{2} = (54 − 24)(54 + 24) = 30 · 78.
Adım 3: Asal çarpanlarına ayır: 30 = 2 · 3 · 5 ve 78 = 2 · 3 · 13. Taş sayısı 2^{2} · 3^{2} · 5 · 13 olur (2 340 taş).
Adım 4: Seçenekleri asal çarpanlarına ayırıp taş sayısıyla karşılaştır. 52 = 2^{2} · 13: olur. 90 = 2 · 3^{2} · 5: olur. 117 = 3^{2} · 13: olur. 75 = 3 · 5^{2}: iki tane 5 gerekir, taş sayısında ise bir tane 5 vardır; olmaz.
Adım 5: Bir palette 75 taş olamaz.
Sağlama: 2 340 : 52 = 45, 2 340 : 90 = 26 ve 2 340 : 117 = 20 tam bölünür. 75 · 31 = 2 325 ve 75 · 32 = 2 400 olduğundan 2 340, 75'e tam bölünmez.
Sık yapılan hata: Bir sayının çarpan olup olmadığına, asal çarpanlarının üslerine bakmadan karar vermek. Burada 5 vardır ama 5^{2} yoktur.
Cevap B.`
}
);
