// Deneme 10 (Aylık deneme, 14 Eylül 2026 - 23 Nisan 2027 kapsamı) — Fen Bilimleri 4 yeni soru (kalan sorular bankadan gelir)
// Modifikasyon + Küresel Isınma 1 (F.8.2.3.3, kaplumbağa grafiği), Sürdürülebilir Kalkınma 1 (F.8.6.4.4, cam şişe tablosu), Elektriklenme + Atık Ayrıştırma 1 (F.8.7.1.2, iki aşamalı düzenek), Karbon Döngüsü + Kütlenin Korunumu 1 (F.8.6.3.1, yakıt tablosu)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-10"] = window.LGS_DENEME["deneme-10"] || []).push(
{
  id: "dn10-fen-01",
  ders: "fen",
  konu: "mutasyon-modifikasyon",
  kazanim: "F.8.2.3.3",
  zorluk: 3,
  soru: `İnsanlarda çocuğun cinsiyetini babadan gelen eşey kromozomu belirler. Deniz kaplumbağalarında ise eşey kromozomu bulunmaz; yavrunun erkek mi dişi mi olacağını, yumurtanın kumun içinde geliştiği sıcaklık belirler. Sıcaklık, yumurtadaki DNA'nın nükleotid dizilimini değiştirmez; yalnızca hangi genlerin çalışacağını etkiler.
Araştırmacılar, bir deniz kaplumbağası türünün yumurtalarını farklı sıcaklıklarda geliştirmiş ve yumurtadan çıkan yavrular içinde dişilerin oranını grafikte göstermiştir. Küresel ısınmanın etkisini görmek için bu türün yumurtladığı bir kumsalda, yuva derinliğindeki ortalama kum sıcaklığını da üç ayrı yılda ölçüp tabloya yazmışlardır. Kumsaldaki yuvalarda dişi yavru oranının grafikteki gibi olduğu kabul edilecektir.
**Buna göre aşağıdakilerden hangisi söylenebilir?**`,
  gorsel: `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="currentColor">
<text x="300" y="18" text-anchor="middle" font-size="15">Grafik: Yumurtanın geliştiği sıcaklığa göre dişi yavru oranı</text>
<g stroke="currentColor" stroke-width="1" opacity="0.25">
<line x1="70" y1="200" x2="545" y2="200"/><line x1="70" y1="160" x2="545" y2="160"/><line x1="70" y1="120" x2="545" y2="120"/><line x1="70" y1="80" x2="545" y2="80"/><line x1="70" y1="40" x2="545" y2="40"/>
</g>
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="70" y1="32" x2="70" y2="240"/><line x1="70" y1="240" x2="548" y2="240"/>
</g>
<g text-anchor="end">
<text x="62" y="245">0</text><text x="62" y="205">20</text><text x="62" y="165">40</text><text x="62" y="125">60</text><text x="62" y="85">80</text><text x="62" y="45">100</text>
</g>
<text x="18" y="140" text-anchor="middle" transform="rotate(-90 18 140)">Dişi yavru oranı (%)</text>
<g fill="var(--vurgu)">
<rect x="95" y="230" width="50" height="10"/><rect x="190" y="200" width="50" height="40"/><rect x="285" y="140" width="50" height="100"/><rect x="380" y="80" width="50" height="160"/><rect x="475" y="50" width="50" height="190"/>
</g>
<g text-anchor="middle" font-weight="bold">
<text x="120" y="224">%5</text><text x="215" y="194">%20</text><text x="310" y="134">%50</text><text x="405" y="74">%80</text><text x="500" y="44">%95</text>
</g>
<g text-anchor="middle">
<text x="120" y="259">27 °C</text><text x="215" y="259">28 °C</text><text x="310" y="259">29 °C</text><text x="405" y="259">30 °C</text><text x="500" y="259">31 °C</text>
<text x="310" y="288">Yumurtanın geliştiği sıcaklık</text>
</g>
</svg>
<table class="tablo"><tr><th>Yıl</th><th>1995</th><th>2010</th><th>2025</th></tr><tr><td>Kumsalda yuva derinliğindeki ortalama kum sıcaklığı</td><td>28 °C</td><td>29 °C</td><td>30 °C</td></tr></table>`,
  secenekler: [
    "Sıcak kumda gelişen yavruların dişi olması, DNA'larında oluşan bir mutasyonun sonucudur.",
    "31 °C'ta gelişmiş bir dişinin yumurtaları 27 °C'ta gelişirse yavruların çoğu yine dişi olur.",
    "Kumsalda 2010 yılında yumurtadan çıkan yavruların yarısından fazlası dişidir.",
    "Kumsalda 1995'te çıkan yavrulardaki erkek oranı, 2025'te çıkan yavrulardaki dişi oranına eşittir."
  ],
  dogru: 3,
  hatalar: [
    "Çevrenin etkisini mutasyon sanma: mutasyon, DNA'nın nükleotid diziliminde oluşan değişikliktir. Metne göre sıcaklık bu dizilimi değiştirmez, yalnızca hangi genlerin çalışacağını etkiler; olay mutasyon değildir.",
    "Çevrenin etkisiyle ortaya çıkan özelliği kalıtsal sanma: annenin sıcak kumda gelişmiş olması yavrularına aktarılmaz. Her yavrunun cinsiyetini kendi yumurtasının geliştiği sıcaklık belirler; 27 °C'ta yavruların yalnızca %5'i dişi olur.",
    "Grafiği yaklaşık okuma: tabloya göre 2010'da kum sıcaklığı 29 °C'tır ve grafikte bu sıcaklıktaki dişi oranı tam %50'dir. Yavruların yarısı dişidir, yarısından fazlası değil.",
    null
  ],
  aciklama: `Mutasyon, DNA'nın nükleotid diziliminde oluşan değişikliktir. Modifikasyon ise çevrenin etkisiyle, DNA dizilimi değişmeden ortaya çıkan ve yavrulara aktarılmayan değişikliktir. Deniz kaplumbağalarında cinsiyet, arı larvalarının beslenmesine göre işçi ya da kraliçe arı olmasına benzer biçimde çevrenin etkisiyle belirlenir; genlerin yapısı değişmez, yalnızca çalışması değişir.
Adım 1 (A): Metne göre sıcaklık DNA'nın nükleotid dizilimini değiştirmez. Öyleyse sıcak kumda dişi yavruların çıkması mutasyonla açıklanamaz.
Adım 2 (B): Çevrenin etkisiyle ortaya çıkan özellik yavruya aktarılmaz. Annesi hangi sıcaklıkta gelişmiş olursa olsun, 27 °C'ta gelişen yumurtalardan çıkan yavruların %5'i dişi, %95'i erkek olur.
Adım 3 (C): Tabloya göre 2010'da kum sıcaklığı 29 °C'tır. Grafikte 29 °C'ta dişi oranı %50'dir; yavruların yarısı dişidir, yarısından fazlası değil.
Adım 4 (D): 1995'te kum sıcaklığı 28 °C'tır; dişi oranı %20, erkek oranı %80'dir. 2025'te kum sıcaklığı 30 °C'tır; dişi oranı %80'dir. İki oran birbirine eşittir.
Sık yapılan hata: Çevrenin etkisiyle ortaya çıkan her değişikliği mutasyon sanmak ya da bu değişikliğin yavrulara geçeceğini düşünmek. Kumsal ısındıkça erkek yavruların azalması, küresel ısınmanın bu türün üremesini zorlaştırabileceğini de gösterir.
Cevap D.`
},
{
  id: "dn10-fen-02",
  ders: "fen",
  konu: "surdurulebilir-kalkinma",
  kazanim: "F.8.6.4.4",
  zorluk: 3,
  soru: `Bir meyve suyu fabrikası, ürünlerini cam şişede satmaktadır. Fabrika, piyasaya süreceği her 1000 şişe için üç yöntemi karşılaştırmıştır:
K yöntemi: Şişeler kum, soda ve kireç taşı gibi ham maddelerden üretilir.
L yöntemi: Kullanılmış şişeler toplanır, kırılıp eritilir ve bu camdan yeni şişeler yapılır.
M yöntemi: Kullanılmış şişeler toplanır, sıcak suyla yıkanır ve yeniden doldurulur.
Her yöntemde 1000 şişe için harcanan kaynaklar tabloda verilmiştir (değerler kurgusaldır).
Fabrikanın bulunduğu ilçede yaz aylarında su kısıtlaması uygulanmakta, fabrikanın 1000 şişe için en fazla 100 litre su harcamasına izin verilmektedir. Fabrika, yaz aylarında bu sınırı aşmadan ham madde ve enerji harcamasını olabildiğince azaltmak istemektedir.
**Buna göre fabrikanın yaz aylarında seçmesi gereken yöntem ve bu yöntemin türü aşağıdakilerden hangisidir?**`,
  gorsel: `<table class="tablo"><tr><th>Yöntem</th><th>Ham madde (kg)</th><th>Enerji (birim)</th><th>Su (litre)</th></tr><tr><td>K</td><td>450</td><td>100</td><td>60</td></tr><tr><td>L</td><td>50</td><td>70</td><td>80</td></tr><tr><td>M</td><td>0</td><td>15</td><td>400</td></tr></table>`,
  secenekler: [
    "L yöntemi; geri dönüşüm",
    "L yöntemi; yeniden kullanım",
    "M yöntemi; geri dönüşüm",
    "M yöntemi; yeniden kullanım"
  ],
  dogru: 0,
  hatalar: [
    null,
    "Geri dönüşüm ile yeniden kullanımı karıştırma: yöntem doğru seçilmiş ama türü yanlış. L yönteminde şişe kırılıp eritilir ve yeni bir ürüne dönüştürülür; bu geri dönüşümdür. Yeniden kullanım, ürünün başka bir ürüne dönüştürülmeden tekrar kullanılmasıdır.",
    "İki hata birden: M yöntemi 400 litre su harcar ve 100 litrelik sınırı aşar. Ayrıca şişenin yıkanıp yeniden doldurulması geri dönüşüm değil, yeniden kullanımdır.",
    "Koşulu gözden kaçırma: M yönteminin türü doğru yazılmış; bu yöntem ham maddeyi ve enerjiyi en az harcar ama 400 litre su gerektirir. Yaz aylarında izin verilen 100 litrelik sınırı aştığı için seçilemez."
  ],
  aciklama: `Geri dönüşüm, atık maddenin işlenerek (cam için kırılıp eritilerek) yeni bir ürüne dönüştürülmesidir. Yeniden kullanım ise ürünün, başka bir ürüne dönüştürülmeden tekrar kullanılmasıdır.
Adım 1: Su sınırını uygula. 1000 şişe için K yöntemi 60, L yöntemi 80, M yöntemi 400 litre su harcar. Sınır 100 litre olduğundan M yöntemi yaz aylarında kullanılamaz; geriye K ve L kalır.
Adım 2: Kalan iki yöntemi karşılaştır. L yöntemi K yöntemine göre hem daha az ham madde (450 kg yerine 50 kg) hem de daha az enerji (100 birim yerine 70 birim) harcar. Fabrika L yöntemini seçmelidir.
Adım 3: Yöntemin türünü belirle. L yönteminde kullanılmış şişeler kırılıp eritilir ve bu camdan yeni şişe yapılır; bu geri dönüşümdür. M yönteminde şişe olduğu gibi yıkanıp doldurulur; bu yeniden kullanımdır.
Sık yapılan hata: Yeniden kullanımı her koşulda en tasarruflu yol sayıp tablonun bütün sütunlarına bakmamak. M yöntemi ham madde ve enerjide en tasarruflu yöntemdir ama en çok suyu o harcar; su sınırı olmayan aylarda en uygun yöntem M olurdu.
Cevap A.`
},
{
  id: "dn10-fen-03",
  ders: "fen",
  konu: "elektriklenme",
  kazanim: "F.8.7.1.2",
  zorluk: 4,
  soru: `Bir tesiste atık plastik şişeler küçük parçalara ayrılmaktadır. Şişe gövdelerinden gelen P türü parçalar ile kapaklardan gelen R türü parçalar birbirine karışmıştır ve yeniden işlenebilmeleri için türlerine göre ayrıştırılmaları gerekir. Ayrıştırma, şekildeki düzenekte şöyle yapılır:
Hazırlık: Karışık parçalar dönen bir tamburda birbirine sürtünür. Bu sırada P türü parçalar negatif, R türü parçalar pozitif yükle yüklenir. İki türden de bazı parçalar ise yüklenmeden nötr kalır.
1. aşama: Tamburdan çıkan bütün parçalar negatif yüklü bir levhanın yanından bırakılır. Levhanın ittiği parçalar 2. kutuya, diğer bütün parçalar 1. kutuya düşer.
2. aşama: 1. kutudaki parçalar pozitif yüklü bir levhanın yanından bırakılır. Levhanın ittiği parçalar 3. kutuya, diğer bütün parçalar 4. kutuya düşer.
(Parçaların yük durumu tamburdan çıktıktan sonra değişmemektedir.)
Buna göre;
I. 1. kutuya düşen parçaların hepsi R türüdür.
II. 2. ve 3. kutuların her birinde yalnızca tek tür plastik toplanır.
III. 4. kutuya düşen parçaların hepsi nötrdür.
**yargılarından hangileri kesinlikle doğrudur?**`,
  gorsel: `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="currentColor">
<defs><marker id="dn10f3ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<line x1="280" y1="8" x2="280" y2="292" stroke="currentColor" stroke-width="1" stroke-dasharray="5 5" opacity="0.4"/>
<text x="150" y="20" text-anchor="middle" font-weight="bold">1. aşama</text>
<rect x="95" y="32" width="110" height="34" rx="8" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/>
<text x="150" y="54" text-anchor="middle">Tambur</text>
<line x1="150" y1="66" x2="150" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5"/>
<rect x="40" y="90" width="12" height="110" fill="var(--vurgu)"/>
<g text-anchor="middle" font-size="18" font-weight="bold"><text x="64" y="112">−</text><text x="64" y="136">−</text><text x="64" y="160">−</text><text x="64" y="184">−</text></g>
<text x="26" y="145" text-anchor="middle" transform="rotate(-90 26 145)">Negatif yüklü levha</text>
<path d="M150,150 Q195,165 225,222" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#dn10f3ok)"/>
<path d="M150,150 Q140,190 118,222" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#dn10f3ok)"/>
<text x="212" y="172" text-anchor="start">itilenler</text>
<text x="124" y="204" text-anchor="end">diğerleri</text>
<rect x="70" y="228" width="90" height="46" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="115" y="256" text-anchor="middle">1. kutu</text>
<rect x="180" y="228" width="90" height="46" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="225" y="256" text-anchor="middle">2. kutu</text>
<text x="430" y="20" text-anchor="middle" font-weight="bold">2. aşama</text>
<rect x="350" y="32" width="160" height="34" rx="8" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/>
<text x="430" y="54" text-anchor="middle">1. kutudaki parçalar</text>
<line x1="430" y1="66" x2="430" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5"/>
<rect x="320" y="90" width="12" height="110" fill="var(--vurgu2)"/>
<g text-anchor="middle" font-size="18" font-weight="bold"><text x="344" y="112">+</text><text x="344" y="136">+</text><text x="344" y="160">+</text><text x="344" y="184">+</text></g>
<text x="306" y="145" text-anchor="middle" transform="rotate(-90 306 145)">Pozitif yüklü levha</text>
<path d="M430,150 Q475,165 505,222" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#dn10f3ok)"/>
<path d="M430,150 Q420,190 398,222" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#dn10f3ok)"/>
<text x="492" y="172" text-anchor="start">itilenler</text>
<text x="404" y="204" text-anchor="end">diğerleri</text>
<rect x="350" y="228" width="90" height="46" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="395" y="256" text-anchor="middle">4. kutu</text>
<rect x="460" y="228" width="90" height="46" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="505" y="256" text-anchor="middle">3. kutu</text>
</svg>`,
  secenekler: ["Yalnız II", "I ve II", "II ve III", "I, II ve III"],
  dogru: 2,
  hatalar: [
    "İtilmeyen her parçayı zıt yüklü sanma: 4. kutuya düşenler pozitif levhanın itmediği parçalardır. Negatif yüklü parçaların hepsi 1. aşamada 2. kutuya ayrıldığı için 1. kutuda negatif yüklü parça yoktur; 2. aşamada itilmeyenler yalnızca nötr parçalardır. III de kesinlikle doğrudur.",
    "Nötr parçaları unutma: negatif levha yalnızca negatif yüklü parçaları iter. 1. kutuya pozitif yüklü R parçalarıyla birlikte iki türün nötr kalan parçaları da düşer; I yanlıştır. Ayrıca iki levhanın da itmediği parçalar nötr olduğundan III doğrudur.",
    null,
    "Nötr parçaları unutma: 1. kutuya yalnızca pozitif yüklü R parçaları değil, nötr kalan P ve R parçaları da düşer. Levha, yüklü olmayan parçayı itmez; I yanlıştır."
  ],
  aciklama: `Elektrik yükleri pozitif ve negatif olmak üzere iki çeşittir. Aynı cins yükler birbirini iter, farklı cins yükler birbirini çeker. Yüklü bir cisim nötr bir cismi itmez. Bu yüzden bir levhanın ittiği parça kesinlikle levhayla aynı cins yüklüdür; itilmeyen parça ise zıt yüklü de nötr de olabilir.
Adım 1 (1. aşama): Negatif levha yalnızca negatif yüklü parçaları, yani yüklenmiş P parçalarını iter. 2. kutuya yalnızca P türü parçalar düşer.
Adım 2: 1. kutuya, itilmeyen bütün parçalar düşer: pozitif yüklü R parçaları ile iki türün nötr kalan parçaları. İçinde nötr P parçaları da bulunduğundan I yanlıştır.
Adım 3 (2. aşama): Pozitif levha, 1. kutudaki parçalardan yalnızca pozitif yüklü olanları, yani yüklenmiş R parçalarını iter. 3. kutuya yalnızca R türü parçalar düşer. 2. kutuda yalnızca P, 3. kutuda yalnızca R toplandığı için II doğrudur.
Adım 4: 4. kutuya düşenler iki levhanın da itmediği parçalardır. Negatif yüklü olsalardı 1. aşamada, pozitif yüklü olsalardı 2. aşamada itilirlerdi. Öyleyse hepsi nötrdür; III doğrudur. Tesis bu parçaları yeniden tambura göndererek ayrıştırmayı sürdürebilir.
Sık yapılan hata: İtilmeyen parçayı zıt yüklü saymak. Bir parçanın yükünden emin olmanın yolu itilmesidir; itilmeyen parça nötr de olabilir.
Cevap C.`
},
{
  id: "dn10-fen-04",
  ders: "fen",
  konu: "madde-donguleri",
  kazanim: "F.8.6.3.1",
  zorluk: 4,
  soru: `Benzin, milyonlarca yıl önce yaşamış canlıların kalıntılarından oluşan petrolden elde edilir. Alg yakıtı ise havuzlarda birkaç haftada yetiştirilen alglerden üretilir; bu yakıttaki karbonun tamamı, alglerin büyürken fotosentezle havadan aldığı karbondioksitten gelir. İki yakıt da motorda havadan alınan oksijenle yanar ve yanma sonunda yalnızca karbondioksit ile su buharı oluşur.
Bir araştırma merkezinde iki yakıttan birer miktar yakılmış, ölçüm sonuçları tabloya yazılmıştır. (Yakıtların üretimi ve taşınması sırasında harcanan enerji dikkate alınmayacaktır.)
Buna göre;
I. Benzinin yanması için havadan alınan oksijenin kütlesi, alg yakıtının yanması için alınan oksijenin kütlesinden büyüktür.
II. Alg yakıtı yanarken de karbondioksit oluştuğu için bu yakıtı üretip kullanmak, havadaki karbondioksit miktarını benzin kullanmak kadar artırır.
III. Benzin yakıldığında, uzun süredir yer altında depolanmış olan karbon atmosfere geçer.
**yargılarından hangileri doğrudur?**`,
  gorsel: `<table class="tablo"><tr><th></th><th>Benzin</th><th>Alg yakıtı</th></tr><tr><td>Yakılan yakıtın kütlesi</td><td>6 kg</td><td>7 kg</td></tr><tr><td>Oluşan karbondioksitin kütlesi</td><td>18 kg</td><td>19 kg</td></tr><tr><td>Oluşan su buharının kütlesi</td><td>9 kg</td><td>8 kg</td></tr></table>`,
  secenekler: ["Yalnız III", "I ve III", "II ve III", "I, II ve III"],
  dogru: 1,
  hatalar: [
    "Ürünlerden birini hesaba katmama: havadan alınan oksijen, oluşan karbondioksit ile su buharının toplam kütlesinden yakıtın kütlesi çıkarılarak bulunur. Benzin için 18 + 9 − 6 = 21 kg, alg yakıtı için 19 + 8 − 7 = 20 kg'dır. Su buharını unutursan iki yakıt için de 12 kg bulur ve I'i yanlış sanırsın; I doğrudur.",
    null,
    "İki hata birden: oksijen hesabında su buharı unutulmuştur (benzin 21 kg, alg yakıtı 20 kg oksijen alır; I doğrudur). Ayrıca alg yakıtındaki karbon, algler büyürken havadan alınmıştır ve yanınca havaya geri döner; bu yakıt havadaki karbondioksiti benzin kadar artırmaz, II yanlıştır.",
    "Karbonun nereden geldiğine bakmama: alg yakıtı yanınca çıkan karbondioksitteki karbon, alglerin birkaç hafta önce fotosentezle havadan aldığı karbondur; havaya yeni karbon eklenmez. Benzindeki karbon ise milyonlarca yıldır yer altındadır. II yanlıştır."
  ],
  aciklama: `Kimyasal tepkimelerde kütle korunur: tepkimeye giren maddelerin toplam kütlesi, oluşan ürünlerin toplam kütlesine eşittir. Karbon döngüsünde fotosentez havadan karbondioksit alır; solunum ve yanma havaya karbondioksit verir. Fosil yakıtlar, karbonun milyonlarca yıl yer altında depolandığı maddelerdir.
Adım 1 (I. yargı): Yanmada tepkimeye girenler yakıt ile oksijen, ürünler karbondioksit ile su buharıdır. Benzin için ürünlerin toplamı 18 + 9 = 27 kg'dır; bunun 6 kg'ı yakıttan geldiğine göre havadan 27 − 6 = 21 kg oksijen alınmıştır. Alg yakıtı için ürünlerin toplamı 19 + 8 = 27 kg'dır; havadan 27 − 7 = 20 kg oksijen alınmıştır. 21 kg, 20 kg'dan büyüktür; I doğrudur.
Adım 2 (II. yargı): Alg yakıtındaki karbonun tamamı, algler büyürken havadan alınan karbondioksitten gelir. Yakıt yanınca bu karbon havaya geri döner; birkaç hafta içinde havadan alınan karbon ile havaya verilen karbon birbirini dengeler. Benzin yanınca ise havaya, yakın zamanda havadan alınmamış karbon eklenir. II yanlıştır.
Adım 3 (III. yargı): Benzin petrolden elde edilir; petrol, milyonlarca yıl önce yaşamış canlıların kalıntılarından oluşmuştur. Bu kalıntılardaki karbon yer altında depolanmıştır; benzin yakılınca karbondioksit olarak atmosfere geçer. III doğrudur.
Sağlama: Oluşan karbondioksitin yakıttan ağır olması kütlenin korunumuna aykırı değildir; aradaki fark havadan alınan oksijenden gelir.
Cevap B.`
}
);
