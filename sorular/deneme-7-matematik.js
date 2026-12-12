// Deneme 7 (Aylık deneme, 14 Eylül 2026 - 12 Mart 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Veri analizi (sütun grafiğinden daire grafiğine dönüşüm) 1 (M.8.4.1.2), Koordinat sistemi + kareköklü ifadeler 1 (M.8.2.2.2), Olasılık + denklem 1 (M.8.5.1.5), Doğrusal ilişki + EKOK 1 (M.8.2.2.5)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-7"] = window.LGS_DENEME["deneme-7"] || []).push(
{
  id: "dn7-mat-01",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.2",
  zorluk: 3,
  soru: "Bir okulun girişine, boş plastik şişelerin atıldığı bir toplama otomatı yerleştirilmiştir. Otomatın sayacı pazartesi sabahı sıfırlanmış ve pazartesiden perşembeye kadar geçen dört gün boyunca hiç sıfırlanmamıştır. Aşağıdaki sütun grafiği, bu dört günün her birinin sonunda sayaçta yazan sayıyı, yani o ana kadar otomata atılan toplam şişe sayısını göstermektedir.\nÇevre kulübü, bu dört günde atılan şişelerin günlere göre dağılımını bir daire grafiğiyle gösterecektir.\n**Buna göre bu daire grafiğinde salı günü atılan şişeleri gösteren dilimin merkez açısı kaç derece olur?**",
  gorsel: `<svg viewBox="0 0 560 320" role="img" aria-label="Sütun grafiği: her günün sonunda otomatın sayacında yazan sayı. Pazartesi 25, salı 55, çarşamba 100, perşembe 180."><text x="300" y="22" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Grafik: Gün Sonunda Sayaçta Yazan Sayı</text><text x="12" y="46" font-size="14" fill="currentColor">Sayaçtaki sayı</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.3"><line x1="80" y1="244" x2="530" y2="244"/><line x1="80" y1="208" x2="530" y2="208"/><line x1="80" y1="172" x2="530" y2="172"/><line x1="80" y1="136" x2="530" y2="136"/><line x1="80" y1="100" x2="530" y2="100"/><line x1="80" y1="64" x2="530" y2="64"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="72" y="285">0</text><text x="72" y="249">30</text><text x="72" y="213">60</text><text x="72" y="177">90</text><text x="72" y="141">120</text><text x="72" y="105">150</text><text x="72" y="69">180</text></g><g fill="var(--vurgu)" fill-opacity="0.35" stroke="currentColor" stroke-width="2"><rect x="120" y="250" width="60" height="30"/><rect x="225" y="214" width="60" height="66"/><rect x="330" y="160" width="60" height="120"/><rect x="435" y="64" width="60" height="216"/></g><line x1="80" y1="280" x2="530" y2="280" stroke="currentColor" stroke-width="2"/><line x1="80" y1="54" x2="80" y2="280" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle"><text x="150" y="243">25</text><text x="255" y="207">55</text><text x="360" y="153">100</text><text x="465" y="57">180</text></g><g font-size="14" fill="currentColor" text-anchor="middle"><text x="150" y="302">Pazartesi</text><text x="255" y="302">Salı</text><text x="360" y="302">Çarşamba</text><text x="465" y="302">Perşembe</text></g></svg>`,
  secenekler: ["110°", "60°", "55°", "30°"],
  dogru: 1,
  hatalar: [
    "Sütundaki sayı günlük sayı sanıldı: salı sütunundaki 55, salı günü atılan şişe sayısı kabul edilip toplam 180 şişeye oranlandı (55 · 2 = 110). Oysa 55, pazartesi ve salı günleri atılan şişelerin toplamıdır; salı günü 55 − 25 = 30 şişe atılmıştır.",
    null,
    "Dört sütun günlük sayı sanılıp toplandı: 25 + 55 + 100 + 180 = 360 bulununca her şişeye 1° verildi ve salı için 55° alındı. Oysa sayaç dört gün boyunca sıfırlanmadığı için dört günün toplamı son sütundaki 180'dir; salı günü de 30 şişe atılmıştır.",
    "Şişe sayısı açı sanıldı: salı günü atılan 30 şişe doğru bulundu ama açıya çevrilmedi. Dairenin 360°'si 180 şişeyi gösterdiğinden her şişeye 2° düşer; 30 şişe 60° eder."
  ],
  aciklama: `Daire grafiğinde dilimlerin merkez açılarının toplamı 360°'dir ve her dilimin açısı, o dilimin gösterdiği miktarla doğru orantılıdır. Bir grafiği başka bir grafiğe dönüştürürken önce eldeki grafiğin neyi gösterdiğine, sonra yeni grafiğin neyi göstereceğine bakmalısın.
Adım 1: Sütunlar o gün atılan şişe sayısını değil, sayaçta yazan toplamı gösterir. Daire grafiği ise her gün atılan şişe sayısını gösterecektir. Bu yüzden önce günlük sayıları bulmalısın.
Adım 2: Salı günü atılan şişe sayısı, salı sonundaki sayı ile pazartesi sonundaki sayının farkıdır: 55 − 25 = 30.
Adım 3: Sayaç dört gün boyunca sıfırlanmadığı için perşembe sonundaki 180, dört günde atılan şişelerin tamamıdır. Dairenin tamamı (360°) 180 şişeyi gösterir; 360 : 180 = 2 olduğundan her şişeye 2° düşer.
Adım 4: Salı diliminin merkez açısı 30 · 2 = 60°'dir.
Sağlama: Günlük şişe sayıları 25, 30, 45 ve 80'dir; toplamları 180 eder. Dilimlerin merkez açıları 50°, 60°, 90° ve 160°'dir; toplamları 360° eder.
Sık yapılan hata: Sütunun üstündeki 55'i salı günü atılan şişe sayısı sanmak. Sayaç gibi "o ana kadarki toplamı" gösteren verilerde bir güne düşen miktar, art arda iki değerin farkıdır.
Cevap B.`
},
{
  id: "dn7-mat-02",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.2",
  zorluk: 3,
  soru: "Şekilde bir okul bahçesinin krokisi verilmiştir. Bahçe, ortasındaki bayrak direği orijin (O noktası) olacak biçimde bir koordinat sistemine yerleştirilmiştir. Eksenler bahçeyi çim alan, kum havuzu, oyun alanı ve bisiklet parkı olmak üzere dört bölüme ayırmaktadır.\nMatematik kulübü bu bahçede bir şifreli koordinat oyunu düzenlemiş ve bahçeye bir kutu saklamıştır. Oyunda kutunun konumu, koordinatları kareköklü ifadelerle yazılmış bir nokta olarak verilmektedir. Kutunun çim alanda saklandığı bilinmektedir.\n**Buna göre kutunun konumunu gösteren nokta aşağıdakilerden hangisi olabilir?**",
  gorsel: `<svg viewBox="0 0 560 330" role="img" aria-label="Okul bahçesinin krokisi: orijinin sol üstünde çim alan, sağ üstünde kum havuzu, sol altında oyun alanı, sağ altında bisiklet parkı vardır. x ekseni sağa, y ekseni yukarı doğrudur."><rect x="150" y="35" width="130" height="130" fill="var(--vurgu)" fill-opacity="0.2"/><rect x="280" y="35" width="130" height="130" fill="var(--vurgu2)" fill-opacity="0.2"/><rect x="150" y="165" width="130" height="130" fill="var(--vurgu2)" fill-opacity="0.2"/><rect x="280" y="165" width="130" height="130" fill="var(--vurgu)" fill-opacity="0.2"/><rect x="150" y="35" width="260" height="260" fill="none" stroke="currentColor" stroke-width="2"/><line x1="122" y1="165" x2="440" y2="165" stroke="currentColor" stroke-width="2"/><polygon points="440,159 452,165 440,171" fill="currentColor"/><line x1="280" y1="318" x2="280" y2="22" stroke="currentColor" stroke-width="2"/><polygon points="274,22 280,10 286,22" fill="currentColor"/><circle cx="280" cy="165" r="5" fill="currentColor"/><text x="460" y="170" font-size="16" fill="currentColor" font-style="italic">x</text><text x="292" y="20" font-size="16" fill="currentColor" font-style="italic">y</text><text x="288" y="183" font-size="15" fill="currentColor">O</text><g font-size="15" fill="currentColor" text-anchor="middle"><text x="215" y="105">Çim alan</text><text x="345" y="105">Kum havuzu</text><text x="215" y="238">Oyun alanı</text><text x="345" y="238">Bisiklet parkı</text></g></svg>`,
  secenekler: ["(√{21} − 5, 4 − √{13})", "(√{30} − 5, √{10} − 3)", "(6 − √{40}, √{8} − 3)", "(3 − √{7}, 2 − √{6})"],
  dogru: 0,
  hatalar: [
    null,
    "Karşılaştırma ters yapıldı: √{30} − 5 negatif sanıldı. Oysa 5 = √{25} ve √{30} > √{25} olduğundan apsis pozitiftir; ordinat da pozitif olduğu için bu nokta kum havuzundadır.",
    "Kökle başlayan ifade pozitif sayıldı: √{8} − 3 pozitif sanıldı. Oysa 3 = √{9} ve √{8} < √{9} olduğundan ordinat negatiftir; apsis de negatif olduğu için bu nokta oyun alanındadır.",
    "İşaretler ters eşleştirildi: bu noktanın apsisi pozitif, ordinatı negatiftir; nokta bisiklet parkındadır. Çim alan için tam tersi gerekir: apsis negatif, ordinat pozitif olmalıdır."
  ],
  aciklama: `Bir noktanın apsisi (birinci koordinatı) pozitifse nokta y ekseninin sağında, negatifse solundadır. Ordinatı (ikinci koordinatı) pozitifse nokta x ekseninin üstünde, negatifse altındadır.
Adım 1: Şekle bak. Çim alan, orijinin solunda ve üstündedir (koordinat sisteminin II. bölgesi). Öyleyse aradığın noktanın apsisi negatif, ordinatı pozitif olmalıdır.
Adım 2: Kareköklü bir sayıyı bir tam sayıyla karşılaştırmak için tam sayıyı kök içinde yaz: 2 = √{4}, 3 = √{9}, 4 = √{16}, 5 = √{25}, 6 = √{36}. Kök içindeki sayı büyüdükçe karekökün değeri de büyür.
Adım 3: A şıkkını incele. √{21} < √{25} olduğundan √{21} − 5 negatiftir. √{16} > √{13} olduğundan 4 − √{13} pozitiftir. Apsis negatif, ordinat pozitif: nokta çim alandadır.
Adım 4: Öteki şıkları kontrol et. B: √{30} − 5 pozitif, √{10} − 3 pozitif; kum havuzu. C: 6 − √{40} negatif, √{8} − 3 negatif; oyun alanı. D: 3 − √{7} pozitif, 2 − √{6} negatif; bisiklet parkı.
Sağlama: Yaklaşık değerlerle √{21} ≈ 4,6 ve √{13} ≈ 3,6 olduğundan A şıkkındaki nokta yaklaşık (−0,4; 0,4) noktasıdır; orijinin solunda ve üstündedir.
Sık yapılan hata: İfadenin kökle başlamasına bakıp "pozitif" demek. İşareti, çıkarmadaki iki sayıdan hangisinin büyük olduğu belirler.
Cevap A.`
},
{
  id: "dn7-mat-03",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 4,
  soru: "Bir izci kampında ertesi günün görevini belirlemek için her akşam görev kutusundan rastgele bir kart çekilmektedir. Kutudaki kartların her birinde mutfak, temizlik ve ateş görevlerinden yalnızca biri yazılıdır. Görevlere ait kart sayıları tabloda verilmiştir.\nBu kutudan rastgele çekilen bir kartın ateş görevi kartı olma olasılığı [[11|28]]'dir.\nKamp lideri, kutudan hiç kart çıkarmadan yalnızca yeni kartlar ekleyerek üç görevin çekilme olasılıklarını birbirine eşit yapacaktır.\n**Buna göre kamp lideri kutuya en az kaç kart eklemelidir?**",
  gorsel: `<table class="tablo"><tr><th>Görev</th><th>Kutudaki kart sayısı</th></tr><tr><td>Mutfak</td><td>x</td></tr><tr><td>Temizlik</td><td>2x − 5</td></tr><tr><td>Ateş</td><td>22</td></tr></table>`,
  secenekler: ["8", "9", "10", "13"],
  dogru: 2,
  hatalar: [
    "En kalabalık görev yanlış belirlendi: 2x − 5 ifadesi en büyük sanılıp mutfak kartları 13'ten 21'e tamamlandı (8 kart). Oysa ateş kartları 22 tanedir ve kart çıkarılamaz; öteki iki görev 22'ye tamamlanmalıdır.",
    "Son adım eksik kaldı: yalnızca mutfak kartları 22'ye tamamlandı (22 − 13 = 9). Temizlik kartları 21 tanedir; onların da 22 olması için 1 kart daha gerekir.",
    null,
    "Ara sonuç cevap sanıldı: denklemden bulunan x = 13, kutudaki mutfak kartlarının sayısıdır; eklenecek kart sayısı değildir."
  ],
  aciklama: `Bir olayın olma olasılığı, istenen durumların sayısının bütün olası durumların sayısına oranıdır. Kartların her birinin çekilme şansı eşit olduğundan, üç görevin çekilme olasılıklarının eşit olması için üç görevin kart sayıları eşit olmalıdır.
Adım 1: Kutudaki toplam kart sayısını bul. 22 ateş kartı için olasılık [[11|28]] ise [[22|toplam]] = [[11|28]] olur. 22, 11'in 2 katı olduğundan toplam da 28'in 2 katıdır: 56 kart.
Adım 2: Denklemi kur ve çöz: x + (2x − 5) + 22 = 56. Buradan 3x + 17 = 56, 3x = 39 ve x = 13 bulunur.
Adım 3: Kart sayılarını yaz. Mutfak: 13. Temizlik: 2 · 13 − 5 = 21. Ateş: 22.
Adım 4: Kutudan kart çıkarılamadığı için hiçbir görevin kart sayısı azalamaz. Bu yüzden öteki görevler en kalabalık olana, yani 22'ye tamamlanır. Daha büyük bir sayıya tamamlamak gereksiz kart ekletir.
Adım 5: Mutfak için 22 − 13 = 9, temizlik için 22 − 21 = 1 kart gerekir. Toplam 9 + 1 = 10 kart eklenir.
Sağlama: Eklemeden sonra her görevden 22 kart, toplam 66 kart olur; her görevin çekilme olasılığı [[22|66]] = [[1|3]]'tür.
Sık yapılan hata: 2x − 5 ifadesine bakıp temizlik kartlarını en kalabalık sanmak. Karşılaştırmayı ifadelerle değil, bulduğun sayılarla yap.
Cevap C.`
},
{
  id: "dn7-mat-04",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.5",
  zorluk: 4,
  soru: "Bir jeotermal sondaj ekibi, daha önce bir miktar kazılmış olan bir kuyuyu derinleştirmektedir. Sondaj makinesi çalışmaya başladıktan sonra kuyunun derinliği sabit hızla artmaktadır. İlk 40 saatte yapılan ölçümler aşağıdaki doğrusal grafikte gösterilmiştir; makine sonraki saatlerde de aynı hızla çalışmayı sürdürmüştür.\nEkip, makineyi durdurmadan 12 saatte bir çamur örneği almış, 18 saatte bir de kuyu dibinin sıcaklığını ölçmüştür. Bu iki işlem ilk kez makinenin çalışmaya başladığı anda birlikte yapılmıştır.\n**Buna göre kuyunun derinliği 500 metreyi geçtikten sonra iki işlemin birlikte yapıldığı ilk anda kuyunun derinliği kaç metredir?**",
  gorsel: `<svg viewBox="0 0 560 365" role="img" aria-label="Doğrusal grafik: sondaj süresine göre kuyunun derinliği. 0. saatte 20 metre, 10. saatte 60 metre, 20. saatte 100 metre, 30. saatte 140 metre, 40. saatte 180 metre."><text x="280" y="20" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Grafik: Kuyunun Derinliğinin Süreye Göre Değişimi</text><text x="12" y="50" font-size="14" fill="currentColor">Derinlik (m)</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.3"><line x1="80" y1="286" x2="520" y2="286"/><line x1="80" y1="262" x2="520" y2="262"/><line x1="80" y1="238" x2="520" y2="238"/><line x1="80" y1="214" x2="520" y2="214"/><line x1="80" y1="190" x2="520" y2="190"/><line x1="80" y1="166" x2="520" y2="166"/><line x1="80" y1="142" x2="520" y2="142"/><line x1="80" y1="118" x2="520" y2="118"/><line x1="80" y1="94" x2="520" y2="94"/><line x1="80" y1="70" x2="520" y2="70"/><line x1="180" y1="70" x2="180" y2="310"/><line x1="280" y1="70" x2="280" y2="310"/><line x1="380" y1="70" x2="380" y2="310"/><line x1="480" y1="70" x2="480" y2="310"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="72" y="315">0</text><text x="72" y="291">20</text><text x="72" y="267">40</text><text x="72" y="243">60</text><text x="72" y="219">80</text><text x="72" y="195">100</text><text x="72" y="171">120</text><text x="72" y="147">140</text><text x="72" y="123">160</text><text x="72" y="99">180</text><text x="72" y="75">200</text></g><line x1="80" y1="310" x2="520" y2="310" stroke="currentColor" stroke-width="2"/><line x1="80" y1="60" x2="80" y2="310" stroke="currentColor" stroke-width="2"/><g font-size="14" fill="currentColor" text-anchor="middle"><text x="80" y="332">0</text><text x="180" y="332">10</text><text x="280" y="332">20</text><text x="380" y="332">30</text><text x="480" y="332">40</text></g><text x="540" y="356" font-size="14" fill="currentColor" text-anchor="end">Süre (saat)</text><line x1="80" y1="286" x2="480" y2="94" stroke="var(--vurgu)" stroke-width="3"/><g fill="var(--vurgu)"><circle cx="80" cy="286" r="5.5"/><circle cx="180" cy="238" r="5.5"/><circle cx="280" cy="190" r="5.5"/><circle cx="380" cy="142" r="5.5"/><circle cx="480" cy="94" r="5.5"/></g></svg>`,
  secenekler: ["452", "524", "576", "596"],
  dogru: 3,
  hatalar: [
    "\"500 metreyi geçtikten sonra\" koşulu atlandı: 500 metreye en yakın ortak an olan 108. saat alındı (4 · 108 + 20 = 452). Oysa 108. saatte kuyu henüz 500 metreye ulaşmamıştır.",
    "EKOK yerine EBOB kullanıldı: iki işlemin 6 saatte bir birlikte yapıldığı sanılıp 126. saat alındı (4 · 126 + 20 = 524). Oysa 126. saatte yalnızca sıcaklık ölçülür; 126, 12'nin katı değildir.",
    "Başlangıç derinliği unutuldu: 144. saat doğru bulundu ama derinlik 4 · 144 = 576 hesaplandı. Makine çalışmaya başladığında kuyu zaten 20 metre derinliğindeydi.",
    null
  ],
  aciklama: `Doğrusal bir ilişkide değişim hızı sabittir. Denklem "başlangıç değeri + (birim zamandaki artış · süre)" biçiminde yazılır. Belirli aralıklarla yinelenen iki işin birlikte yapıldığı anlar ise bu aralıkların ortak katlarıdır; en küçüğü EKOK'tur.
Adım 1: Grafikten oku. 0. saatte derinlik 20 m, 10. saatte 60 m'dir. 10 saatte 40 m derinleştiğine göre makine saatte 4 m kazar. Makine çalışmaya başladıktan x saat sonraki derinlik y metre ise y = 4x + 20 olur.
Adım 2: Derinliğin 500 m olduğu anı bul: 4x + 20 = 500, 4x = 480, x = 120. Kuyu, 120. saatten sonra 500 metreyi geçer.
Adım 3: İki işlemin birlikte yapıldığı anları bul. EKOK(12, 18) = 36 olduğundan iki işlem 0., 36., 72., 108., 144. … saatlerde birlikte yapılır.
Adım 4: 120'den büyük ilk ortak an 144. saattir. (120. saatte yalnızca çamur örneği alınır; 120, 18'in katı değildir.)
Adım 5: 144. saatteki derinlik: 4 · 144 + 20 = 576 + 20 = 596 m.
Sağlama: Grafikteki 30. saat için 4 · 30 + 20 = 140 m; denklem grafikle uyumludur. Bir önceki ortak an olan 108. saatte derinlik 452 m'dir ve 500'den azdır; demek ki aranan an 144. saattir.
Sık yapılan hata: Denklemi y = 4x diye yazıp başlangıçtaki 20 metreyi unutmak. Grafiğin y eksenini kestiği nokta başlangıç değerini verir.
Cevap D.`
}
);
