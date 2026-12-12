// Deneme 6 (Aylık deneme, 14 Eylül 2026 - 26 Şubat 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Kimya Endüstrisi + Fiziksel-Kimyasal Değişim 1 (F.8.4.6.1), Basit Makineler + Katı Basıncı 1 (F.8.5.1.1), Adaptasyon + İklim 1 (F.8.2.4.1), Basit Makineler 1 (F.8.5.1.1, eşit kuvvet - bilinmeyen yük)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-6"] = window.LGS_DENEME["deneme-6"] || []).push(
{
  id: "dn6-fen-01",
  ders: "fen",
  konu: "kimya-endustrisi",
  kazanim: "F.8.4.6.1",
  zorluk: 3,
  soru: `Bir firma, zeytinyağından kalıp sabun üretmektedir. Üretimin aşamaları şöyledir:
1. aşama: Çevredeki üreticilerden satın alınan zeytinyağı kazanda ılıtılır.
2. aşama: Ilık yağa, başka bir ülkeden satın alınan baz özellikli bir madde katılıp karıştırılır. Yağ ile bu madde tepkimeye girer ve sabun oluşur.
3. aşama: Akışkan hâldeki sabun kalıplara dökülür; soğuyup katılaşınca dilimlenerek paketlenir.
Firmanın bir yıllık alım ve satım tutarları tabloda verilmiştir (değerler kurgusaldır).
**Buna göre aşağıdakilerden hangisi __söylenemez__?**`,
  gorsel: `<table class="tablo"><tr><th>İşlem</th><th>Kimden alındı / Kime satıldı</th><th>Tutar (bin lira)</th></tr><tr><td>Zeytinyağı alımı</td><td>Yurt içindeki üreticiler</td><td>300</td></tr><tr><td>Baz özellikli madde alımı</td><td>Yurt dışındaki bir firma</td><td>60</td></tr><tr><td>Sabun satışı</td><td>Yurt içindeki marketler</td><td>290</td></tr><tr><td>Sabun satışı</td><td>Yurt dışındaki mağazalar</td><td>210</td></tr></table>`,
  secenekler: [
    "2. aşamada kimyasal değişim, 3. aşamada ise fiziksel değişim gerçekleşmiştir.",
    "Sabun, zeytinyağından da baz özellikli maddeden de farklı özellikte yeni bir maddedir.",
    "Firma, ithal ettiği bir ham maddeyle ürettiği ürünün bir bölümünü ihraç etmiştir.",
    "Firmanın ithalata ödediği tutar, ihracattan elde ettiği tutardan fazladır."
  ],
  dogru: 3,
  hatalar: [
    "Hâl değişimini kimyasal değişim sanma: sabunun soğuyup katılaşması ve dilimlenmesi yeni madde oluşturmaz, fizikseldir. 2. aşamada ise tepkimeyle yeni madde oluşur. Bu ifade söylenebilir.",
    "Tepkime ürününü karışım sanma: yağ ile baz özellikli madde tepkimeye girdiği için sabun, ikisinden de farklı özellikte yeni bir maddedir. Bu ifade söylenebilir.",
    "İthalat ile ihracatı karıştırma: baz özellikli madde yurt dışından alınmış (ithalat), sabunun 210 bin liralık bölümü yurt dışına satılmıştır (ihracat). Bu ifade söylenebilir.",
    null
  ],
  aciklama: `İthalat, bir malın başka bir ülkeden satın alınmasıdır; ihracat ise bir malın başka bir ülkeye satılmasıdır. Yurt içinden yapılan alım ithalat, yurt içine yapılan satış ihracat sayılmaz. Fiziksel değişimde maddenin kimliği değişmez; kimyasal değişimde yeni madde oluşur.
Adım 1 (A): 2. aşamada yağ ile baz özellikli madde tepkimeye girip sabuna dönüşür. Yeni madde oluştuğu için bu, kimyasal değişimdir. 3. aşamada sabun soğuyup katılaşır ve dilimlenir; hâli ve biçimi değişir ama madde yine sabundur. Bu, fiziksel değişimdir. A söylenebilir.
Adım 2 (B): Kimyasal tepkimede oluşan ürünün özellikleri, tepkimeye giren maddelerin özelliklerinden farklıdır. Sabun, yağ ile baz özellikli maddenin karışımı değildir; ikisinden de farklı yeni bir maddedir. B söylenebilir.
Adım 3 (C): Baz özellikli madde yurt dışından alınmıştır; bu bir ithalattır. Bu maddeyle üretilen sabunun 210 bin liralık bölümü yurt dışına satılmıştır; bu da ihracattır. C söylenebilir.
Adım 4 (D): Firmanın ithalatı, yurt dışından yaptığı alımdır: 60 bin lira. İhracatı, yurt dışına yaptığı satıştır: 210 bin lira. 60 bin lira 210 bin liradan az olduğuna göre firma ithalata, ihracattan kazandığından daha az para ödemiştir. D söylenemez.
Sık yapılan hata: Bütün alımları ithalat sayıp 300 + 60 = 360 bin lirayı 210 bin lirayla karşılaştırmak. Zeytinyağı yurt içinden alındığı için ithalat değildir.
Cevap D.`
},
{
  id: "dn6-fen-02",
  ders: "fen",
  konu: "basit-makineler",
  kazanim: "F.8.5.1.1",
  zorluk: 3,
  soru: `Bir işçi, yumuşak toprak zeminde duran ağır bir beton bloğun bir kenarını demir bir çubukla yerden kaldırmak için üç uygulama yapmıştır. Her uygulamada çubuğun bir ucunu bloğun altına sokmuş, çubuğun altına aynı tahta takozu destek olarak yerleştirmiş ve çubuğun öbür ucunu aşağı doğru itmiştir. Uygulamalar şekilde gösterilmiştir; çubuk eşit bölmelere ayrılmıştır.
1. uygulama: Takoz bloğa yakındır ve doğrudan toprağın üzerine konmuştur.
2. uygulama: Takoz 1. uygulamadaki yerindedir; takozun altına geniş ve ince bir metal levha konmuştur.
3. uygulama: Takoz çubuğun ortasına alınmış ve doğrudan toprağın üzerine konmuştur.
(Çubuğun, takozun ve levhanın ağırlığı önemsizdir.)
Buna göre;
I. 2. uygulamada işçinin uygulaması gereken kuvvet, 1. uygulamadakinden küçüktür.
II. 2. uygulamada desteğin altındaki toprağa uygulanan basınç, 1. uygulamadakinden küçüktür.
III. 3. uygulamada işçinin uygulaması gereken kuvvet, 1. uygulamadakinden büyüktür.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 190" role="img" aria-label="Üç uygulama: çubuğun sol ucunda blok, altında takoz, sağ ucunda aşağı yönlü kuvvet. Birinci ve ikinci uygulamada takoz bloktan iki bölme uzakta, ikinci uygulamada takozun altında levha var; üçüncü uygulamada takoz çubuğun ortasında."><g><text x="94" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">1. uygulama</text><line x1="10" y1="160" x2="178" y2="160" stroke="currentColor" stroke-width="2"/><text x="94" y="180" text-anchor="middle" font-size="14" fill="currentColor">Toprak</text><rect x="10" y="57" width="40" height="38" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="30" y="81" text-anchor="middle" font-size="14" fill="currentColor">Blok</text><rect x="30" y="95" width="144" height="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M48 95V101M66 95V101M84 95V101M102 95V101M120 95V101M138 95V101M156 95V101" stroke="currentColor" stroke-width="1.5"/><polygon points="66,101 52,160 80,160" fill="none" stroke="currentColor" stroke-width="2"/><text x="86" y="136" font-size="14" fill="currentColor">Takoz</text><line x1="174" y1="50" x2="174" y2="83" stroke="var(--vurgu)" stroke-width="3"/><polygon points="174,94 168,83 180,83" fill="var(--vurgu)"/><text x="176" y="44" text-anchor="end" font-size="14" fill="currentColor">Kuvvet</text></g><g><text x="280" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">2. uygulama</text><line x1="196" y1="160" x2="364" y2="160" stroke="currentColor" stroke-width="2"/><text x="280" y="180" text-anchor="middle" font-size="14" fill="currentColor">Toprak</text><rect x="196" y="57" width="40" height="38" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="216" y="81" text-anchor="middle" font-size="14" fill="currentColor">Blok</text><rect x="216" y="95" width="144" height="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M234 95V101M252 95V101M270 95V101M288 95V101M306 95V101M324 95V101M342 95V101" stroke="currentColor" stroke-width="1.5"/><polygon points="252,101 238,153 266,153" fill="none" stroke="currentColor" stroke-width="2"/><rect x="212" y="153" width="80" height="7" fill="var(--vurgu2)" stroke="currentColor" stroke-width="1.5"/><text x="272" y="130" font-size="14" fill="currentColor">Takoz</text><text x="298" y="152" font-size="14" fill="currentColor">Levha</text><line x1="360" y1="50" x2="360" y2="83" stroke="var(--vurgu)" stroke-width="3"/><polygon points="360,94 354,83 366,83" fill="var(--vurgu)"/><text x="362" y="44" text-anchor="end" font-size="14" fill="currentColor">Kuvvet</text></g><g><text x="466" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">3. uygulama</text><line x1="382" y1="160" x2="550" y2="160" stroke="currentColor" stroke-width="2"/><text x="466" y="180" text-anchor="middle" font-size="14" fill="currentColor">Toprak</text><rect x="382" y="57" width="40" height="38" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="402" y="81" text-anchor="middle" font-size="14" fill="currentColor">Blok</text><rect x="402" y="95" width="144" height="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><path d="M420 95V101M438 95V101M456 95V101M474 95V101M492 95V101M510 95V101M528 95V101" stroke="currentColor" stroke-width="1.5"/><polygon points="474,101 460,160 488,160" fill="none" stroke="currentColor" stroke-width="2"/><text x="494" y="136" font-size="14" fill="currentColor">Takoz</text><line x1="546" y1="50" x2="546" y2="83" stroke="var(--vurgu)" stroke-width="3"/><polygon points="546,94 540,83 552,83" fill="var(--vurgu)"/><text x="548" y="44" text-anchor="end" font-size="14" fill="currentColor">Kuvvet</text></g></svg>`,
  secenekler: ["I ve II", "I ve III", "II ve III", "I, II ve III"],
  dogru: 2,
  hatalar: [
    "Basıncı azaltan değişikliğin kuvveti de azalttığını sanma: levha, yük kolunu ve kuvvet kolunu değiştirmez; I yanlıştır. Takoz ortaya alınınca yük kolu uzar, kuvvet kolu kısalır; III doğrudur.",
    "Levhanın etkisini ters yorumlama: levha işçinin kuvvetini değiştirmez, I yanlıştır. Aynı kuvveti toprağın daha geniş bir yüzeyine yaydığı için desteğin altındaki basıncı azaltır; II doğrudur.",
    null,
    "Basıncı azaltan değişikliğin kuvveti de azalttığını sanma: levha yalnızca toprağa değen yüzeyi büyütür. Takozun yeri aynı kaldığı için işçinin uygulaması gereken kuvvet değişmez; I yanlıştır."
  ],
  aciklama: `Bu düzenek bir kaldıraçtır: Takoz destek noktasıdır, blok yüktür, işçi çubuğun öbür ucuna kuvvet uygular. Desteğin yüke olan uzaklığına yük kolu, kuvvete olan uzaklığına kuvvet kolu denir. Kuvvet kolu uzadıkça ve yük kolu kısaldıkça gereken kuvvet azalır. Katı basıncı ise aynı kuvvet daha geniş bir yüzeye yayıldığında azalır.
Adım 1 (I): 1. ve 2. uygulamalarda takoz aynı yerdedir; yük kolu da kuvvet kolu da değişmemiştir. Levha, çubuğun kollarını değiştirmediği için işçinin uygulaması gereken kuvvet aynıdır. I yanlıştır.
Adım 2 (II): 1. ve 2. uygulamalarda desteğe binen kuvvet aynıdır. 1. uygulamada bu kuvvet toprağa takozun dar tabanından, 2. uygulamada geniş levhadan iletilir. Yüzey alanı büyüdüğü için toprağa uygulanan basınç azalır. II doğrudur.
Adım 3 (III): Şekle bak: 1. uygulamada takozun blok tarafında çubuğun 2 bölmesi, kuvvet tarafında 6 bölmesi vardır. 3. uygulamada takozun blok tarafında 4 bölme, kuvvet tarafında 4 bölme vardır. Yük kolu uzamış, kuvvet kolu kısalmıştır; işçinin daha büyük kuvvet uygulaması gerekir. III doğrudur.
Sık yapılan hata: Levhanın işi kolaylaştırdığını düşünüp kuvveti de azalttığını sanmak. Levha takozun toprağa gömülmesini önler ama kaldıracın kollarını değiştirmez.
Cevap C.`
},
{
  id: "dn6-fen-03",
  ders: "fen",
  konu: "adaptasyon",
  kazanim: "F.8.2.4.1",
  zorluk: 4,
  soru: `Kuzeydeki bir ormanda yaşayan bir kuş türünün bireyleri ya gri ya da kahverengi tüylüdür. Tüy rengi anne babadan yavruya geçer ve kuşun yaşamı boyunca değişmez. Araştırmacılar, zemin karla kaplıyken gri kuşların, zemin karsızken kahverengi kuşların yırtıcılar tarafından daha zor fark edildiğini belirlemiştir. İncelenen sürede ormana başka yerlerden bu türe ait kuş gelmemiştir.
Bölgedeki meteoroloji istasyonunun kayıtlarından hesaplanan otuzar yıllık ortalamalar ile her dönemin sonunda yapılan kuş sayımlarının sonuçları tabloda verilmiştir. Aynı istasyon, 2021 yılında karla kaplı gün sayısını 150 olarak ölçmüştür.
**Buna göre aşağıdakilerden hangisi söylenebilir?**`,
  gorsel: `<table class="tablo"><tr><th>Dönem</th><th>Karla kaplı gün sayısı (yıllık ortalama)</th><th>Dönem sonunda sayılan kuş</th><th>Gri kuşların oranı</th></tr><tr><td>1931-1960</td><td>140</td><td>200</td><td>%70</td></tr><tr><td>1961-1990</td><td>125</td><td>300</td><td>%55</td></tr><tr><td>1991-2020</td><td>100</td><td>400</td><td>%40</td></tr></table>`,
  secenekler: [
    "Karsız günler arttıkça kahverengi kuşların hayatta kalıp yavru bırakma şansı, gri kuşlarınkine göre artmıştır.",
    "Karsız günler arttıkça gri kuşların bir bölümü, yırtıcılardan gizlenebilmek için tüylerini kahverengiye çevirmiştir.",
    "1991-2020 dönemi sonunda sayılan gri kuşlar, 1931-1960 dönemi sonunda sayılan gri kuşlardan daha azdır.",
    "2021 yılındaki ölçüm, bölge ikliminin 1931-1960 dönemindeki gibi karlı bir iklime döndüğünü göstermektedir."
  ],
  dogru: 0,
  hatalar: [
    null,
    "Canlının ihtiyaç duyduğu için özelliğini değiştirdiğini sanma: tüy rengi kalıtsaldır ve yaşam boyunca değişmez. Değişen, tek tek kuşların rengi değil, topluluktaki gri ve kahverengi kuşların oranıdır.",
    "Oranı sayı sanma: gri kuşların oranı %70'ten %40'a düşmüştür ama sayılan kuş 200'den 400'e çıkmıştır. Gri kuş sayısı 140'tan 160'a yükselmiştir.",
    "Hava olayını iklim sanma: tek bir yılın ölçümü iklim hakkında karar verdirmez. İklim, otuz yıl gibi uzun sürelerin ortalamalarıyla belirlenir."
  ],
  aciklama: `Aynı türün bireyleri arasındaki kalıtsal farklılıklara varyasyon denir. Doğal seçilim, yaşadığı çevreye daha uygun özellik taşıyan bireylerin daha çok hayatta kalıp yavru bırakması ve bu özelliğin toplulukta yaygınlaşmasıdır. İklim, bir bölgede uzun yıllar boyunca görülen hava olaylarının ortalamasıdır; tek bir yılın değeri iklimi göstermez.
Adım 1: Tablodaki otuz yıllık ortalamalara göre karla kaplı gün sayısı 140'tan 100'e inmiştir. Bölgenin iklimi değişmiş, karsız günler artmıştır.
Adım 2 (A): Karsız zeminde kahverengi kuşlar yırtıcılardan daha kolay gizlenir. Karsız günler arttıkça kahverengi kuşlar daha çok hayatta kalmış, renk kalıtsal olduğu için yavruları da kahverengi olmuştur. Kahverengi kuşların oranı %30'dan %60'a çıkmıştır. A söylenebilir.
Adım 3 (B): Tüy rengi kuşun yaşamı boyunca değişmez. Gri bir kuş kahverengiye dönemez; B söylenemez.
Adım 4 (C): Oran ile sayı aynı şey değildir. 1931-1960 sonunda 200 kuşun %70'i, yani 140'ı gridir. 1991-2020 sonunda 400 kuşun %40'ı, yani 160'ı gridir. Gri kuşların oranı azalmış ama sayısı artmıştır; C söylenemez.
Adım 5 (D): 2021'deki 150 gün yalnızca bir yılın ölçümüdür. İklimin değiştiğini söylemek için uzun yılların ortalamasına bakılır; D söylenemez.
Sık yapılan hata: "Canlılar ihtiyaç duyunca özelliklerini değiştirir." diye düşünmek. Doğal seçilimde bireyler değişmez; çevreye uygun olanların topluluktaki payı kuşaklar boyunca artar.
Cevap A.`
},
{
  id: "dn6-fen-04",
  ders: "fen",
  konu: "basit-makineler",
  kazanim: "F.8.5.1.1",
  zorluk: 4,
  soru: `Bir zeytinyağı fabrikasında üç işçi, zeytin dolu X, Y ve Z kasalarını şekildeki düzeneklerle sabit hızla yükseltmektedir.
Birinci işçi, X kasasını tavana asılı sabit makaradan geçen ipi aşağı çekerek kaldırmaktadır.
İkinci işçi, Y kasasını bir hareketli makaraya asmıştır; makaradan geçen ipin bir ucu tavana bağlıdır, işçi öbür ucunu düşey doğrultuda yukarı çekmektedir.
Üçüncü işçi, Z kasasını bir rampanın üzerinde, rampaya paralel doğrultuda iterek çıkarmaktadır.
Üç işçinin uyguladığı F kuvvetlerinin büyüklükleri birbirine eşittir. Kasaların ağırlıkları ve rampanın eğimi ise bilinmemektedir. (Sürtünmeler ile ip ve makara ağırlıkları önemsizdir.)
Buna göre;
I. X kasası, Y kasasından da Z kasasından da hafiftir.
II. Y kasası, Z kasasından ağırdır.
III. Üç kasa da aynı yüksekliğe çıkarılırsa en az işi birinci işçi yapar.
**yargılarından hangileri kesinlikle doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 196" role="img" aria-label="Birinci işçi: tavana asılı sabit makaradan geçen ipin bir ucunda X kasası, öbür ucunda aşağı yönlü F kuvveti. İkinci işçi: bir ucu tavana bağlı ipin geçtiği hareketli makaraya asılı Y kasası, ipin öbür ucunda yukarı yönlü F kuvveti. Üçüncü işçi: rampa üzerindeki Z kasasına rampaya paralel, yukarı yönlü F kuvveti."><g><text x="90" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Birinci işçi</text><line x1="30" y1="32" x2="150" y2="32" stroke="currentColor" stroke-width="3"/><line x1="90" y1="32" x2="90" y2="46" stroke="currentColor" stroke-width="2"/><circle cx="90" cy="62" r="16" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="90" cy="62" r="3" fill="currentColor"/><line x1="74" y1="62" x2="74" y2="128" stroke="currentColor" stroke-width="2"/><rect x="54" y="128" width="40" height="30" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="74" y="148" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">X</text><line x1="106" y1="62" x2="106" y2="100" stroke="currentColor" stroke-width="2"/><line x1="106" y1="100" x2="106" y2="128" stroke="var(--vurgu)" stroke-width="3"/><polygon points="106,140 100,128 112,128" fill="var(--vurgu)"/><text x="118" y="126" font-size="14" font-weight="bold" fill="currentColor">F</text><text x="90" y="188" text-anchor="middle" font-size="14" fill="currentColor">Sabit makara</text></g><g><text x="275" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">İkinci işçi</text><line x1="215" y1="32" x2="335" y2="32" stroke="currentColor" stroke-width="3"/><line x1="259" y1="32" x2="259" y2="110" stroke="currentColor" stroke-width="2"/><circle cx="275" cy="110" r="16" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="275" cy="110" r="3" fill="currentColor"/><line x1="291" y1="110" x2="291" y2="78" stroke="currentColor" stroke-width="2"/><line x1="291" y1="78" x2="291" y2="56" stroke="var(--vurgu)" stroke-width="3"/><polygon points="291,44 285,56 297,56" fill="var(--vurgu)"/><text x="303" y="64" font-size="14" font-weight="bold" fill="currentColor">F</text><line x1="275" y1="126" x2="275" y2="140" stroke="currentColor" stroke-width="2"/><rect x="255" y="140" width="40" height="30" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="275" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Y</text><text x="275" y="188" text-anchor="middle" font-size="14" fill="currentColor">Hareketli makara</text></g><g><text x="465" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Üçüncü işçi</text><polygon points="390,170 545,170 545,98" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><g transform="translate(467.5,134) rotate(-24.9)"><rect x="-20" y="-30" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="0" y="-10" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Z</text><line x1="-66" y1="-15" x2="-36" y2="-15" stroke="var(--vurgu)" stroke-width="3"/><polygon points="-24,-15 -36,-21 -36,-9" fill="var(--vurgu)"/></g><text x="398" y="134" font-size="14" font-weight="bold" fill="currentColor">F</text><text x="465" y="188" text-anchor="middle" font-size="14" fill="currentColor">Rampa</text></g></svg>`,
  secenekler: ["I ve II", "I ve III", "II ve III", "I, II ve III"],
  dogru: 1,
  hatalar: [
    "Verilmeyen bilgiye dayanma: rampanın eğimi bilinmediği için Y ile Z karşılaştırılamaz, II kesin değildir. Kuvvetler eşit olsa da birinci işçi en hafif kasayı en kısa yol boyunca çekerek kaldırır; en az işi o yapar, III doğrudur.",
    null,
    "Sabit makaranın kuvvetten kazanç sağladığını sanma: sabit makara yalnızca kuvvetin yönünü değiştirir, X'in ağırlığı kuvvete eşittir. Öteki iki kasa kuvvetten ağırdır; I doğrudur. Rampanın eğimi bilinmediği için II kesin değildir.",
    "Verilmeyen bilgiye dayanma: hareketli makara da rampa da kuvvetten kazanç sağlar ama rampanın sağladığı kazanç eğimine bağlıdır. Eğim bilinmediği için Y ile Z'nin ağırlıkları karşılaştırılamaz; II kesin değildir."
  ],
  aciklama: `Sabit makara yalnızca kuvvetin yönünü değiştirir; kuvvetten kazanç sağlamaz. Hareketli makara ve eğik düzlem (rampa) kuvvetten kazanç sağlar: Yük, uygulanan kuvvetten daha ağır olabilir. Basit makinelerin hiçbirinde işten kazanç yoktur; kuvvetten kazanılan kadar yoldan kaybedilir.
Adım 1: X kasası sabit makarayla kaldırılıyor. Kuvvetten kazanç olmadığı için X'in ağırlığı F kuvvetine eşittir.
Adım 2: Y kasası hareketli makarayla, Z kasası rampayla yükseltiliyor. İkisinde de kuvvetten kazanç vardır; Y'nin ağırlığı da Z'nin ağırlığı da F kuvvetinden büyüktür.
Adım 3 (I): X'in ağırlığı F'ye eşit, Y ile Z'nin ağırlıkları F'den büyüktür. X en hafif kasadır. I kesinlikle doğrudur.
Adım 4 (II): Rampanın sağladığı kuvvet kazancı eğimine bağlıdır: Eğim azaldıkça aynı kuvvetle daha ağır bir kasa çıkarılabilir. Eğim bilinmediği için Z, Y'den hafif de olabilir, ağır da olabilir. II kesin değildir.
Adım 5 (III): İşten kazanç olmadığına göre her işçinin yaptığı iş, kasasını o yüksekliğe doğrudan kaldırmak için gereken iş kadardır. Yükseklikler eşit olduğunda en hafif kasa için en az iş yapılır; en hafif kasa X'tir. III kesinlikle doğrudur.
Sağlama: Kuvvetler eşittir; birinci işçi ipi kasanın yükseldiği kadar, öteki iki işçi ise kuvvetten kazandıkları için daha uzun yol boyunca kuvvet uygular. Aynı kuvvetle en kısa yolu alan birinci işçi en az işi yapmıştır.
Sık yapılan hata: "Hareketli makara rampadan her zaman daha çok kazanç sağlar." gibi verilmeyen bir bilgiye dayanmak. "Kesinlikle" denildiğinde yalnızca verilenlerden çıkan sonuçlar kabul edilir.
Cevap B.`
}
);
