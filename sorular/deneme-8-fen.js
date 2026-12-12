// Deneme 8 (Aylık deneme, 14 Eylül 2026 - 26 Mart 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Fotosentez ve solunum + Asitler ve bazlar 1 (F.8.6.2.3), Fiziksel ve kimyasal değişim + Kimyasal tepkime + Isı 1 (F.8.4.2.1),
// Basit makineler: çıkrık + eğik düzlem 1 (F.8.5.1.2), Fotosentez + Mevsimler + Besin zinciri 1 (F.8.6.2.2)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-8"] = window.LGS_DENEME["deneme-8"] || []).push(
{
  id: "dn8-fen-01",
  ders: "fen",
  konu: "fotosentez-solunum",
  kazanim: "F.8.6.2.3",
  zorluk: 3,
  soru: `Bromtimol mavisi; asidik sıvılarda sarı, nötr sıvılarda yeşil, bazik sıvılarda mavi renk alan bir asit-baz ayracıdır. Suda çözünen karbondioksit arttıkça suyun asitliği artar, azaldıkça suyun asitliği azalır.
Bir öğrenci, dört özdeş deney tüpüne eşit miktarda su ve aynı sayıda damla bromtimol mavisi koymuş, dört tüpteki sıvının da yeşil olduğunu görmüştür. Tüpleri tablodaki gibi hazırlayıp ağızlarını tıpayla kapatmış ve aynı sıcaklıkta üç saat bekletmiştir. 1. ve 2. tüpe konan su bitkisi dalları aynı türden ve eşit büyüklüktedir.
Buna göre;
I. 1. tüpteki su bitkisi üç saat boyunca yalnızca fotosentez yapmış, solunum yapmamıştır.
II. Üç saatin sonunda 2. tüpteki sıvının pH değeri, 1. tüpteki sıvının pH değerinden küçüktür.
III. 4. tüp, 1. ve 3. tüplerdeki renk değişiminin ışıktan değil, tüplerdeki canlılardan kaynaklandığını gösterir.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Tüp</th><th>Tüpe konan canlı</th><th>Bekletildiği ortam</th><th>Üç saat sonra sıvının rengi</th></tr><tr><td>1</td><td>Su bitkisi dalı</td><td>Aydınlık</td><td>Mavi</td></tr><tr><td>2</td><td>Su bitkisi dalı</td><td>Karanlık</td><td>Sarı</td></tr><tr><td>3</td><td>Su salyangozu</td><td>Aydınlık</td><td>Sarı</td></tr><tr><td>4</td><td>Canlı konmadı</td><td>Aydınlık</td><td>Yeşil</td></tr></table>`,
  secenekler: ["Yalnız II", "I ve II", "II ve III", "I, II ve III"],
  dogru: 2,
  hatalar: [
    "Kontrol düzeneğini görmeme: 4. tüp de aydınlıkta beklemiş ama rengi değişmemiştir. Aydınlıktaki 1. ve 3. tüplerden tek farkı içinde canlı bulunmamasıdır; bu yüzden III de doğrudur.",
    "Fotosentez yapan bitkinin solunum yapmadığını sanma: bitki aydınlıkta da solunum yapar, I yanlıştır. Ayrıca 4. tüp, renk değişiminin canlılardan kaynaklandığını gösteren kontrol düzeneğidir; III doğrudur.",
    null,
    "Fotosentez yapan bitkinin solunum yapmadığını sanma: 1. tüpte sıvının maviye dönmesi solunumun durduğunu değil, fotosentezde kullanılan karbondioksitin solunumda üretilenden fazla olduğunu gösterir; I yanlıştır."
  ],
  aciklama: `Solunum, hücrelerde besinden enerji elde edilmesidir; her canlı hücrede, aydınlıkta da karanlıkta da sürer ve karbondioksit açığa çıkarır. Fotosentez ise ışık varken gerçekleşir ve karbondioksit kullanır.
Adım 1: Renkleri karbondioksite çevir. Sıvı sarıya döndüyse asitlik artmış, yani sudaki karbondioksit artmıştır. Maviye döndüyse asitlik azalmış, yani sudaki karbondioksit azalmıştır. Yeşil kaldıysa karbondioksit miktarı değişmemiştir.
Adım 2 (I): 2. tüpte aynı türden bitki karanlıkta suya karbondioksit vermiştir; demek ki bu bitki solunum yapar. Solunum ışığa bağlı olmadığından 1. tüpteki bitki de üç saat boyunca solunum yapmıştır. 1. tüpte sıvının maviye dönmesi, fotosentezde kullanılan karbondioksitin solunumda üretilenden fazla olduğunu gösterir; solunumun durduğunu göstermez. I yanlıştır.
Adım 3 (II): 2. tüpteki sıvı sarıdır, yani asidiktir (pH değeri 7'den küçük). 1. tüpteki sıvı mavidir, yani baziktir (pH değeri 7'den büyük). 2. tüpteki sıvının pH değeri daha küçüktür. II doğrudur.
Adım 4 (III): 1., 3. ve 4. tüpler aynı sıcaklıkta, aydınlıkta ve aynı süre beklemiştir. 4. tüpün tek farkı içinde canlı olmamasıdır ve rengi değişmemiştir. Öyleyse 1. ve 3. tüplerdeki renk değişimini ışık değil, canlılar oluşturmuştur. Böyle bir karşılaştırma tüpüne kontrol düzeneği denir. III doğrudur.
Sık yapılan hata: "Bitki gündüz fotosentez, gece solunum yapar." demek. Bitki gündüz ikisini birlikte yapar; gece ise fotosentez yapamaz, solunumu sürdürür.
Cevap C.`
},
{
  id: "dn8-fen-02",
  ders: "fen",
  konu: "fiziksel-kimyasal-degisim",
  kazanim: "F.8.4.2.1",
  zorluk: 3,
  soru: `Kış sporları yapanların kullandığı iki ürünün çalışma biçimi aşağıda açıklanmıştır.
K ürünü (tekrar kullanılabilen el ısıtıcısı): Ağzı kapalı plastik torbanın içinde sıvı hâlde bir madde ile küçük bir metal disk bulunur. Diske basıldığında sıvı birkaç saniye içinde katılaşır ve torba ısınır. Katılaşan torba kaynar suda bir süre bekletilirse içindeki madde yeniden sıvılaşır; torba soğuduktan sonra tekrar kullanılabilir.
L ürünü (kendiliğinden ısınan içecek kutusu): Kutunun tabanındaki kapalı bölmede sönmemiş kireç ile su birbirine değmeden durur. Kutunun altındaki düğmeye basıldığında ikisi karışır ve tepkimeye girerek sönmüş kireç adı verilen yeni bir maddeye dönüşür; bu sırada kutudaki içecek ısınır. Bölme, tepkime boyunca kapalı kalır.
**Buna göre aşağıdakilerden hangisi __yanlıştır__?**`,
  gorsel: null,
  secenekler: [
    "K ürünündeki sıvı katılaşırken torbanın içinde yeni bir madde oluşur.",
    "K ürünündeki madde katılaşırken ısı verir, kaynar suda sıvılaşırken ısı alır.",
    "L ürünündeki kapalı bölmede bulunan maddelerin toplam kütlesi tepkime sonunda değişmez.",
    "L ürününde oluşan sönmüş kireç, sönmemiş kireçten de sudan da farklı özelliktedir."
  ],
  dogru: 0,
  hatalar: [
    null,
    "Hâl değişiminde ısı alışverişinin yönünü karıştırma: katılaşan (donan) madde çevresine ısı verir, sıvılaşan (eriyen) madde çevresinden ısı alır. Torba bu yüzden katılaşırken ısınır; bu ifade doğrudur.",
    "Kütlenin korunumunu gözden kaçırma: bölme kapalı olduğundan içeri madde girmez, dışarı madde çıkmaz. Tepkimeye giren maddelerin toplam kütlesi, oluşan maddenin kütlesine eşittir; bu ifade doğrudur.",
    "Yeni maddenin özelliklerini, kendisini oluşturan maddelerin özellikleriyle aynı sanma: kimyasal tepkimede oluşan madde, tepkimeye giren maddelerden farklı özellik gösterir; bu ifade doğrudur."
  ],
  aciklama: `Fiziksel değişimde maddenin görünüşü ya da hâli değişir, kimliği aynı kalır. Kimyasal değişimde ise maddenin kimliği değişir, yeni madde oluşur. Isı açığa çıkması tek başına kimyasal değişim kanıtı değildir.
Adım 1 (A): K ürünündeki sıvı katılaşmış, kaynar suda yeniden sıvılaşmıştır. Bu bir hâl değişimidir; madde aynı maddedir. K ürününde fiziksel değişim olur, yeni madde oluşmaz. A yanlıştır.
Adım 2 (B): Katılaşan (donan) madde çevresine ısı verir; torbanın ısınmasının nedeni budur. Sıvılaşan (eriyen) madde ise çevresinden ısı alır; torbadaki madde bu ısıyı kaynar sudan alır. B doğrudur.
Adım 3 (C): Kimyasal tepkimelerde kütle korunur. L ürünündeki bölme kapalı olduğundan içeri madde girmez, dışarı madde çıkmaz; toplam kütle değişmez. C doğrudur.
Adım 4 (D): Sönmemiş kireç ile su tepkimeye girip yeni bir maddeye dönüşmüştür. Bu kimyasal değişimdir; oluşan sönmüş kireç, kendisini oluşturan iki maddeden de farklı özelliktedir. D doğrudur.
Sık yapılan hata: "Isındı, öyleyse kimyasal değişim oldu." demek. Donma ve yoğuşma gibi hâl değişimlerinde de çevreye ısı verilir.
Cevap A.`
},
{
  id: "dn8-fen-03",
  ders: "fen",
  konu: "basit-makineler",
  kazanim: "F.8.5.1.2",
  zorluk: 4,
  soru: `Bir balıkçı barınağında tekneler, bakım için şekildeki düzenekle denizden karaya çekilmektedir. Tekne, tekerlekli bir taşıma arabasının üzerinde rampadan yukarı çıkarılır. Arabaya bağlı halat rampaya paralel uzanır ve rampanın üst ucundaki çıkrığın silindirine sarılır. Balıkçı, çıkrığın kolunu çevirerek tekneyi rampanın alt ucundan üst ucuna kadar sabit hızla çeker.
Balıkçı bu düzenekte değişiklik yapmak istemektedir. İsteği şudur: Tekne yine rampanın alt ucundan üst ucuna, aynı yüksekliğe çıkarılacak; kola uygulaması gereken kuvvet küçülecek, ancak kolu çevirdiği tur sayısı artmayacaktır.
(Sürtünmeler ile halatın ağırlığı ve kalınlığı önemsizdir.)
**Buna göre aşağıdaki değişikliklerden hangisi yapıldığında balıkçının isteği kesinlikle gerçekleşir?**`,
  gorsel: `<svg viewBox="0 0 560 250" role="img" aria-label="Denizden karaya yükselen bir rampa. Rampanın üzerinde tekerlekli taşıma arabasında bir tekne duruyor. Arabaya bağlı halat rampaya paralel uzanıp rampanın üst ucundaki çıkrığın silindirine sarılıyor. Çıkrığın silindirine bir kol bağlı."><polygon points="20,196 97,196 60,210 20,210" fill="var(--vurgu)" fill-opacity="0.18"/><path d="M20 196 q9.6 -6 19.25 0 t19.25 0 t19.25 0 t19.25 0" fill="none" stroke="var(--vurgu)" stroke-width="2"/><polygon points="60,210 380,90 530,90 530,210" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><line x1="20" y1="210" x2="540" y2="210" stroke="currentColor" stroke-width="2"/><text x="22" y="232" font-size="14" fill="currentColor">Deniz</text><text x="400" y="150" font-size="14" text-anchor="middle" fill="currentColor">Rampa</text><line x1="236" y1="186" x2="198" y2="160" stroke="currentColor" stroke-width="1.5"/><text x="240" y="196" font-size="14" fill="currentColor">Taşıma arabası</text><g transform="translate(170.5,168.6) rotate(-20.56)"><polygon points="-50,-44 54,-44 40,-18 -40,-18" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="-16" y="-58" width="28" height="14" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="-44" y="-18" width="88" height="6" fill="currentColor"/><circle cx="-26" cy="-6" r="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="26" cy="-6" r="6" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/></g><text x="120" y="100" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">Tekne</text><line x1="206.4" y1="139.1" x2="403" y2="65.3" stroke="var(--vurgu2)" stroke-width="3"/><text x="292" y="92" font-size="14" text-anchor="middle" fill="currentColor">Halat</text><line x1="406.5" y1="74.7" x2="396" y2="90" stroke="currentColor" stroke-width="2"/><line x1="406.5" y1="74.7" x2="417.7" y2="90" stroke="currentColor" stroke-width="2"/><circle cx="406.5" cy="74.7" r="10" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><circle cx="406.5" cy="74.7" r="2.5" fill="currentColor"/><line x1="406.5" y1="74.7" x2="440" y2="42" stroke="var(--vurgu)" stroke-width="4"/><circle cx="440" cy="42" r="5" fill="var(--vurgu)"/><text x="450" y="40" font-size="14" font-weight="bold" fill="currentColor">Kol</text><text x="428" y="80" font-size="14" font-weight="bold" fill="currentColor">Silindir</text><text x="430" y="16" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">Çıkrık</text><line x1="539" y1="90" x2="539" y2="210" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="534" y1="90" x2="544" y2="90" stroke="currentColor" stroke-width="1.5"/><line x1="534" y1="210" x2="544" y2="210" stroke="currentColor" stroke-width="1.5"/><text x="556" y="150" font-size="14" text-anchor="middle" fill="currentColor" transform="rotate(-90 556 150)">Yükseklik</text></svg>`,
  secenekler: [
    "Çıkrığın silindirini daha ince bir silindirle değiştirmek",
    "Rampayı, üst ucu aynı yükseklikte kalacak biçimde uzatmak",
    "Rampayı yüksekliği değişmeden uzatıp daha kalın bir silindir takmak",
    "Çıkrığın kolunu daha uzun bir kolla değiştirmek"
  ],
  dogru: 3,
  hatalar: [
    "İsteğin yalnızca birine bakma: silindir incelince kola uygulanan kuvvet küçülür, ama her turda silindire daha az halat sarılır. Aynı uzunluktaki halatı sarmak için kol daha çok tur çevrilir.",
    "Eğik düzlemde uzayan yolu unutma: rampa uzayıp eğim azalınca halatı çeken kuvvet ve kola uygulanan kuvvet küçülür, ama sarılacak halat uzar. Silindir aynı kaldığından tur sayısı artar.",
    "Zıt etkileri hesaba katmama: rampanın uzaması kuvveti küçültür, silindirin kalınlaşması büyütür; hangisinin ağır basacağı bilinmez. Ayrıca kol aynı kaldıkça kuvvet küçülürse tur sayısı artmak zorundadır; istek kesin olarak gerçekleşmez.",
    null
  ],
  aciklama: `Basit makinelerde işten kazanç yoktur: kuvvet küçülüyorsa kuvvetin uygulandığı yol uzar. Bu düzenekte iki basit makine birlikte çalışır: rampa (eğik düzlem) ve çıkrık.
Adım 1: Tur sayısını neyin belirlediğini bul. Kol bir tur döndüğünde silindire, silindirin çevresi kadar halat sarılır. Sarılacak halatın uzunluğu rampanın uzunluğu kadardır. Yani rampa uzarsa ya da silindir incelirse tur sayısı artar; kolun uzunluğu tur sayısını etkilemez.
Adım 2: Kuvveti neyin belirlediğini bul. Rampanın eğimi azalırsa halatı çeken kuvvet küçülür. Çıkrıkta kol uzarsa ya da silindir incelirse kola uygulanan kuvvet küçülür.
Adım 3 (A): Silindir incelirse kuvvet küçülür ama her turda daha az halat sarılır; tur sayısı artar. İstek gerçekleşmez.
Adım 4 (B): Rampa uzarsa eğim azalır, kuvvet küçülür; ama sarılacak halat uzar, tur sayısı artar. İstek gerçekleşmez.
Adım 5 (C): Rampanın uzaması kuvveti küçültür, silindirin kalınlaşması büyütür. Tur sayısını da biri artırır, öteki azaltır. Sonuç hangi değişikliğin ağır bastığına bağlıdır. Üstelik kol aynı kaldığı sürece kuvvet küçülüyorsa elin aldığı yol, yani tur sayısı artmak zorundadır. İstek kesin olarak gerçekleşmez.
Adım 6 (D): Kol uzarsa kola uygulanan kuvvet küçülür. Silindir ve rampa aynı kaldığından tur sayısı değişmez. İstek gerçekleşir.
Sağlama: D'de de işten kazanç yoktur. Tur sayısı aynıdır ama kol uzadığı için el her turda daha büyük bir çember çizer; kuvvet küçülürken elin aldığı yol uzar.
Cevap D.`
},
{
  id: "dn8-fen-04",
  ders: "fen",
  konu: "fotosentez-solunum",
  kazanim: "F.8.6.2.2",
  zorluk: 4,
  soru: `Fitoplanktonlar, denizlerin yüzeye yakın sularında yaşayan ve fotosentez yapan mikroskobik canlılardır; denizlerdeki besin zincirlerinin ilk halkasını oluştururlar. Bir araştırma ekibi, biri Kuzey Yarım Küre'de diğeri Güney Yarım Küre'de bulunan ve Ekvator'a uzaklıkları eşit olan X ve Y deniz bölgelerinde, aynı hacimdeki yüzey suyunda bulunan fitoplankton miktarını bir yıl boyunca her ay ölçmüştür. Ekip, bu iki bölgede fitoplankton miktarının yalnızca deniz yüzeyinde birim yüzeye düşen Güneş enerjisine bağlı olarak değiştiğini; bu enerji arttıkça fitoplanktonların fotosentez hızının ve miktarının arttığını belirlemiştir. Ölçüm sonuçları grafikte verilmiştir.
Buna göre;
I. Y bölgesi Kuzey Yarım Küre'dedir.
II. X bölgesinde fitoplankton miktarının aralık ayında en fazla olmasının nedeni, Dünya'nın aralık ayında Güneş'e haziran ayındakinden daha yakın olmasıdır.
III. Aralık ayında, aynı hacimdeki yüzey suyunda fitoplanktonlardan besin zincirinin öteki halkalarına aktarılabilecek enerji X bölgesinde Y bölgesindekinden fazladır.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 340" role="img" aria-label="Fitoplankton miktarının aylara göre değişimi grafiği. X bölgesi: ocak 8, şubat 7, mart 5, nisan 3, mayıs 2, haziran 1, temmuz 2, ağustos 3, eylül 5, ekim 7, kasım 8, aralık 9 birim. Y bölgesi: ocak 2, şubat 3, mart 5, nisan 7, mayıs 8, haziran 9, temmuz 8, ağustos 7, eylül 5, ekim 3, kasım 2, aralık 1 birim."><text x="280" y="18" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">Grafik: Fitoplankton miktarının aylara göre değişimi</text><line x1="130" y1="42" x2="170" y2="42" stroke="var(--vurgu)" stroke-width="3"/><circle cx="150" cy="42" r="5" fill="var(--vurgu)"/><text x="178" y="47" font-size="14" fill="currentColor">X bölgesi</text><line x1="320" y1="42" x2="360" y2="42" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="7 4"/><rect x="335" y="37" width="10" height="10" fill="var(--vurgu2)"/><text x="368" y="47" font-size="14" fill="currentColor">Y bölgesi</text><text x="62" y="285" font-size="14" text-anchor="end" fill="currentColor">0</text><line x1="70" y1="238" x2="532" y2="238" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="62" y="243" font-size="14" text-anchor="end" fill="currentColor">2</text><line x1="70" y1="196" x2="532" y2="196" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="62" y="201" font-size="14" text-anchor="end" fill="currentColor">4</text><line x1="70" y1="154" x2="532" y2="154" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="62" y="159" font-size="14" text-anchor="end" fill="currentColor">6</text><line x1="70" y1="112" x2="532" y2="112" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="62" y="117" font-size="14" text-anchor="end" fill="currentColor">8</text><line x1="70" y1="70" x2="532" y2="70" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="62" y="75" font-size="14" text-anchor="end" fill="currentColor">10</text><line x1="70" y1="280" x2="532" y2="280" stroke="currentColor" stroke-width="2"/><line x1="70" y1="62" x2="70" y2="280" stroke="currentColor" stroke-width="2"/><line x1="86" y1="280" x2="86" y2="285" stroke="currentColor" stroke-width="2"/><text x="86" y="301" font-size="14" text-anchor="middle" fill="currentColor">Oca</text><line x1="125" y1="280" x2="125" y2="285" stroke="currentColor" stroke-width="2"/><text x="125" y="301" font-size="14" text-anchor="middle" fill="currentColor">Şub</text><line x1="164" y1="280" x2="164" y2="285" stroke="currentColor" stroke-width="2"/><text x="164" y="301" font-size="14" text-anchor="middle" fill="currentColor">Mar</text><line x1="203" y1="280" x2="203" y2="285" stroke="currentColor" stroke-width="2"/><text x="203" y="301" font-size="14" text-anchor="middle" fill="currentColor">Nis</text><line x1="242" y1="280" x2="242" y2="285" stroke="currentColor" stroke-width="2"/><text x="242" y="301" font-size="14" text-anchor="middle" fill="currentColor">May</text><line x1="281" y1="280" x2="281" y2="285" stroke="currentColor" stroke-width="2"/><text x="281" y="301" font-size="14" text-anchor="middle" fill="currentColor">Haz</text><line x1="320" y1="280" x2="320" y2="285" stroke="currentColor" stroke-width="2"/><text x="320" y="301" font-size="14" text-anchor="middle" fill="currentColor">Tem</text><line x1="359" y1="280" x2="359" y2="285" stroke="currentColor" stroke-width="2"/><text x="359" y="301" font-size="14" text-anchor="middle" fill="currentColor">Ağu</text><line x1="398" y1="280" x2="398" y2="285" stroke="currentColor" stroke-width="2"/><text x="398" y="301" font-size="14" text-anchor="middle" fill="currentColor">Eyl</text><line x1="437" y1="280" x2="437" y2="285" stroke="currentColor" stroke-width="2"/><text x="437" y="301" font-size="14" text-anchor="middle" fill="currentColor">Eki</text><line x1="476" y1="280" x2="476" y2="285" stroke="currentColor" stroke-width="2"/><text x="476" y="301" font-size="14" text-anchor="middle" fill="currentColor">Kas</text><line x1="515" y1="280" x2="515" y2="285" stroke="currentColor" stroke-width="2"/><text x="515" y="301" font-size="14" text-anchor="middle" fill="currentColor">Ara</text><polyline fill="none" stroke="var(--vurgu)" stroke-width="3" points="86,112 125,133 164,175 203,217 242,238 281,259 320,238 359,217 398,175 437,133 476,112 515,91"/><polyline fill="none" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="7 4" points="86,238 125,217 164,175 203,133 242,112 281,91 320,112 359,133 398,175 437,217 476,238 515,259"/><circle cx="86" cy="112" r="5" fill="var(--vurgu)"/><circle cx="125" cy="133" r="5" fill="var(--vurgu)"/><circle cx="164" cy="175" r="5" fill="var(--vurgu)"/><circle cx="203" cy="217" r="5" fill="var(--vurgu)"/><circle cx="242" cy="238" r="5" fill="var(--vurgu)"/><circle cx="281" cy="259" r="5" fill="var(--vurgu)"/><circle cx="320" cy="238" r="5" fill="var(--vurgu)"/><circle cx="359" cy="217" r="5" fill="var(--vurgu)"/><circle cx="398" cy="175" r="5" fill="var(--vurgu)"/><circle cx="437" cy="133" r="5" fill="var(--vurgu)"/><circle cx="476" cy="112" r="5" fill="var(--vurgu)"/><circle cx="515" cy="91" r="5" fill="var(--vurgu)"/><rect x="81" y="233" width="10" height="10" fill="var(--vurgu2)"/><rect x="120" y="212" width="10" height="10" fill="var(--vurgu2)"/><rect x="159" y="170" width="10" height="10" fill="var(--vurgu2)"/><rect x="198" y="128" width="10" height="10" fill="var(--vurgu2)"/><rect x="237" y="107" width="10" height="10" fill="var(--vurgu2)"/><rect x="276" y="86" width="10" height="10" fill="var(--vurgu2)"/><rect x="315" y="107" width="10" height="10" fill="var(--vurgu2)"/><rect x="354" y="128" width="10" height="10" fill="var(--vurgu2)"/><rect x="393" y="170" width="10" height="10" fill="var(--vurgu2)"/><rect x="432" y="212" width="10" height="10" fill="var(--vurgu2)"/><rect x="471" y="233" width="10" height="10" fill="var(--vurgu2)"/><rect x="510" y="254" width="10" height="10" fill="var(--vurgu2)"/><text x="20" y="171" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor" transform="rotate(-90 20 171)">Fitoplankton miktarı (birim)</text><text x="301" y="330" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">Aylar</text></svg>`,
  secenekler: ["Yalnız I", "I ve III", "II ve III", "I, II ve III"],
  dogru: 1,
  hatalar: [
    "Üreticiyle enerji akışı arasında bağ kurmama: besin zincirine enerji üreticilerle girer. Aralıkta X bölgesinde fitoplankton çok daha fazla olduğundan öteki halkalara aktarılabilecek enerji de fazladır; III de doğrudur.",
    null,
    "Mevsimleri uzaklıkla açıklama ve yarım küreyi yanlış belirleme: neden uzaklık olsaydı Y bölgesinde de fitoplankton aralıkta artardı; II yanlıştır. Y bölgesi en çok enerjiyi haziranda aldığı için Kuzey Yarım Küre'dedir; I doğrudur.",
    "Mevsimleri uzaklıkla açıklama: Dünya aralıkta Güneş'e biraz daha yakındır ama fitoplanktonun artma nedeni bu değildir. Öyle olsaydı Y bölgesinde de aralıkta artış görülürdü; II yanlıştır."
  ],
  aciklama: `Mevsimlerin nedeni Dünya'nın dönme ekseninin eğik olmasıdır. Eksen eğik olduğu için Güneş ışınları yılın bir bölümünde bir yarım küreye daha dik, ötekine daha eğik gelir. Işınlar ne kadar dik gelirse birim yüzeye düşen enerji o kadar fazla olur. Haziranda Kuzey Yarım Küre, aralıkta Güney Yarım Küre daha çok enerji alır.
Adım 1: Grafiği oku. Fitoplankton miktarı X bölgesinde aralıkta en fazla (9 birim), haziranda en azdır (1 birim). Y bölgesinde ise haziranda en fazla (9 birim), aralıkta en azdır (1 birim).
Adım 2 (I): Fitoplankton miktarı yalnızca birim yüzeye düşen Güneş enerjisine bağlıdır. Y bölgesi en çok enerjiyi haziranda almaktadır. Haziranda daha çok enerji alan yarım küre Kuzey Yarım Küre'dir. I doğrudur. (X bölgesi de Güney Yarım Küre'dedir.)
Adım 3 (II): Dünya aralık ayında Güneş'e gerçekten biraz daha yakındır; ama neden bu olsaydı iki bölgede de fitoplankton aralıkta artardı. Oysa Y bölgesinde fitoplankton aralıkta en az düzeydedir. Fark, ışınların geliş açısından kaynaklanır: Aralıkta ışınlar Güney Yarım Küre'ye daha dik gelir. II yanlıştır.
Adım 4 (III): Fitoplanktonlar üreticidir; besin zincirine enerji, onların fotosentezle ürettiği besinle girer. Aralıkta aynı hacimdeki suda X bölgesinde 9 birim, Y bölgesinde 1 birim fitoplankton vardır. Üreticinin fazla olduğu X bölgesinde öteki halkalara aktarılabilecek enerji de fazladır. III doğrudur.
Sık yapılan hata: Mevsimleri Dünya'nın Güneş'e uzaklığıyla açıklamak. Neden uzaklık olsaydı iki yarım kürede aynı anda aynı mevsim yaşanırdı.
Cevap B.`
}
);
