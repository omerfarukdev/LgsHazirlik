// Deneme 13 (Aylık deneme, 14 Eylül 2026 - 14 Mayıs 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Sürdürülebilir kalkınma + Isı ve hâl değişimi 1 (F.8.6.4.1), Solunum + Ayrıştırıcılar 1 (F.8.6.2.3), Elektriklenme + Topraklama 1 (F.8.7.1.1), Topraklama + Yüklerin etkileşimi 1 (F.8.7.2.2)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-13"] = window.LGS_DENEME["deneme-13"] || []).push(
{
  id: "dn13-fen-01",
  ders: "fen",
  konu: "surdurulebilir-kalkinma",
  kazanim: "F.8.6.4.1",
  zorluk: 3,
  soru: `Fen kulübü öğrencileri, yemek pişirirken yakıtın nasıl tasarruflu kullanılacağını araştırmıştır. Özdeş üç tencereye 1,5'er litre su ve eşit büyüklükte birer patates koymuş, tencereleri her birinin kendi tüpü olan özdeş üç küçük ocakta aynı anda ısıtmaya başlamışlardır. Üç ocak da su kaynayana kadar en yüksek ayarda yakılmış, su kaynayınca tablodaki ayara getirilmiştir. Üç tencerede de su, patatesler pişene kadar kaynamayı sürdürmüştür. Harcanan gaz, tüpler deneyden önce ve sonra tartılarak bulunmuştur.
(Ocakta yanan gaz arttıkça tencereye verilen ısı da artar.)
Öğrenciler, deney sonuçlarına dayanan bir tasarruf önerisini gerekçesiyle birlikte okul panosuna yazacaktır.
**Buna göre aşağıdakilerin hangisinde hem öneri hem de gerekçesi deney sonuçlarıyla uyumludur?**`,
  gorsel: `<table class="tablo"><tr><th>Tencere</th><th>Kapak</th><th>Su kaynadıktan sonra ocağın ayarı</th><th>Kaynayan suyun sıcaklığı</th><th>Su kaynadıktan sonra patatesin pişme süresi</th><th>Harcanan gaz</th><th>Deney sonunda tencerede kalan su</th></tr><tr><td>K</td><td>Açık</td><td>En yüksek</td><td>99 °C</td><td>25 dakika</td><td>80 g</td><td>0,8 L</td></tr><tr><td>L</td><td>Açık</td><td>En kısık</td><td>99 °C</td><td>25 dakika</td><td>35 g</td><td>1,3 L</td></tr><tr><td>M</td><td>Kapalı</td><td>En kısık</td><td>99 °C</td><td>25 dakika</td><td>30 g</td><td>1,4 L</td></tr></table>`,
  secenekler: [
    "Su kaynayınca ocak kısılmalıdır; çünkü kısık ateşte su daha yüksek sıcaklıkta kaynar ve patates daha kısa sürede pişer.",
    "Su kaynayınca ocak kısılmalıdır; çünkü kaynayan suya daha çok ısı vermek suyun sıcaklığını artırmaz, suyun daha çok buharlaşmasına yol açar.",
    "Tencerenin kapağı kapatılmalıdır; çünkü kapalı tencerede su daha yüksek sıcaklıkta kaynar ve patates daha az gazla pişer.",
    "Tencerenin kapağı açık tutulmalıdır; çünkü buharlaşan su tencereden ısı uzaklaştırır ve suyun kaynaması kolaylaşır."
  ],
  dogru: 1,
  hatalar: [
    "Gerekçeyi tabloyla denetlememe: öneri doğrudur ama gerekçe yanlıştır. K ve L tencerelerinde su aynı sıcaklıkta (99 °C) kaynamış, patates aynı sürede (25 dakika) pişmiştir; kısık ateş suyu daha sıcak yapmamıştır.",
    null,
    "Kapağın etkisini yanlış açıklama: kapalı tencerede daha az gaz harcandığı doğrudur, ama su yine 99 °C'ta kaynamıştır. Kapak, buharla birlikte tencereden kaçan ısıyı azalttığı için tasarruf sağlar; gerekçe yanlıştır.",
    "Veriyi ters okuma: en az gaz, kapağı kapalı olan M tenceresinde harcanmıştır. Buharlaşan su tencereden ısı götürür; bu, kaynamayı kolaylaştırmaz, daha çok yakıt harcanmasına yol açar."
  ],
  aciklama: `Su kaynarken aldığı ısı sıcaklığını artırmaz; bu ısı suyun sıvı hâlden gaz hâle geçmesine, yani buharlaşmasına harcanır. Bu yüzden kaynayan suyun sıcaklığı, altındaki ateş ne kadar harlı olursa olsun aynı kalır.
Adım 1 (K ile L): İki tencerenin de kapağı açıktır; aralarındaki tek fark, su kaynadıktan sonraki ocak ayarıdır. K'de 80 g, L'de 35 g gaz harcanmıştır; yani K'deki suya daha çok ısı verilmiştir. Buna karşın iki tencerede de su 99 °C'ta kaynamış, patates 25 dakikada pişmiştir.
Adım 2: Fazladan verilen ısı nereye gitmiştir? K'de 0,8 L, L'de 1,3 L su kalmıştır. Fazla ısı suyu daha sıcak yapmamış, daha çok suyu buharlaştırmıştır. Demek ki su kaynayınca ocağı kısmak pişme süresini uzatmadan gaz tasarrufu sağlar. B'de öneri de gerekçe de sonuçlarla uyumludur.
Adım 3 (A): Öneri doğrudur ama gerekçe yanlıştır. Kısık ateşte su daha yüksek sıcaklıkta kaynamamış, patates de daha kısa sürede pişmemiştir.
Adım 4 (L ile M): Bu iki tencerenin tek farkı kapaktır. Kapalı tencerede daha az gaz harcanmıştır (30 g, 35 g'dan az); çünkü kapak, buharın ve buharla birlikte ısının tencereden kaçmasını azaltır. M'de 1,4 L su kalması da bunu gösterir. Ancak su yine 99 °C'ta kaynamıştır. C'de öneri doğru, gerekçe yanlıştır. D'deki öneri ise sonuçlara terstir.
Sık yapılan hata: "Ateş ne kadar harlıysa su o kadar sıcak olur, yemek o kadar çabuk pişer." diye düşünmek. Harlı ateş kaynayan suyu daha sıcak yapmaz; yakıtı da suyu da boşa harcar.
Cevap B.`
},
{
  id: "dn13-fen-02",
  ders: "fen",
  konu: "fotosentez-solunum",
  kazanim: "F.8.6.2.3",
  zorluk: 3,
  soru: `Bir belediye tesisinde sebze ve meyve artıkları gübreye dönüştürülmektedir. Artıkları, yığının içinde yaşayan bakteri ve mantar gibi ayrıştırıcı canlılar parçalar. Bu canlıların solunumla besinlerden açığa çıkardığı enerjinin bir bölümü ısı olarak yığına yayılır.
Tesisin kapalı bir bölümünde aynı artıklardan eşit kütlede iki yığın hazırlanmıştır. X yığını, ilk günden başlayarak iki günde bir karıştırılıp havalandırılmıştır. Y yığını ise sıkıştırılıp hava geçirmeyen bir örtüyle kapatılmış; 12. günde örtüsü kaldırılmış ve bu yığın da iki günde bir karıştırılmaya başlanmıştır. Yığınların ortasındaki sıcaklık 20 gün boyunca ölçülmüş ve grafik çizilmiştir. Bölümün sıcaklığı bu sürede 18 °C'ta sabit tutulmuş, yığınlar başka hiçbir yolla ısıtılmamıştır.
Buna göre;
I. Y yığınındaki canlılar, ilk 12 günde ortamlarında oksijen bulunmadığı için besinlerden enerji elde edememiştir.
II. İlk 12 günde X yığınındaki canlıların açığa çıkardığı enerji, Y yığınındaki canlıların açığa çıkardığı enerjiden fazladır.
III. Y yığınında 12. günden sonra sıcaklığın yükselmesi, bu yığındaki canlıların oksijenli solunum yapmaya başlamasıyla açıklanır.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 370" role="img" aria-label="X ve Y yığınlarının ortasındaki sıcaklığın 20 gün boyunca değişimi">
<text x="280" y="22" font-size="15" font-weight="bold" fill="currentColor" text-anchor="middle">Grafik: Yığınların ortasındaki sıcaklığın zamanla değişimi</text>
<text x="14" y="46" font-size="14" fill="currentColor">Sıcaklık (°C)</text>
<g stroke="currentColor" stroke-opacity="0.2"><line x1="70" y1="60" x2="530" y2="60"/><line x1="70" y1="100" x2="530" y2="100"/><line x1="70" y1="140" x2="530" y2="140"/><line x1="70" y1="180" x2="530" y2="180"/><line x1="70" y1="220" x2="530" y2="220"/><line x1="70" y1="260" x2="530" y2="260"/></g>
<line x1="70" y1="300" x2="536" y2="300" stroke="currentColor" stroke-width="2"/><line x1="70" y1="54" x2="70" y2="300" stroke="currentColor" stroke-width="2"/>
<g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="305">10</text><text x="62" y="265">20</text><text x="62" y="225">30</text><text x="62" y="185">40</text><text x="62" y="145">50</text><text x="62" y="105">60</text><text x="62" y="65">70</text></g>
<g font-size="14" fill="currentColor" text-anchor="middle"><text x="70" y="320">0</text><text x="116" y="320">2</text><text x="162" y="320">4</text><text x="208" y="320">6</text><text x="254" y="320">8</text><text x="300" y="320">10</text><text x="346" y="320">12</text><text x="392" y="320">14</text><text x="438" y="320">16</text><text x="484" y="320">18</text><text x="530" y="320">20</text><text x="300" y="350">Süre (gün)</text></g>
<line x1="70" y1="268" x2="530" y2="268" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 5"/>
<text x="526" y="288" font-size="14" fill="currentColor" text-anchor="end">Bölümün sıcaklığı (18 °C)</text>
<line x1="346" y1="60" x2="346" y2="300" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.6" stroke-dasharray="6 4"/>
<text x="352" y="76" font-size="14" fill="currentColor">Y'nin örtüsü kaldırıldı</text>
<polyline points="70,268 116,172 162,116 208,100 254,108 300,140 346,180 392,208 438,228 484,240 530,248" fill="none" stroke="var(--vurgu)" stroke-width="3"/>
<polyline points="70,268 116,248 162,240 208,240 254,240 300,240 346,240 392,188 438,140 484,116 530,112" fill="none" stroke="var(--vurgu2)" stroke-width="3" stroke-dasharray="8 5"/>
<g fill="var(--vurgu)"><circle cx="70" cy="268" r="5"/><circle cx="116" cy="172" r="5"/><circle cx="162" cy="116" r="5"/><circle cx="208" cy="100" r="5"/><circle cx="254" cy="108" r="5"/><circle cx="300" cy="140" r="5"/><circle cx="346" cy="180" r="5"/><circle cx="392" cy="208" r="5"/><circle cx="438" cy="228" r="5"/><circle cx="484" cy="240" r="5"/><circle cx="530" cy="248" r="5"/></g>
<g fill="var(--dolgu)" stroke="var(--vurgu2)" stroke-width="2"><rect x="110" y="242" width="12" height="12"/><rect x="156" y="234" width="12" height="12"/><rect x="202" y="234" width="12" height="12"/><rect x="248" y="234" width="12" height="12"/><rect x="294" y="234" width="12" height="12"/><rect x="340" y="234" width="12" height="12"/><rect x="386" y="182" width="12" height="12"/><rect x="432" y="134" width="12" height="12"/><rect x="478" y="110" width="12" height="12"/><rect x="524" y="106" width="12" height="12"/></g>
<g font-size="14" font-weight="bold" fill="currentColor"><text x="222" y="88">X yığını</text><text x="228" y="226">Y yığını</text></g>
</svg>`,
  secenekler: ["Yalnız I", "Yalnız II", "I ve III", "II ve III"],
  dogru: 3,
  hatalar: [
    "Oksijensiz solunumu yok sayma: Y yığını ilk 12 günde bölümden daha sıcaktır (25 °C, 18 °C'tan yüksek). Canlılar oksijen olmadan da besinlerden enerji elde etmiştir; I yanlıştır. II ve III ise doğrudur.",
    "Değişen koşulu grafikle eşleştirmeme: Y yığınının örtüsü 12. günde kaldırılmış ve sıcaklık hemen yükselmeye başlamıştır. Yığına oksijen girince canlılar oksijenli solunuma başlamıştır; III de doğrudur.",
    "Oksijensiz solunumu yok sayma: Y yığını ilk 12 günde bölümden sıcak kaldığına göre enerji açığa çıkmıştır; I yanlıştır. Ayrıca X yığını bu sürede çok daha sıcak olduğu için II doğrudur.",
    null
  ],
  aciklama: `Solunum, canlıların besinlerden enerji elde etmesidir. Oksijenli solunumda oksijen kullanılır. Oksijensiz solunum ise oksijen olmadan gerçekleşir ve aynı besinden daha az enerji açığa çıkarır.
Adım 1: Yığınları ısıtan tek şey, içlerindeki canlıların solunumla açığa çıkardığı enerjidir. Bölümün sıcaklığı 18 °C'ta sabit olduğuna göre bir yığın ne kadar sıcaksa o yığında o kadar çok enerji açığa çıkmaktadır.
Adım 2 (I): Y yığını ilk 12 günde hava almamıştır, ama sıcaklığı 25 °C'a çıkmış ve orada kalmıştır. Enerji açığa çıkmasaydı yığın 18 °C'a dönerdi. Demek ki canlılar oksijensiz solunumla enerji elde etmiştir. I yanlıştır.
Adım 3 (II): X yığınının sıcaklığı 2. günden 12. güne kadar 40 °C ve üzerindedir, Y yığınınınki ise 25 °C'ı geçmemiştir. Havalandırılan X yığınında oksijenli solunum yapılmış, daha çok enerji açığa çıkmıştır. II doğrudur.
Adım 4 (III): Y yığınının örtüsü 12. günde kaldırılıp yığın havalandırılınca sıcaklık 25 °C'tan 57 °C'a yükselmiştir. Değişen tek koşul yığına oksijen girmesidir. Canlılar, daha çok enerji açığa çıkaran oksijenli solunuma başlamıştır. III doğrudur.
Sık yapılan hata: "Oksijen yoksa solunum da olmaz." diye düşünmek. Maya, bazı bakteriler ve yorulan kas hücreleri oksijen olmadan da solunum yapabilir; yalnızca daha az enerji elde eder.
Cevap D.`
},
{
  id: "dn13-fen-03",
  ders: "fen",
  konu: "elektriklenme",
  kazanim: "F.8.7.1.1",
  zorluk: 4,
  soru: `Tarlada bitkilere püskürtülen ilacın büyük bölümü yapraklara tutunmadan yere düşer. Bir araştırma ekibi, bu kaybı azaltmak için ilaç damlacıklarının elektrikle yüklendiği bir püskürtme başlığını denemiştir. Başlık, yüklemeli çalıştırıldığında her damlacığa elektron vererek damlacıkları negatif yükler.
Ekip, başlangıçta nötr olan, aynı tür ve aynı boydaki domates fideleriyle üç uygulama yapmış; her uygulamada eşit miktarda ilaç püskürtmüştür:
1. uygulama: Tarlada, toprağa dikili fidelere yüksüz damlacıklar püskürtülmüştür.
2. uygulama: Tarlada, toprağa dikili fidelere yüklü damlacıklar püskürtülmüştür.
3. uygulama: Kuru plastik saksılara dikili, plastik bir rafın üzerinde duran fidelere yüklü damlacıklar püskürtülmüştür.
(Fidelerin sulu dokuları ve nemli toprak iletkendir; tarladaki fideler kökleriyle yere bağlıdır. Kuru plastik yalıtkandır; saksılardaki toprak, plastik saksı ve raf yüzünden yere bağlı değildir.)
Püskürtülen ilacın nereye ulaştığı tabloda verilmiştir.
Buna göre;
I. 2. uygulamada yapraklara konan damlacıkların fazla elektronları, fideler üzerinden yere geçmiştir.
II. 3. uygulamada fideler, konan damlacıklardan aldıkları elektronları yere aktaramadığı için negatif yüklenmiş ve sonradan gelen damlacıkların bir bölümünü itmiştir.
III. Yüklü damlacıkların bir yaprağa çekilebilmesi için yaprağın püskürtmeden önce damlacıklara zıt cins yükle yüklenmiş olması gerekir.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Uygulama</th><th>Yaprakların üst yüzüne tutunan ilaç</th><th>Yaprakların alt yüzüne tutunan ilaç</th><th>Yere düşen ya da havada dağılan ilaç</th></tr><tr><td>1</td><td>%30</td><td>%5</td><td>%65</td></tr><tr><td>2</td><td>%50</td><td>%30</td><td>%20</td></tr><tr><td>3</td><td>%20</td><td>%5</td><td>%75</td></tr></table>`,
  secenekler: ["I ve II", "I ve III", "II ve III", "I, II ve III"],
  dogru: 0,
  hatalar: [
    null,
    "Çekmeyi zıt yük kanıtı sanma: 2. uygulamada fideler püskürtmeden önce nötrdür, yine de damlacıklar en çok bu uygulamada tutunmuştur. Yüklü cisim nötr cismi de çeker; III yanlıştır. Ayrıca II doğrudur.",
    "Topraklamayı gözden kaçırma: tarladaki fideler iletken bir yolla yere bağlıdır; konan damlacıkların fazla elektronları yere geçer, I doğrudur. III ise yanlıştır; yüklü cisim nötr cismi de çeker.",
    "Çekmeyi zıt yük kanıtı sanma: yüklü cisim nötr cismi de çeker. 2. uygulamada fideler önceden yüklenmediği hâlde damlacıklar yapraklara çekilmiştir; III yanlıştır."
  ],
  aciklama: `Yüklü bir cisim, zıt cins yüklü cisimleri çektiği gibi nötr cisimleri de çeker; aynı cins yüklü cisimler ise birbirini iter. Topraklama, bir cismin iletken bir yolla yere (toprağa) bağlanmasıdır; cisimdeki fazla yük bu yolla yere aktarılır.
Adım 1 (I): 2. uygulamadaki fideler kökleriyle yere bağlıdır, yani topraklanmıştır. Negatif yüklü damlacıklar yaprağa konunca taşıdıkları fazla elektronlar iletken fide üzerinden yere geçer. Fideler yük biriktirmediği için yeni gelen damlacıkları çekmeyi sürdürür. Yapraklara tutunan ilaç 1. uygulamada toplam %35 iken 2. uygulamada %80'dir. I doğrudur.
Adım 2 (II): 3. uygulamada fideler ve saksılarındaki toprak, yalıtkan saksı ve rafla yerden ayrılmıştır. İlk damlacıklar nötr fidelere çekilip konar; ama fazla elektronları yere taşıyacak iletken bir yol yoktur. Elektronlar saksı toprağına geçse bile oradan öteye gidemez, fidede ve saksı toprağında birikir. Fideler dokunma ile damlacıklarla aynı cins yükle, yani negatif yüklenir. Aynı cins yükler birbirini ittiği için sonradan gelen damlacıkların bir bölümü itilir. Tabloda da bu görülür: Yapraklara tutunan ilaç toplam %25'te kalmıştır; bu, yüksüz damlacıklarla elde edilen %35'ten bile azdır. II doğrudur.
Adım 3 (III): 2. uygulamada fideler püskürtmeden önce nötrdür, yine de damlacıklar en çok bu uygulamada tutunmuştur. Negatif damlacık yaprağa yaklaşınca yaprağın damlacığa yakın yüzeyindeki elektronlar itilir; bu yüzeyde pozitif yük fazlalığı oluşur ve damlacık çekilir (etki ile elektriklenme). Yaprağın önceden yüklenmiş olması gerekmez. III yanlıştır.
Sık yapılan hata: "Çekme varsa iki cisim de yüklüdür." diye düşünmek. Çekme, yüklü bir cisim ile nötr bir cisim arasında da olur.
Cevap A.`
},
{
  id: "dn13-fen-04",
  ders: "fen",
  konu: "elektrik-yuklu-cisimler",
  kazanim: "F.8.7.2.2",
  zorluk: 4,
  soru: `Bir öğrenci, yük durumlarını bilmediği altı özdeş metal küreyi yalıtkan iplerle asarak üç çift oluşturmuştur: K ile L, M ile N, P ile R. Her çift için aşağıdaki adımları sırasıyla uygulamıştır:
İlk gözlem: Çiftin iki küresini birbirine dokundurmadan yaklaştırmış ve aralarındaki etkiyi gözlemlemiştir.
Topraklama: Küreleri birbirinden iyice uzaklaştırmış; çiftin yalnızca ilk yazılan küresine (K, M ya da P) bir ucu toprağa bağlı iletken bir teli kısa süre dokundurup çekmiştir.
Son gözlem: Küreleri yine birbirine dokundurmadan ilk gözlemdeki uzaklığa getirmiş ve aralarındaki etkiyi yeniden gözlemlemiştir.
Gözlemler tabloda verilmiştir.
**Buna göre aşağıdakilerden hangisi kesinlikle doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th>Çift</th><th>İlk gözlem (topraklamadan önce)</th><th>Son gözlem (topraklamadan sonra)</th></tr><tr><td>K ile L</td><td>Küreler birbirini itti.</td><td>Küreler birbirini çekti.</td></tr><tr><td>M ile N</td><td>Küreler birbirini çekti.</td><td>Küreler birbirini çekti.</td></tr><tr><td>P ile R</td><td>Küreler birbirini çekti.</td><td>Küreler birbirini etkilemedi.</td></tr></table>`,
  secenekler: [
    "K küresi, son gözlemde L küresine zıt cins yükle yüklüdür.",
    "M küresi, ilk gözlemde N küresine zıt cins yükle yüklüdür.",
    "P küresi ilk gözlemde yüklüdür, R küresi ise nötrdür.",
    "N küresi, son gözlemde M küresi gibi nötrdür."
  ],
  dogru: 2,
  hatalar: [
    "Topraklamanın sonucunu yanlış yorumlama: topraklanan K küresi zıt cins yükle yüklenmez, nötr olur. Son gözlemdeki çekme, yüklü L küresinin nötr K küresini çekmesidir.",
    "Çekmeyi zıt yük kanıtı sanma: ilk gözlemdeki çekme, M küresi N'ye zıt cins yüklüyken de nötrken de görülür. M'nin başlangıçta yüklü olduğu kesin değildir.",
    null,
    "Topraklanmayan küreyi gözden kaçırma: yalnızca M topraklanmıştır. Nötr M küresi son gözlemde de çekildiğine göre N küresi yüklüdür; iki nötr küre birbirini etkilemez."
  ],
  aciklama: `Üç bilgi yeter: (1) Birbirini iten iki cismin ikisi de yüklüdür ve yükleri aynı cinstir. (2) Birbirini çeken iki cisim ya zıt cins yüklüdür ya da biri yüklü, öbürü nötrdür. (3) İki nötr cisim birbirini etkilemez. Topraklama ise yüklü bir cismin iletken bir yolla toprağa bağlanmasıdır; topraklanan cisim nötr hâle gelir.
Adım 1: Topraklamadan sonra K, M ve P küreleri nötrdür. Topraklama sırasında küreler birbirinden uzakta olduğu için öbür küre bu sonucu etkilemez. L, N ve R kürelerine ise hiç dokunulmamıştır; yük durumları değişmemiştir.
Adım 2 (K ile L): İlk gözlemde itme vardır; ikisi de yüklüdür ve yükleri aynı cinstir. Son gözlemde yüklü L, nötr K'yi çekmiştir. K zıt cins yükle yüklenmemiş, nötr olmuştur; A yanlıştır.
Adım 3 (M ile N): Son gözlemde M nötrdür ve çekme sürmektedir; öyleyse N yüklüdür, D yanlıştır. İlk gözlemdeki çekme ise M küresi N'ye zıt cins yüklüyken de nötrken de görülür. M'nin başlangıçtaki durumu bilinemez; B kesinlikle doğru değildir.
Adım 4 (P ile R): Son gözlemde P nötrdür ve küreler birbirini etkilememiştir. R yüklü olsaydı nötr P'yi çekerdi; demek ki R nötrdür. İlk gözlemde nötr R ile P birbirini çektiğine göre P o sırada yüklüdür. C kesinlikle doğrudur.
Sık yapılan hata: Her çekmeyi "zıt yük" kanıtı saymak. Çekme tek başına iki cismin de yüklü olduğunu göstermez; itme ise gösterir.
Cevap C.`
}
);
