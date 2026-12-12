// Deneme 11 (Aylık deneme, 14 Eylül 2026 - 30 Nisan 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Isı-madde + su döngüsü 1 (F.8.4.5.4), Fotosentez hızı + kaynak tasarrufu 1 (F.8.6.2.2), Elektriklenme çeşitleri 1 (F.8.7.1.3), Azot döngüsü + besin zinciri 1 (F.8.6.3.1)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-11"] = window.LGS_DENEME["deneme-11"] || []).push(
{
  id: "dn11-fen-01",
  ders: "fen",
  konu: "isi-madde",
  kazanim: "F.8.4.5.4",
  zorluk: 3,
  soru: `Yoğuşmalı çamaşır kurutma makinesinde hava, makinenin içinde kapalı bir yolda dolaşır. Isıtılan hava, tamburdaki ıslak çamaşırların arasından geçerken çamaşırlardaki su havaya karışır. Tamburdan çıkan nemli hava, içinden oda havası geçirilerek soğutulan metal bir bölmeye girer; bölmenin yüzeyinde su damlaları oluşur ve bu damlalar su haznesine akar. Nemi azalan hava yeniden ısıtılıp tambura gönderilir. Bir teknisyen, kurutma programı boyunca dört noktada havanın sıcaklığını izlemiş ve ölçtüğü en yüksek değerleri tabloya yazmıştır. Program bittiğinde çamaşırlar kurumuş, su haznesinde 1,8 L su birikmiştir.
Buna göre;
I. Çamaşırlardaki su, kaynama sıcaklığına ulaşmadan buharlaşmıştır.
II. Su buharı, metal bölmenin yüzeyinde sıvı hâle geçerken çevresinden ısı almıştır.
III. Suyun çamaşırlardan buharlaşıp metal bölmede su damlalarına dönüşmesi, su döngüsünde yeryüzündeki suyun buharlaşıp yükseklerde yoğuşmasına benzer.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Ölçüm yapılan yer</th><th>Ölçülen en yüksek sıcaklık</th></tr><tr><td>Tambura giren ısıtılmış hava</td><td>62 °C</td></tr><tr><td>Tamburdan çıkan nemli hava</td><td>45 °C</td></tr><tr><td>Metal bölmeyi soğutmak için alınan oda havası</td><td>21 °C</td></tr><tr><td>Metal bölmeden geçip odaya geri verilen hava</td><td>34 °C</td></tr></table>`,
  secenekler: ["Yalnız I", "I ve II", "I ve III", "II ve III"],
  dogru: 2,
  hatalar: [
    "Modeli su döngüsüyle eşleştirememe: makinede de doğada da su önce buharlaşır, sonra daha soğuk bir yerde yoğuşarak yeniden sıvı hâle geçer. III de doğrudur.",
    "Hâl değişiminde ısının yönünü karıştırma: gaz hâlden sıvı hâle geçen (yoğuşan) madde ısı almaz, çevresine ısı verir. Bölmeden geçen oda havasının 21 °C'tan 34 °C'a ısınması da bunu gösterir. II yanlıştır. Ayrıca III doğrudur.",
    null,
    "Buharlaşmayı kaynamayla karıştırma: çamaşırları ısıtan hava en fazla 62 °C'tır. Su kaynamamıştır ama buharlaşmıştır; su her sıcaklıkta buharlaşır. I doğrudur. Ayrıca yoğuşan buhar çevresine ısı verdiği için II yanlıştır."
  ],
  aciklama: `Hâl değişimlerinde madde ısı alır ya da verir: buharlaşan sıvı çevresinden ısı alır, yoğuşan (gaz hâlden sıvı hâle geçen) madde çevresine ısı verir. Buharlaşma her sıcaklıkta ve sıvının yüzeyinde olur; kaynama ise yalnızca kaynama sıcaklığında gerçekleşir.
Adım 1: Tabloya bak. Çamaşırları ısıtan hava en fazla 62 °C'tır; çamaşırlardaki su, kendisini ısıtan havadan daha sıcak olamaz. 62 °C, suyun kaynama sıcaklığının çok altındadır. Yine de çamaşırlar kurumuştur; demek ki su kaynamadan buharlaşmıştır. I doğrudur.
Adım 2: Metal bölmenin yüzeyindeki damlalar, nemli havadaki su buharının sıvı hâle geçmesiyle, yani yoğuşmayla oluşmuştur. Yoğuşan madde ısı almaz, çevresine ısı verir. Tablo da bunu gösterir: bölmeyi soğutan oda havası 21 °C'ta alınmış, bölmeden geçerken 34 °C'a kadar ısınmıştır. II yanlıştır.
Adım 3: Makinede su önce buharlaşmış, sonra daha soğuk bir yerde yoğuşup sıvı olarak toplanmıştır. Su döngüsünde de yeryüzündeki su buharlaşır; yükselen su buharı soğuyarak yoğuşur ve bulutları oluşturur. İki olayda da aynı hâl değişimleri aynı sırayla gerçekleşir. III doğrudur.
Sık yapılan hata: "Çevresi ısındıysa madde ısı almıştır." diye düşünmek. Tam tersi: madde ısı verirse çevresi ısınır, ısı alırsa çevresi soğur. Tamburdan geçen havanın 62 °C'tan 45 °C'a soğuması da buharlaşan suyun bu havadan ısı aldığını gösterir.
Cevap C.`
},
{
  id: "dn11-fen-02",
  ders: "fen",
  konu: "fotosentez-solunum",
  kazanim: "F.8.6.2.2",
  zorluk: 3,
  soru: `Bir seracı, güneş ışığı almayan kapalı bir serada fesleğenleri yalnızca lambaların ışığıyla yetiştirmektedir. Lambaların ışık şiddeti 1'den 10'a kadar kademelerle ayarlanabilmekte, kademe yükseldikçe lambaların harcadığı elektrik de artmaktadır. Seracı, sıcaklık ve su miktarı değişmezken fesleğenlerin fotosentez hızını iki durumda ölçmüştür: seraya ek karbondioksit verilmezken ve verilirken. Sonuçlar grafikte gösterilmiştir. (Düz çizgi ek karbondioksit verilmeyen, kesikli çizgi verilen durumu gösterir; iki çizgi 6. kademeye kadar üst üstedir.)
Serada şu anda lambalar 9. kademede çalışmakta ve seraya ek karbondioksit verilmemektedir. Seracı, lambaların yandığı süreyi değiştirmeden, fesleğenlerin ürettiği besin miktarını azaltmadan elektrik tüketimini düşürmek istemektedir.
**Buna göre seracı aşağıdakilerden hangisini yaparsa isteği gerçekleşir?**`,
  gorsel: `<svg viewBox="0 0 560 320" role="img" aria-label="Lamba kademesine göre fotosentez hızı grafiği. İki durumda da hız 1. kademede 10 birimdir ve her kademede 10 birim artarak 6. kademede 60 birime ulaşır. Ek karbondioksit verilmeyen durumda hız 6. kademeden 10. kademeye kadar 60 birimde sabittir. Ek karbondioksit verilen durumda hız 7. kademede 70, 8. kademede 80, 9. kademede 90 birimdir ve 10. kademede de 90 birimdir."><text x="280" y="20" font-size="15" text-anchor="middle" font-weight="bold" fill="currentColor">Grafik: Lamba kademesine göre fotosentez hızı</text><text x="14" y="46" font-size="14" fill="currentColor">Fotosentez hızı (birim)</text><g stroke="currentColor" stroke-width="1" stroke-opacity="0.15"><line x1="115" y1="60" x2="115" y2="270"/><line x1="160" y1="60" x2="160" y2="270"/><line x1="205" y1="60" x2="205" y2="270"/><line x1="250" y1="60" x2="250" y2="270"/><line x1="295" y1="60" x2="295" y2="270"/><line x1="340" y1="60" x2="340" y2="270"/><line x1="385" y1="60" x2="385" y2="270"/><line x1="430" y1="60" x2="430" y2="270"/><line x1="475" y1="60" x2="475" y2="270"/><line x1="520" y1="60" x2="520" y2="270"/></g><g stroke="currentColor" stroke-width="1" stroke-opacity="0.3"><line x1="70" y1="210" x2="520" y2="210"/><line x1="70" y1="150" x2="520" y2="150"/><line x1="70" y1="90" x2="520" y2="90"/></g><line x1="70" y1="60" x2="70" y2="270" stroke="currentColor" stroke-width="2"/><line x1="70" y1="270" x2="530" y2="270" stroke="currentColor" stroke-width="2"/><g font-size="14" text-anchor="end" fill="currentColor"><text x="62" y="275">0</text><text x="62" y="215">30</text><text x="62" y="155">60</text><text x="62" y="95">90</text></g><g font-size="14" text-anchor="middle" fill="currentColor"><text x="115" y="289">1</text><text x="160" y="289">2</text><text x="205" y="289">3</text><text x="250" y="289">4</text><text x="295" y="289">5</text><text x="340" y="289">6</text><text x="385" y="289">7</text><text x="430" y="289">8</text><text x="475" y="289">9</text><text x="520" y="289">10</text></g><text x="295" y="312" font-size="15" text-anchor="middle" font-weight="bold" fill="currentColor">Lambaların kademesi</text><polyline points="70,270 340,150 520,150" fill="none" stroke="currentColor" stroke-width="3"/><polyline points="70,270 340,150 475,90 520,90" fill="none" stroke="var(--vurgu)" stroke-width="3" stroke-dasharray="9 6"/><g fill="currentColor"><circle cx="115" cy="250" r="3.5"/><circle cx="160" cy="230" r="3.5"/><circle cx="205" cy="210" r="3.5"/><circle cx="250" cy="190" r="3.5"/><circle cx="295" cy="170" r="3.5"/><circle cx="340" cy="150" r="3.5"/><circle cx="385" cy="150" r="3.5"/><circle cx="430" cy="150" r="3.5"/><circle cx="475" cy="150" r="3.5"/><circle cx="520" cy="150" r="3.5"/></g><g fill="var(--vurgu)"><circle cx="385" cy="130" r="4"/><circle cx="430" cy="110" r="4"/><circle cx="475" cy="90" r="4"/><circle cx="520" cy="90" r="4"/></g><text x="518" y="76" font-size="14" text-anchor="end" font-weight="bold" fill="currentColor">Ek karbondioksit veriliyor</text><text x="518" y="198" font-size="14" text-anchor="end" font-weight="bold" fill="currentColor">Ek karbondioksit verilmiyor</text></svg>`,
  secenekler: [
    "Ek karbondioksit vermeden lambaları 6. kademeye indirmek",
    "Ek karbondioksit vermeden lambaları 4. kademeye indirmek",
    "Ek karbondioksit vererek lambaları 4. kademeye indirmek",
    "Ek karbondioksit vererek lambaları 9. kademede bırakmak"
  ],
  dogru: 0,
  hatalar: [
    null,
    "Koşullardan birini unutma: 4. kademede elektrik tüketimi daha çok azalır ama fotosentez hızı 60 birimden 40 birime düşer; üretilen besin azalır.",
    "Karbondioksit artınca hızın her koşulda artacağını sanma: 6. kademenin altında hızı ışık şiddeti sınırlar ve iki çizgi üst üstedir. Ek karbondioksit verilse de 4. kademede hız 40 birimdir; besin azalır.",
    "İsteği karıştırma: bu durumda fotosentez hızı 90 birime çıkar ama lambalar aynı kademede çalıştığı için elektrik tüketimi düşmez. İstenen, besini artırmak değil elektriği azaltmaktır."
  ],
  aciklama: `Fotosentez hızı ışık şiddetine, karbondioksit miktarına, sıcaklığa, su miktarına ve ışığın rengine bağlıdır. Bu etkenlerden biri yetersiz kalırsa hızı o etken sınırlar; öteki etkenleri artırmak hızı değiştirmez.
Adım 1: Şimdiki durumu grafikten oku. Ek karbondioksit verilmiyor ve lambalar 9. kademede: düz çizgide fotosentez hızı 60 birimdir. Seracının isteğinde iki koşul vardır: hız 60 birimin altına düşmeyecek, lambaların kademesi (yani elektrik tüketimi) azalacak.
Adım 2: Düz çizgi 6. kademeden sonra yataydır. 6., 7., 8. ve 9. kademelerde hız hep 60 birimdir; çünkü bu kademelerde hızı ışık şiddeti değil, karbondioksit miktarı sınırlamaktadır. Lambalar 6. kademeye indirilirse hız yine 60 birim olur, elektrik tüketimi ise azalır. A'daki uygulama isteği gerçekleştirir.
Adım 3: 4. kademede hız 40 birime düşer (B). İki çizgi 6. kademeye kadar üst üste olduğundan ek karbondioksit verilse de 4. kademede hız yine 40 birimdir; düşük kademelerde hızı ışık şiddeti sınırlar (C). İkisinde de besin azalır.
Adım 4: Ek karbondioksit verilip lambalar 9. kademede bırakılırsa hız 90 birime çıkar ama lambalar aynı kademede çalıştığı için elektrik tüketimi düşmez (D).
Sağlama: A'da hız 60 birim = şimdiki hız (besin azalmadı), kademe 6 < 9 (elektrik azaldı). İki koşul da sağlanır.
Cevap A.`
},
{
  id: "dn11-fen-03",
  ders: "fen",
  konu: "elektriklenme",
  kazanim: "F.8.7.1.3",
  zorluk: 4,
  soru: `Ada, Bora ve Ceyda'nın her biri, yalıtkan ayaklar üzerinde duran ve birbirine değen, nötr ve özdeş K ile L metal kürelerini kullanarak şekildeki düzeneği kurmuştur. Üçü de yalıtkan saplı, aynı cins yükle yüklü özdeş birer metal çubuk almış ve tablodaki işlemleri verilen sırayla yapmıştır. Çubuk her seferinde K küresinin L'den uzak olan yanına getirilmiş; küreler birbirinden ayrılırken yalnızca yalıtkan ayaklarından tutulmuştur.
İşlemler bittikten sonra, öğrencilerin kürelerinden ikisi alınıp başka cisimlerden uzakta birbirine yaklaştırılacaktır.
**Buna göre aşağıdakilerden hangisi kesinlikle doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 215" role="img" aria-label="İşlemlerden önceki düzenek. Masanın üzerinde yalıtkan ayaklarda duran K ve L metal küreleri birbirine değmektedir. K küresi solda, L küresi sağdadır. Yalıtkan saplı yüklü metal çubuk K küresinin solunda, kürelerden uzakta durmaktadır."><text x="280" y="20" font-size="15" text-anchor="middle" font-weight="bold" fill="currentColor">Şekil: İşlemlerden önceki düzenek</text><line x1="30" y1="185" x2="530" y2="185" stroke="currentColor" stroke-width="2"/><text x="530" y="204" font-size="14" text-anchor="end" fill="currentColor">Masa (yatay)</text><rect x="322" y="130" width="12" height="55" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><rect x="382" y="130" width="12" height="55" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5"/><circle cx="328" cy="100" r="30" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="388" cy="100" r="30" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="328" y="106" font-size="18" text-anchor="middle" font-weight="bold" fill="currentColor">K</text><text x="388" y="106" font-size="18" text-anchor="middle" font-weight="bold" fill="currentColor">L</text><text x="358" y="56" font-size="14" text-anchor="middle" fill="currentColor">Nötr metal küreler</text><text x="430" y="162" font-size="14" fill="currentColor">Yalıtkan ayaklar</text><rect x="60" y="92" width="70" height="16" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"/><rect x="130" y="92" width="110" height="16" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><text x="95" y="130" font-size="14" text-anchor="middle" fill="currentColor">Yalıtkan sap</text><text x="185" y="82" font-size="14" text-anchor="middle" fill="currentColor">Yüklü metal çubuk</text></svg><table class="tablo"><tr><th>Öğrenci</th><th>1. işlem</th><th>2. işlem</th><th>3. işlem</th></tr><tr><td>Ada</td><td>Çubuğu K'ye dokundurmadan yaklaştırdı.</td><td>L'yi K'den ayırdı.</td><td>Çubuğu uzaklaştırdı.</td></tr><tr><td>Bora</td><td>Çubuğu K'ye dokundurmadan yaklaştırdı.</td><td>Çubuğu uzaklaştırdı.</td><td>L'yi K'den ayırdı.</td></tr><tr><td>Ceyda</td><td>Çubuğu K'ye dokundurdu.</td><td>Çubuğu uzaklaştırdı.</td><td>L'yi K'den ayırdı.</td></tr></table>`,
  secenekler: [
    "Ada'nın K küresi ile Ceyda'nın K küresi birbirini iter.",
    "Ada'nın L küresi ile Ceyda'nın K küresi birbirini iter.",
    "Bora'nın L küresi ile Ada'nın L küresi birbirini iter.",
    "Ceyda'nın K küresi ile L küresi birbirini çeker."
  ],
  dogru: 1,
  hatalar: [
    "Etki ile elektriklenmede yük cinsini karıştırma: Ada'nın düzeneğinde çubuğa yakın olan K küresi çubukla zıt cins yüklenir. Ceyda'nın K küresi ise dokunmayla çubukla aynı cins yüklenmiştir. Zıt cins yüklü iki küre birbirini çeker.",
    null,
    "İşlem sırasını önemsememe: Bora küreleri ayırmadan önce çubuğu uzaklaştırdığı için elektronlar eski yerlerine dönmüş, iki küre de nötr kalmıştır. Yüklü küre nötr küreyi iter değil, çeker.",
    "Dokunmayla yalnızca çubuğun değdiği kürenin yüklendiğini sanma: K ile L birbirine değdiği için yük ikisine de dağılır, ikisi de çubukla aynı cins yüklenir. Aynı cins yüklü küreler birbirini iter."
  ],
  aciklama: `Etki ile elektriklenmede yüklü cisim dokunmadan yaklaştırılır; iletkendeki elektronlar yer değiştirir, iletkenin çubuğa yakın ucunda çubukla zıt cins, uzak ucunda çubukla aynı cins yük toplanır. Dokunma ile elektriklenmede ise cisimler arasında elektron geçer ve cisimler aynı cins yükle yüklenir.
Adım 1 (Ada): Çubuk yaklaşınca birbirine değen K ve L tek bir iletken gibi davranır: çubuğa yakın olan K'de çubukla zıt cins, uzaktaki L'de çubukla aynı cins yük toplanır. Küreler çubuk yerindeyken ayrıldığı için bu yükler kürelerde kalır. Sonuç: K çubukla zıt cins, L çubukla aynı cins yüklüdür.
Adım 2 (Bora): Küreler henüz birbirine değerken çubuk uzaklaştırılmıştır. Elektronlar eski yerlerine döner; sonra ayrılan iki küre de nötrdür.
Adım 3 (Ceyda): Çubuk K'ye dokunmuştur, K de L'ye değmektedir. Çubukla küreler arasında elektron geçer; K de L de çubukla aynı cins yükle yüklenir.
Adım 4: Şıkları dene. A: Ada'nın K'si çubukla zıt, Ceyda'nın K'si çubukla aynı cins yüklüdür; zıt cins yükler birbirini çeker. B: Ada'nın L'si de Ceyda'nın K'si de çubukla aynı cins yüklüdür; aynı cins yükler birbirini iter. C: Bora'nın L'si nötrdür; yüklü cisim nötr cismi çeker. D: Ceyda'nın iki küresi aynı cins yüklüdür; birbirini iter.
Sık yapılan hata: Çubuğun yük cinsi verilmediği için sonuca varılamayacağını sanmak. Kürelerin pozitif mi negatif mi olduğu bilinemez; ama üç çubuk aynı cins yüklü olduğundan hangi kürelerin aynı, hangilerinin zıt cins yüklü olduğu kesindir.
Cevap B.`
},
{
  id: "dn11-fen-04",
  ders: "fen",
  konu: "madde-donguleri",
  kazanim: "F.8.6.3.1",
  zorluk: 4,
  soru: `Akvaponik, balıklar ile bitkilerin aynı suyla yetiştirildiği bir üretim yöntemidir. Balık tankındaki su önce içinde bakterilerin yaşadığı çakıllı bir filtreden, sonra marulların köklerinin sarktığı bitki yatağından geçer ve tanka geri döner. Balıklara her gün yem verilir; suya gübre ya da başka bir madde katılmaz. Balıkların suya verdiği azotlu atık (X maddesi), suda biriktiğinde balıklara zarar verir. Suda ayrıca X'ten farklı, azotlu bir bileşik olan Y maddesi bulunabilir.
Bir araştırmacı, başlangıçta özdeş olan üç akvaponik sistemden birinde filtredeki bakterileri yok etmiş, bir diğerinden de marulları çıkarmıştır. Üç hafta sonra tank sularında ölçtüğü X ve Y miktarları ile gözlemleri tabloda verilmiştir.
Buna göre;
I. 2. sistemde marulların büyümemesinin nedeni, bu sistemin suyunda azot içeren madde bulunmamasıdır.
II. 1. sistemin suyunda Y'nin 3. sistemdekinden az olması, marulların Y'yi sudan almasıyla açıklanır.
III. Filtredeki bakteriler X'i Y'ye dönüştürerek atıktaki azotun, marulların kullanabildiği bir bileşik hâlinde yeniden bitkilere ulaşmasını sağlamıştır.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Sistem</th><th>Filtrede bakteri</th><th>Marul</th><th>Sudaki X</th><th>Sudaki Y</th><th>Gözlem</th></tr><tr><td>1</td><td>Var</td><td>Var</td><td>Az</td><td>Az</td><td>Balıklar sağlıklı, marullar büyüdü.</td></tr><tr><td>2</td><td>Yok</td><td>Var</td><td>Çok</td><td>Yok</td><td>Balıklar hastalandı, marullar büyümedi.</td></tr><tr><td>3</td><td>Var</td><td>Yok</td><td>Az</td><td>Çok</td><td>Balıklar sağlıklı.</td></tr></table>`,
  secenekler: ["Yalnız II", "Yalnız III", "I ve II", "II ve III"],
  dogru: 3,
  hatalar: [
    "Bakterilerin görevini gözden kaçırma: bakteri bulunan sistemlerde X az, Y vardır; bakteri bulunmayan 2. sistemde X birikmiş, Y hiç oluşmamıştır. Bakteriler X'i, marulların sudan alıp kullandığı Y'ye dönüştürmektedir; III de doğrudur.",
    "Yanlış sistemleri karşılaştırma: 1. ve 3. sistemlerin ikisinde de bakteri vardır, tek fark maruldur. Y'nin marul bulunan sistemde az olması, marulların Y'yi aldığını gösterir; II de doğrudur.",
    "\"Y yok\" bilgisini \"azot yok\" diye okuma: 2. sistemin suyunda azot içeren X maddesi çoktur; eksik olan, marulların kullanabildiği Y'dir. I yanlıştır. Ayrıca III doğrudur.",
    null
  ],
  aciklama: `Azot döngüsünde topraktaki bakteriler ve öteki ayrıştırıcılar, canlı atıklarındaki ve ölü canlılardaki azotu bitkilerin kullanabileceği azotlu bileşiklere dönüştürür; bitkiler azotu bu bileşikler hâlinde alır. Bir deneyde sonuç çıkarırken aralarında tek fark bulunan düzenekleri karşılaştırmalısın.
Adım 1: 2. sistemin suyunda Y yoktur ama X çoktur. X, balıkların azotlu atığıdır; yani bu suda azot içeren madde vardır. Marulların büyümemesi azotun bulunmamasından değil, azotun marulların kullanabildiği biçimde olmamasından kaynaklanır. I yanlıştır.
Adım 2: 1. ve 3. sistemlerin ikisinde de bakteri vardır; aralarındaki tek fark maruldur. Marul bulunan 1. sistemde Y az, marul bulunmayan 3. sistemde Y çoktur. Demek ki marullar Y'yi sudan almaktadır. II doğrudur.
Adım 3: Bakteri bulunan 1. ve 3. sistemlerde X azdır. Bakteri bulunmayan 2. sistemde ise X birikmiş, Y hiç oluşmamıştır. Suya dışarıdan Y katılmadığına göre Y'yi bakteriler X'ten üretmektedir. Marullar bu Y'yi sudan almış (Adım 2) ve Y bulunan 1. sistemde büyümüş, yalnızca X bulunan 2. sistemde büyümemiştir. Demek ki balık atığındaki azot, bakteriler sayesinde marulların kullanabildiği bir bileşik hâlinde yeniden bitkilere ulaşmıştır. Doğada da azot döngüsü böyle sürer: topraktaki bakteriler, atıklardaki azotu bitkilerin kullanabileceği bileşiklere dönüştürür. III doğrudur.
Sık yapılan hata: "Azot var" ile "bitkinin kullanabileceği azot var" bilgilerini aynı saymak. Havanın büyük bölümü azot gazıdır ama bitkiler bu azotu doğrudan kullanamaz; burada da X'teki azot, bakteriler onu Y'ye dönüştürmeden marulların işine yaramaz.
Cevap D.`
}
);
