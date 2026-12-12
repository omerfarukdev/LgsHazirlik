// Deneme 5 (Aylık deneme, 14 Eylül 2026 - 12 Şubat 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Asitler ve Bazlar + Kimyasal Değişim 1 (F.8.4.4.4), Katı + Sıvı Basıncı 1 (F.8.3.1.1), Kalıtım + DNA Modeli 1 (F.8.2.2.2), Maddenin Isı ile Etkileşimi 1 (F.8.4.5.3)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-5"] = window.LGS_DENEME["deneme-5"] || []).push(
{
  id: "dn5-fen-01",
  ders: "fen",
  konu: "asitler-bazlar",
  kazanim: "F.8.4.4.4",
  zorluk: 3,
  soru: `Bir süt ürünleri atölyesinde, kaynatılıp 43 °C'a kadar soğutulmuş aynı sütten iki özdeş kaba eşit miktarda konmuştur. K kabındaki süte bir kaşık yoğurt mayası karıştırılmış, L kabındaki süte hiçbir şey eklenmemiştir. İki kap da altı saat boyunca 43 °C'ta tutulmuş, kaplardaki sıvıların pH değeri saatte bir ölçülerek grafik çizilmiştir. Altıncı saatin sonunda K kabındaki sıvının koyulaştığı ve ekşi koktuğu, L kabındaki sütün ise görünüşünün ve kokusunun değişmediği gözlenmiştir.
Buna göre;
I. K kabındaki sıvının asitliği, altıncı saatin sonunda başlangıçtakinden daha azdır.
II. L kabındaki ölçümler, K kabındaki pH değişiminin eklenen mayadan kaynaklandığını gösterir.
III. K kabında asit özelliği gösteren yeni madde oluştuğu için kimyasal değişim gerçekleşmiştir.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 330" role="img" aria-label="K ve L kaplarındaki sıvıların pH değerinin altı saat boyunca değişimi">
<text x="280" y="18" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik: Kaplardaki sıvıların pH değerinin zamanla değişimi</text>
<g stroke="currentColor" stroke-opacity="0.2"><line x1="70" y1="40" x2="490" y2="40"/><line x1="70" y1="80" x2="490" y2="80"/><line x1="70" y1="120" x2="490" y2="120"/><line x1="70" y1="160" x2="490" y2="160"/><line x1="70" y1="200" x2="490" y2="200"/><line x1="70" y1="240" x2="490" y2="240"/><line x1="140" y1="40" x2="140" y2="280"/><line x1="210" y1="40" x2="210" y2="280"/><line x1="280" y1="40" x2="280" y2="280"/><line x1="350" y1="40" x2="350" y2="280"/><line x1="420" y1="40" x2="420" y2="280"/><line x1="490" y1="40" x2="490" y2="280"/></g>
<line x1="70" y1="280" x2="490" y2="280" stroke="currentColor" stroke-width="2"/><line x1="70" y1="40" x2="70" y2="280" stroke="currentColor" stroke-width="2"/>
<g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="45">7,0</text><text x="62" y="85">6,5</text><text x="62" y="125">6,0</text><text x="62" y="165">5,5</text><text x="62" y="205">5,0</text><text x="62" y="245">4,5</text><text x="62" y="285">4,0</text></g>
<g font-size="14" fill="currentColor" text-anchor="middle"><text x="70" y="300">0</text><text x="140" y="300">1</text><text x="210" y="300">2</text><text x="280" y="300">3</text><text x="350" y="300">4</text><text x="420" y="300">5</text><text x="490" y="300">6</text><text x="280" y="324">Süre (saat)</text></g>
<text x="18" y="160" font-size="14" fill="currentColor" text-anchor="middle" transform="rotate(-90 18 160)">pH değeri</text>
<polyline points="70,80 140,80 210,120 280,160 350,200 420,240 490,240" fill="none" stroke="var(--vurgu)" stroke-width="3"/>
<line x1="70" y1="80" x2="490" y2="80" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="8 6"/>
<g fill="none" stroke="var(--vurgu2)" stroke-width="2"><rect x="63" y="73" width="14" height="14"/><rect x="133" y="73" width="14" height="14"/><rect x="203" y="73" width="14" height="14"/><rect x="273" y="73" width="14" height="14"/><rect x="343" y="73" width="14" height="14"/><rect x="413" y="73" width="14" height="14"/><rect x="483" y="73" width="14" height="14"/></g>
<g fill="var(--vurgu)"><circle cx="70" cy="80" r="5"/><circle cx="140" cy="80" r="5"/><circle cx="210" cy="120" r="5"/><circle cx="280" cy="160" r="5"/><circle cx="350" cy="200" r="5"/><circle cx="420" cy="240" r="5"/><circle cx="490" cy="240" r="5"/></g>
<g font-size="14" font-weight="bold" fill="currentColor"><text x="504" y="85">L kabı</text><text x="504" y="245">K kabı</text></g>
</svg>`,
  secenekler: ["Yalnız II", "Yalnız III", "II ve III", "I, II ve III"],
  dogru: 2,
  hatalar: [
    "Kimyasal değişimi görmeme: K kabında pH düşmüş, sıvı ekşi kokmuş ve koyulaşmıştır. Kaba sonradan asit eklenmediğine göre asit özellikli madde sütün içinde oluşmuştur; yeni madde oluşması kimyasal değişimdir. III de doğrudur.",
    "Kontrol kabının işini gözden kaçırma: L kabı K ile aynı sütü, aynı sıcaklığı ve aynı süreyi paylaşır, tek farkı mayanın olmamasıdır. L'de pH değişmediği için K'deki değişimin nedeni mayadır; II de doğrudur.",
    null,
    "pH ile asitliği aynı yönde sanma: K kabında pH 6,5'ten 4,5'e düşmüştür. pH küçüldükçe asitlik artar; asitlik azalmamış, artmıştır. I yanlıştır."
  ],
  aciklama: `pH, bir sıvının ne kadar asidik ya da bazik olduğunu gösteren ölçüdür. pH 7 nötrdür; 7'den küçük değerler asit, 7'den büyük değerler baz özelliğini gösterir. pH değeri küçüldükçe asitlik artar.
Adım 1: Grafikten K kabını oku. pH başlangıçta 6,5'tir; birinci saatten sonra düşmeye başlar ve beşinci saatte 4,5'e iner. pH küçüldüğüne göre asitlik azalmamış, artmıştır. I yanlıştır.
Adım 2: K ile L'yi karşılaştır. İki kapta süt, miktar, sıcaklık ve süre aynıdır; tek fark K'ye eklenen mayadır. L'de pH altı saat boyunca 6,5'te kalmıştır. Demek ki pH değerini düşüren sıcaklık ya da bekleme değil, mayadır. Hiçbir şey eklenmeyen böyle bir karşılaştırma kabına kontrol grubu denir. II doğrudur.
Adım 3: K'de pH değerinin düşmesi, sıvıda asit özelliği gösteren maddenin arttığını gösterir. Kaba sonradan asit eklenmediğine göre bu madde sütün içinde oluşmuştur (mayadaki yararlı bakteriler süt şekerini süt asidine dönüştürür). Ekşi koku ve koyulaşma da yeni madde oluştuğunu destekler. Yeni madde oluşan değişim kimyasal değişimdir. III doğrudur.
Sık yapılan hata: "pH düştü, öyleyse asitlik de düştü." diye düşünmek. pH ile asitlik ters yönde değişir: pH değeri 4,5 olan sıvı, pH değeri 6,5 olan sıvıdan daha asidiktir.
Cevap C.`
},
{
  id: "dn5-fen-02",
  ders: "fen",
  konu: "kati-basinci",
  kazanim: "F.8.3.1.1",
  zorluk: 3,
  soru: `Tuna, kumsalda kumun üzerine yatay duran kalın bir tahta levha koymuş, levhanın üstüne de silindir biçimli bir kova ile bir sürahi yerleştirmiştir. Kova da sürahi de yarısına kadar su doludur. Levha kuma bir miktar gömülmüştür. Tuna bu düzenekte dört ayrı işlem yapmayı düşünmektedir. İşlemler bittiğinde kova ile sürahi yine levhanın üstünde durmakta, işlemler sırasında su taşmamaktadır.
(Kumun her yeri aynı özelliktedir. Levhanın kuma uyguladığı basınç, levhanın altındaki her noktada eşit kabul edilecektir.)
**Buna göre aşağıdaki işlemlerden hangisi yapıldığında levhanın kuma uyguladığı basınç değişmezken kovanın tabanına etki eden su basıncı azalır?**`,
  gorsel: `<svg viewBox="0 50 520 200" role="img" aria-label="Kumun üzerindeki tahta levhanın üstünde yarısına kadar su dolu bir kova ve bir sürahi">
<rect x="0" y="190" width="520" height="60" fill="var(--dolgu)"/>
<line x1="0" y1="190" x2="110" y2="190" stroke="currentColor" stroke-width="2"/><line x1="410" y1="190" x2="520" y2="190" stroke="currentColor" stroke-width="2"/>
<rect x="110" y="176" width="300" height="24" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/>
<rect x="151" y="131" width="88" height="44" fill="var(--vurgu)" fill-opacity="0.35"/>
<line x1="151" y1="131" x2="239" y2="131" stroke="var(--vurgu)" stroke-width="2"/>
<path d="M150 86 L150 176 L240 176 L240 86" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="301" y="141" width="48" height="34" fill="var(--vurgu)" fill-opacity="0.35"/>
<line x1="301" y1="141" x2="349" y2="141" stroke="var(--vurgu)" stroke-width="2"/>
<path d="M292 100 L300 106 L300 176 L350 176 L350 106" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M350 120 C374 120 374 160 350 160" fill="none" stroke="currentColor" stroke-width="2"/>
<g font-size="14" fill="currentColor" text-anchor="middle"><text x="195" y="76">Kova</text><text x="328" y="90">Sürahi</text><text x="195" y="158">Su</text><text x="325" y="163">Su</text><text x="55" y="226">Kum</text></g>
<text x="418" y="182" font-size="14" fill="currentColor">Tahta levha</text>
</svg>`,
  secenekler: [
    "Kovadaki suyun bir kısmını levhanın dışına, kuma dökmek",
    "Sürahideki suyun bir kısmını kovanın içine boşaltmak",
    "Levhayı, aynı ağırlıkta ama daha geniş bir levhayla değiştirmek",
    "Kovadaki suyun bir kısmını sürahinin içine boşaltmak"
  ],
  dogru: 3,
  hatalar: [
    "Ağırlık değişimini gözden kaçırma: kuma dökülen su levhanın üstünden ayrılır, levhanın taşıdığı toplam ağırlık azalır. Bu yüzden levhanın kuma uyguladığı basınç da azalır; \"değişmez\" koşulu sağlanmaz.",
    "Yönü ters kurma: su levhanın üstünde kaldığı için kuma uygulanan basınç değişmez; ancak kovadaki su yükselir ve kovanın tabanındaki su basıncı azalmaz, artar.",
    "Katı basıncı ile sıvı basıncını karıştırma: levha genişleyince kuma değen yüzey büyür, kuma uygulanan basınç azalır. Kovadaki su yüksekliği değişmediği için tabandaki su basıncı aynı kalır; iki koşul da sağlanmaz.",
    null
  ],
  aciklama: `Katı basıncı, yüzeye dik etki eden kuvvet (ağırlık) arttıkça artar, temas eden yüzey büyüdükçe azalır. Sıvı basıncı ise sıvının derinliğine ve cinsine bağlıdır; kabın genişliğine ya da kaptaki sıvı miktarına bağlı değildir.
Adım 1: Levhanın kuma uyguladığı basıncı iki şey belirler: levhanın ve üstündeki her şeyin toplam ağırlığı ile levhanın kuma değen yüzeyi. Kovanın tabanındaki su basıncını belirleyen ise kovadaki suyun yüksekliğidir.
Adım 2 (A): Su kuma dökülürse levhanın taşıdığı ağırlık azalır; kuma uygulanan basınç azalır. İstenen "değişmez" koşulu sağlanmaz.
Adım 3 (B): Su sürahiden kovaya geçerse toplam ağırlık aynı kalır, kuma uygulanan basınç değişmez. Ama kovadaki su yükselir; tabandaki su basıncı artar.
Adım 4 (C): Daha geniş levha, aynı ağırlığı daha büyük yüzeye yayar; kuma uygulanan basınç azalır. Kovadaki su yüksekliği değişmediği için su basıncı da değişmez.
Adım 5 (D): Su kovadan sürahiye geçer ama levhanın üstünde kalır. Toplam ağırlık ve kuma değen yüzey aynı olduğundan kuma uygulanan basınç değişmez. Kovadaki su alçaldığı için tabandaki su basıncı azalır. İki koşul da sağlanır.
Sık yapılan hata: Kovadan su eksilince kuma uygulanan basıncın da azalacağını düşünmek. Su levhanın üstünden ayrılmadıkça levhanın taşıdığı ağırlık değişmez.
Cevap D.`
},
{
  id: "dn5-fen-03",
  ders: "fen",
  konu: "kalitim",
  kazanim: "F.8.2.2.2",
  zorluk: 4,
  soru: `Bezelyede bakla rengini belirleyen genin iki çeşidi vardır: yeşil bakla geni (Y) baskın, sarı bakla geni (y) çekiniktir. Bir araştırmacı, bu iki genin baz diziliminin yalnızca altı bazlık kısa bir bölgede birbirinden farklı olduğunu bilmektedir. Araştırmacı, üç bezelye bitkisinin her birinde anneden ve babadan gelen bakla rengi genlerinin bu bölgesindeki bazları sırasıyla okuyup tabloya yazmıştır. 1. ve 2. bitkide okuma DNA'nın aynı zincirinden yapılmıştır. 3. bitkide ise bu zincirin tam karşısındaki zincir okunmuş, bazlar karşılarına geldikleri bazlarla aynı sırada yazılmıştır. 1. bitki sarı baklalıdır.
(A: adenin, T: timin, G: guanin, C: sitozin)
Buna göre;
I. 2. bitki yeşil baklalıdır ve yeşil bakla genini babasından almıştır.
II. 2. bitkinin annesi sarı baklalıdır.
III. 1. bitki ile 3. bitki çaprazlanırsa oluşan yavruların hepsi 2. bitkiyle aynı genotipte olur.
**yargılarından hangileri kesinlikle doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Bitki</th><th>Anneden gelen gende bölgedeki bazlar</th><th>Babadan gelen gende bölgedeki bazlar</th></tr><tr><td>1. bitki</td><td>T-A-C-A-G-A</td><td>T-A-C-A-G-A</td></tr><tr><td>2. bitki</td><td>T-A-C-A-G-A</td><td>T-A-C-G-G-A</td></tr><tr><td>3. bitki (karşı zincir)</td><td>A-T-G-C-C-T</td><td>A-T-G-C-C-T</td></tr></table>`,
  secenekler: ["Yalnız I", "I ve III", "II ve III", "I, II ve III"],
  dogru: 1,
  hatalar: [
    "Karşı zinciri çevirmeme: 3. bitkideki A-T-G-C-C-T dizisi karşı zincirden okunmuştur. A'nın karşısına T, G'nin karşısına C yazınca T-A-C-G-G-A elde edilir; bu, yeşil bakla genidir. 3. bitki YY olduğundan yavruların hepsi Yy olur; III de doğrudur.",
    null,
    "Sütunları karıştırma ve fazla varsayım: 2. bitkide yeşil bakla geni baba sütunundadır, I doğrudur. Annenin y geni vermesi onun sarı baklalı olduğunu göstermez; anne Yy de olabilir, II kesin değildir.",
    "Fazla varsayım: anne 2. bitkiye y geni vermiştir ama annenin öteki geni bilinmiyor. Anne yy (sarı baklalı) da Yy (yeşil baklalı) da olabilir; II kesin değildir."
  ],
  aciklama: `Gen, DNA'nın bir özelliği belirleyen bölümüdür; bir geni ötekinden ayıran şey baz dizilimidir. DNA'nın iki zincirinde A'nın karşısına T, G'nin karşısına C gelir. Genotip canlının taşıdığı gen çiftidir; iki gen aynıysa saf döl, farklıysa melez döl denir. Çekinik özellik ancak iki çekinik gen bir aradayken görülür.
Adım 1: 1. bitki sarı baklalıdır; sarı bakla çekinik olduğundan genotipi yy'dir. Bu bitkinin iki geninde de bölge T-A-C-A-G-A'dır. Demek ki T-A-C-A-G-A dizisi y genine aittir. İki gen yalnızca bu bölgede ayrıldığına göre öteki dizi, yani T-A-C-G-G-A, Y genine aittir.
Adım 2: 2. bitki anneden T-A-C-A-G-A (y), babadan T-A-C-G-G-A (Y) almıştır. Genotipi Yy'dir; baskın geni taşıdığı için yeşil baklalıdır ve bu geni babasından almıştır. I doğrudur.
Adım 3: Anne 2. bitkiye y geni vermiştir ama annenin öteki geni tabloda yoktur. Anne yy ise sarı baklalı, Yy ise yeşil baklalıdır. II kesin değildir.
Adım 4: 3. bitkinin okuması karşı zincirdendir. A-T-G-C-C-T dizisinin karşısına T-A-C-G-G-A gelir; bu, Y genidir. İki gen de aynı olduğundan 3. bitki YY'dir.
Adım 5: yy × YY çaprazlamasında her yavru bir atadan y, ötekinden Y alır. Yavruların hepsi Yy olur; bu, 2. bitkinin genotipidir. III doğrudur.
Sık yapılan hata: Bir atanın yavruya çekinik gen vermesinden o atanın çekinik özellikte olduğu sonucunu çıkarmak. Melez bir ata da yavrusuna çekinik gen verebilir.
Cevap B.`
},
{
  id: "dn5-fen-04",
  ders: "fen",
  konu: "isi-madde",
  kazanim: "F.8.4.5.3",
  zorluk: 4,
  soru: `Bir mühendis, odaların gündüz fazla ısınmasını, gece de fazla soğumasını önlemek için içi saf bir maddeyle dolu duvar panelleri tasarlamıştır. Bu maddenin erime noktası 24 °C'tır. Mühendis, panelleri bir odanın duvarlarına yerleştirmiş ve paneldeki maddenin sıcaklığını bir gün boyunca ölçerek grafiği çizmiştir. Ölçüm boyunca madde yalnızca odadaki havayla ısı alışverişi yapmış ve bu alışveriş hiç kesilmemiştir.
Buna göre;
I. Madde, saat 10.00 ile 16.00 arasında sıcaklığı değişmediği hâlde odadaki havadan ısı almıştır.
II. Saat 23.00'te odadaki havanın sıcaklığı 24 °C'tan düşüktür.
III. Madde, saat 18.00 ile 20.00 arasında sıvı hâlden katı hâle geçmiştir.
**yargılarından hangileri kesinlikle doğrudur?**`,
  gorsel: `<svg viewBox="0 0 580 340" role="img" aria-label="Paneldeki maddenin sıcaklığının sabah 06.00'dan ertesi sabah 06.00'ya kadar değişimi">
<text x="310" y="18" font-size="14" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik: Paneldeki maddenin sıcaklığının gün içindeki değişimi</text>
<g stroke="currentColor" stroke-opacity="0.2"><line x1="70" y1="50" x2="550" y2="50"/><line x1="70" y1="98" x2="550" y2="98"/><line x1="70" y1="146" x2="550" y2="146"/><line x1="70" y1="194" x2="550" y2="194"/><line x1="70" y1="242" x2="550" y2="242"/><line x1="110" y1="50" x2="110" y2="290"/><line x1="150" y1="50" x2="150" y2="290"/><line x1="190" y1="50" x2="190" y2="290"/><line x1="230" y1="50" x2="230" y2="290"/><line x1="270" y1="50" x2="270" y2="290"/><line x1="310" y1="50" x2="310" y2="290"/><line x1="350" y1="50" x2="350" y2="290"/><line x1="390" y1="50" x2="390" y2="290"/><line x1="430" y1="50" x2="430" y2="290"/><line x1="470" y1="50" x2="470" y2="290"/><line x1="510" y1="50" x2="510" y2="290"/><line x1="550" y1="50" x2="550" y2="290"/></g>
<line x1="70" y1="74" x2="310" y2="74" stroke="currentColor" stroke-opacity="0.6" stroke-dasharray="4 4"/>
<line x1="70" y1="290" x2="550" y2="290" stroke="currentColor" stroke-width="2"/><line x1="70" y1="50" x2="70" y2="290" stroke="currentColor" stroke-width="2"/>
<g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="55">28</text><text x="62" y="79">27</text><text x="62" y="103">26</text><text x="62" y="151">24</text><text x="62" y="199">22</text><text x="62" y="247">20</text><text x="62" y="295">18</text></g>
<g font-size="14" fill="currentColor" text-anchor="middle"><text x="70" y="310">06</text><text x="110" y="310">08</text><text x="150" y="310">10</text><text x="190" y="310">12</text><text x="230" y="310">14</text><text x="270" y="310">16</text><text x="310" y="310">18</text><text x="350" y="310">20</text><text x="390" y="310">22</text><text x="430" y="310">24</text><text x="470" y="310">02</text><text x="510" y="310">04</text><text x="550" y="310">06</text><text x="310" y="334">Saat</text></g>
<text x="18" y="170" font-size="14" fill="currentColor" text-anchor="middle" transform="rotate(-90 18 170)">Sıcaklık (°C)</text>
<polyline points="70,242 150,146 270,146 310,74 350,146 470,146 550,242" fill="none" stroke="var(--vurgu)" stroke-width="3"/>
<g fill="var(--vurgu)"><circle cx="70" cy="242" r="5"/><circle cx="150" cy="146" r="5"/><circle cx="270" cy="146" r="5"/><circle cx="310" cy="74" r="5"/><circle cx="350" cy="146" r="5"/><circle cx="470" cy="146" r="5"/><circle cx="550" cy="242" r="5"/></g>
</svg>`,
  secenekler: ["I ve II", "I ve III", "II ve III", "I, II ve III"],
  dogru: 0,
  hatalar: [
    null,
    "Isının akış yönünü kullanmama ve soğumayı donma sanma: madde 20.00-02.00 arasında donarken ısı verir; ısı sıcaktan soğuğa aktığı için odadaki hava 24 °C'tan soğuktur, II doğrudur. 18.00-20.00 arasında madde yalnızca soğumuştur; III yanlıştır.",
    "Sıcaklık sabitken ısı alışverişi olmadığını sanma: madde 10.00-16.00 arasında erimektedir ve erime ısı alarak gerçekleşir, I doğrudur. 18.00-20.00 arasında ise madde sıvıdır ve yalnızca soğumuştur; III yanlıştır.",
    "Soğumayı donma sanma: 18.00-20.00 arasında sıcaklık 27 °C'tan 24 °C'a iner; bu aralıkta sıcaklık donma noktasının üstünde olduğundan madde sıvıdır. Donma, sıcaklığın sabit kaldığı 20.00-02.00 arasında olur; III yanlıştır."
  ],
  aciklama: `Isı, sıcaklığı yüksek olan maddeden sıcaklığı düşük olan maddeye akar. Saf bir madde hâl değiştirirken sıcaklığı sabit kalır: erirken ısı alır, donarken ısı verir. Erime noktası ile donma noktası aynı sıcaklıktır.
Adım 1: Grafiği bölümlere ayır. 06.00-10.00 arasında madde katıdır ve 20 °C'tan 24 °C'a ısınır. 10.00-16.00 arasında sıcaklık 24 °C'ta sabittir: madde erime noktasındadır ve erimektedir. 16.00-18.00 arasında sıvı madde 27 °C'a ısınır, 18.00-20.00 arasında yeniden 24 °C'a soğur. 20.00-02.00 arasında sıcaklık yine 24 °C'ta sabittir: madde donmaktadır. 02.00-06.00 arasında katı madde 20 °C'a soğur.
Adım 2: 10.00-16.00 arasında madde erimektedir. Erime ısı alarak gerçekleşir; alınan ısı sıcaklığı artırmaz, maddenin hâl değiştirmesini sağlar. Madde yalnızca odadaki havayla ısı alışverişi yaptığına göre bu ısıyı havadan almıştır. I doğrudur.
Adım 3: Saat 23.00'te madde 24 °C'ta donmaktadır, yani ısı vermektedir. Isı sıcaktan soğuğa aktığı için ısıyı alan hava maddeden daha soğuk olmalıdır. Odadaki havanın sıcaklığı 24 °C'tan düşüktür. II doğrudur.
Adım 4: 18.00-20.00 arasında maddenin sıcaklığı 27 °C'tan 24 °C'a düşmüştür. Bu aralıkta sıcaklık donma noktasının üstündedir; madde sıvıdır ve yalnızca soğumaktadır. Donma saat 20.00'de başlar. III yanlıştır.
Sık yapılan hata: Grafikte çizgi yataysa "ısı alışverişi durdu" sanmak. Yatay bölümde ısı alışverişi sürer, yalnızca sıcaklık değişmez. Panel de bu sayede gündüz odadan ısı alır, gece odaya ısı verir.
Cevap A.`
}
);
