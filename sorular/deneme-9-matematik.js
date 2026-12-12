// Deneme 9 (Aylık deneme, 14 Eylül 2026 - 9 Nisan 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Üslü ifadeler (bilimsel gösterim) + denklem 1 (M.8.1.2.5), Eşitsizlik (sayı doğrusu) + karekök 1 (M.8.2.3.2), Doğrusal grafik + eşitsizlik 1 (M.8.2.2.5), Olasılık + tam kare sayılar 1 (M.8.5.1.5)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-9"] = window.LGS_DENEME["deneme-9"] || []).push(
{
  id: "dn9-mat-01",
  ders: "matematik",
  konu: "uslu-ifadeler",
  kazanim: "M.8.1.2.5",
  zorluk: 3,
  soru: "Mağaraların tavanından aşağı doğru uzayan oluşumlara sarkıt, tabanından yukarı doğru yükselen oluşumlara dikit denir. Bir sarkıt ile tam altındaki dikit zamanla uzayarak birleşir ve bir sütun oluşturur.\nBir mağarada araştırma yapan jeologlar, bir sarkıtın ve tam altındaki dikitin bir yılda ne kadar uzadığını ve uçları arasındaki boşluğu ölçmüştür. Ölçüm sonuçları aşağıdaki şekilde metre cinsinden verilmiştir. Jeologlar, bu oluşumların her yıl aynı miktarda uzamayı sürdüreceğini kabul etmektedir.\n**Buna göre sarkıt ile dikit, ölçümün yapıldığı günden kaç yıl sonra birleşir?**",
  gorsel: `<svg viewBox="0 0 560 300" role="img" aria-label="Mağara kesiti: sarkıt yılda 1,5 çarpı 10 üzeri eksi 4 metre, dikit yılda 3 çarpı 10 üzeri eksi 5 metre uzuyor; uçları arasındaki boşluk 9 çarpı 10 üzeri eksi 2 metre."><rect x="40" y="22" width="180" height="22" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><polygon points="95,44 165,44 130,150" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><rect x="40" y="262" width="180" height="22" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><polygon points="102,262 158,262 130,198" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"><line x1="134" y1="150" x2="190" y2="150"/><line x1="134" y1="198" x2="190" y2="198"/></g><line x1="180" y1="158" x2="180" y2="190" stroke="var(--vurgu)" stroke-width="2"/><polygon points="180,151 175,161 185,161" fill="var(--vurgu)"/><polygon points="180,197 175,187 185,187" fill="var(--vurgu)"/><text x="240" y="92" font-size="17" fill="currentColor">Sarkıt: yılda 1,5 · 10<tspan dy="-8" font-size="14">−4</tspan><tspan dy="8"> m uzuyor</tspan></text><text x="240" y="180" font-size="17" fill="currentColor">Boşluk: 9 · 10<tspan dy="-8" font-size="14">−2</tspan><tspan dy="8"> m</tspan></text><text x="240" y="238" font-size="17" fill="currentColor">Dikit: yılda 3 · 10<tspan dy="-8" font-size="14">−5</tspan><tspan dy="8"> m uzuyor</tspan></text></svg>`,
  secenekler: ["600", "500", "200", "50"],
  dogru: 1,
  hatalar: [
    "Dikitin uzaması hesaba katılmadı: boşluk yalnızca sarkıtın yıllık uzamasına bölündü (9 · 10^{-2} : 1,5 · 10^{-4} = 600). Oysa boşluk iki uçtan birden kapanır.",
    null,
    "Üsler eşitlenmeden toplandı: 1,5 · 10^{-4} + 3 · 10^{-5} = 4,5 · 10^{-4} sanıldı ve 9 · 10^{-2} : 4,5 · 10^{-4} = 200 bulundu. Toplamadan önce 3 · 10^{-5} = 0,3 · 10^{-4} yazılmalıydı.",
    "Ondalık bölmede virgül hatası yapıldı: 9 : 1,8 = 0,5 sanıldı ve 0,5 · 10^{2} = 50 bulundu. Doğrusu 9 : 1,8 = 90 : 18 = 5'tir."
  ],
  aciklama: `10'un kuvvetleriyle yazılmış sayıları toplayabilmek için önce 10'un kuvvetlerini aynı yapman gerekir. Bölerken ise katsayılar bölünür, üsler çıkarılır: 10^{a} : 10^{b} = 10^{a − b}.
Adım 1: Boşluk iki uçtan kapanır. Sarkıt aşağı doğru, dikit yukarı doğru uzadığından boşluk her yıl ikisinin uzama miktarlarının toplamı kadar azalır.
Adım 2: Üsleri eşitle. 3 · 10^{-5} = 0,3 · 10^{-4} olur. Toplam: 1,5 · 10^{-4} + 0,3 · 10^{-4} = 1,8 · 10^{-4} m. Boşluk her yıl 1,8 · 10^{-4} m azalır.
Adım 3: Denklemi kur. t yıl sonra birleşiyorlarsa 1,8 · 10^{-4} · t = 9 · 10^{-2} olmalıdır.
Adım 4: t = (9 : 1,8) · 10^{−2 − (−4)} = 5 · 10^{2} = 500 yıl.
Sağlama: Ondalık gösterimle de bakabilirsin. Sarkıt 500 yılda 0,00015 · 500 = 0,075 m, dikit 0,00003 · 500 = 0,015 m uzar. Toplam 0,075 + 0,015 = 0,09 m eder; bu da 9 · 10^{-2} m'lik boşluğun tamamıdır.
Sık yapılan hata: 1,5 · 10^{-4} ile 3 · 10^{-5} sayılarını, üsleri farklıyken katsayılarını toplayarak 4,5 bulmak. Önce üsleri eşitle.
Cevap B.`
},
{
  id: "dn9-mat-02",
  ders: "matematik",
  konu: "esitsizlikler",
  kazanim: "M.8.2.3.2",
  zorluk: 3,
  soru: "Bir okulun tasarım atölyesindeki lazer kesim makinesinde kare biçimli akrilik plakalar işlenmektedir. Makinenin tutucu çerçevesi her plakayı sabitleyememektedir: Plakanın bir kenarının santimetre cinsinden uzunluğu, aşağıdaki sayı doğrusunda gösterilen aralıkta olmalıdır.\nAtölyedeki K, L, M ve N plakalarının birer yüzünün alanı tabloda verilmiştir.\n**Buna göre bu plakalardan hangisi makineye sabitlenebilir?**",
  gorsel: `<svg viewBox="0 0 560 112" role="img" aria-label="Plakanın kenar uzunluğu için sayı doğrusu: 12'de boş daire, 18'de dolu daire, ikisinin arası boyalı"><line x1="14" y1="46" x2="546" y2="46" stroke="currentColor" stroke-width="2"/><polygon points="546,46 536,41 536,51" fill="currentColor"/><polygon points="14,46 24,41 24,51" fill="currentColor"/><line x1="40" y1="40" x2="40" y2="52" stroke="currentColor" stroke-width="2"/><text x="40" y="76" text-anchor="middle" font-size="15" fill="currentColor">10</text><line x1="88" y1="40" x2="88" y2="52" stroke="currentColor" stroke-width="2"/><text x="88" y="76" text-anchor="middle" font-size="15" fill="currentColor">11</text><line x1="136" y1="40" x2="136" y2="52" stroke="currentColor" stroke-width="2"/><text x="136" y="76" text-anchor="middle" font-size="15" fill="currentColor">12</text><line x1="184" y1="40" x2="184" y2="52" stroke="currentColor" stroke-width="2"/><text x="184" y="76" text-anchor="middle" font-size="15" fill="currentColor">13</text><line x1="232" y1="40" x2="232" y2="52" stroke="currentColor" stroke-width="2"/><text x="232" y="76" text-anchor="middle" font-size="15" fill="currentColor">14</text><line x1="280" y1="40" x2="280" y2="52" stroke="currentColor" stroke-width="2"/><text x="280" y="76" text-anchor="middle" font-size="15" fill="currentColor">15</text><line x1="328" y1="40" x2="328" y2="52" stroke="currentColor" stroke-width="2"/><text x="328" y="76" text-anchor="middle" font-size="15" fill="currentColor">16</text><line x1="376" y1="40" x2="376" y2="52" stroke="currentColor" stroke-width="2"/><text x="376" y="76" text-anchor="middle" font-size="15" fill="currentColor">17</text><line x1="424" y1="40" x2="424" y2="52" stroke="currentColor" stroke-width="2"/><text x="424" y="76" text-anchor="middle" font-size="15" fill="currentColor">18</text><line x1="472" y1="40" x2="472" y2="52" stroke="currentColor" stroke-width="2"/><text x="472" y="76" text-anchor="middle" font-size="15" fill="currentColor">19</text><line x1="520" y1="40" x2="520" y2="52" stroke="currentColor" stroke-width="2"/><text x="520" y="76" text-anchor="middle" font-size="15" fill="currentColor">20</text><line x1="136" y1="46" x2="424" y2="46" stroke="var(--vurgu)" stroke-width="7"/><circle cx="136" cy="46" r="7" fill="var(--kart)" stroke="var(--vurgu)" stroke-width="3"/><circle cx="424" cy="46" r="7" fill="var(--vurgu)" stroke="var(--vurgu)" stroke-width="3"/><text x="280" y="104" text-anchor="middle" font-size="14" fill="currentColor">Kenar uzunluğu (cm)</text></svg><table class="tablo"><tr><th>Plaka</th><th>Bir yüzünün alanı (cm²)</th></tr><tr><td>K</td><td>144</td></tr><tr><td>L</td><td>325</td></tr><tr><td>M</td><td>16</td></tr><tr><td>N</td><td>300</td></tr></table>`,
  secenekler: ["K", "L", "M", "N"],
  dogru: 3,
  hatalar: [
    "Boş daire dolu gibi okundu: K plakasının kenarı √{144} = 12 cm'dir. Sayı doğrusunda 12'deki daire boştur; 12 aralığa dâhil değildir.",
    "Karekök kabaca tahmin edildi: √{325} yaklaşık 18 sayılıp aralığa alındı. Oysa 18^{2} = 324 < 325 olduğundan √{325}, 18'den büyüktür ve aralığın dışında kalır.",
    "Alan ile kenar karıştırıldı: 16 sayısı doğrudan sayı doğrusunda arandı. Sayı doğrusu kenar uzunluğunu gösterir; M plakasının kenarı √{16} = 4 cm'dir ve aralığın dışındadır.",
    null
  ],
  aciklama: `Sayı doğrusunda boş daire o sayının aralığa dâhil olmadığını, dolu daire dâhil olduğunu gösterir. Karenin bir kenarının uzunluğu, alanının kareköküdür.
Adım 1: Sayı doğrusunu oku. 12'de boş, 18'de dolu daire var. Kenar uzunluğu k cm ise 12 < k ≤ 18 olmalıdır.
Adım 2: Koşulu alana çevir. 12^{2} = 144 ve 18^{2} = 324 olduğundan plakanın alanı 144 cm²'den büyük, en çok 324 cm² olmalıdır.
Adım 3: Plakaları tek tek dene.
K: alan 144 cm², kenar tam 12 cm. 12 aralığa dâhil olmadığından uymaz.
L: 325 > 324, kenar 18 cm'den biraz uzundur. Uymaz.
M: alan 16 cm², kenar 4 cm. Uymaz.
N: 144 < 300 ≤ 324. Uyar.
Adım 4: Koşula uyan tek plaka N'dir.
Sağlama: 17^{2} = 289 ve 18^{2} = 324 olduğundan √{300}, 17 ile 18 arasındadır (yaklaşık 17,3 cm). Bu değer sayı doğrusundaki boyalı aralığın içindedir.
Sık yapılan hata: Uçlardaki dairelerin dolu mu boş mu olduğuna bakmamak. K plakası tam sınırda, L plakası sınırın hemen dışındadır; bu soruda sonucu sınırlar belirler.
Cevap D.`
},
{
  id: "dn9-mat-03",
  ders: "matematik",
  konu: "dogrusal-denklemler",
  kazanim: "M.8.2.2.5",
  zorluk: 4,
  soru: "Bir belediyenin elektrikli otobüsü, garaj ile sahil durağı arasındaki 12 km'lik hatta çalışmaktadır. Otobüsün garajdan çıkıp sahil durağına gitmesi ve aynı yoldan garaja dönmesi bir sefer sayılmaktadır.\nOtobüs sabah garajdan çıktıktan sonra bataryasının şarj düzeyi, gidilen yola bağlı olarak doğrusal biçimde azalmaktadır. Bu ilişki aşağıdaki grafikte gösterilmiştir. Otobüs gün içinde şarj edilmemekte ve bu seferler dışında yol almamaktadır. Bataryanın ömrünü korumak için şarj düzeyinin %20'nin altına inmesine izin verilmemektedir; bu yüzden otobüs, tamamlayamayacağı bir sefere çıkmamaktadır.\n**Buna göre otobüs o gün en fazla kaç sefer yapabilir?**",
  gorsel: `<svg viewBox="0 0 560 370" role="img" aria-label="Doğrusal grafik: gidilen yola göre bataryanın şarj düzeyi. 0 kilometrede yüzde 92, 40 kilometrede yüzde 76."><text x="280" y="20" font-size="15" fill="currentColor" font-weight="bold" text-anchor="middle">Grafik: Şarj Düzeyinin Gidilen Yola Göre Değişimi</text><text x="14" y="48" font-size="14" fill="currentColor">Şarj düzeyi (%)</text><line x1="80" y1="310" x2="524" y2="310" stroke="currentColor" stroke-width="2"/><polygon points="534,310 522,304 522,316" fill="currentColor"/><line x1="80" y1="310" x2="80" y2="66" stroke="currentColor" stroke-width="2"/><polygon points="80,56 74,68 86,68" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6"><line x1="80" y1="120" x2="220" y2="120"/><line x1="220" y1="120" x2="220" y2="310"/></g><g font-size="15" fill="currentColor" text-anchor="end"><text x="70" y="85">92</text><text x="70" y="125">76</text><text x="70" y="328">0</text></g><text x="220" y="332" font-size="15" fill="currentColor" text-anchor="middle">40</text><text x="534" y="356" font-size="14" fill="currentColor" text-anchor="end">Gidilen yol (km)</text><line x1="80" y1="80" x2="500" y2="200" stroke="var(--vurgu)" stroke-width="3"/><g fill="var(--vurgu)"><circle cx="80" cy="80" r="5.5"/><circle cx="220" cy="120" r="5.5"/></g></svg>`,
  secenekler: ["7", "8", "9", "15"],
  dogru: 0,
  hatalar: [
    null,
    "Sonuç yukarı yuvarlandı: 180 : 24 = 7,5 bulunup 8 alındı. Oysa 8 sefer 192 km eder; 8. seferin sonunda şarj düzeyi %15,2'ye iner ve %20 sınırının altında kalır.",
    "Alt sınır unutuldu: bataryanın tamamen boşalana kadar kullanılabileceği düşünülüp 92 − [[2|5]] · x ≥ 0 çözüldü (x ≤ 230 ve 230 : 24 ≈ 9,6). Oysa şarj düzeyi %20'nin altına inmemelidir.",
    "Dönüş yolu hesaba katılmadı: bir sefer 12 km sayılıp 180 : 12 = 15 bulundu. Bir sefer gidiş ve dönüşten oluşur, yani 24 km'dir."
  ],
  aciklama: `Doğrusal bir ilişkide değişim hızı sabittir; grafikteki iki noktadan bu hızı bulup denklemi yazabilirsin. "Altına inmemeli" koşulu ise bir eşitsizliktir: şarj düzeyi en az 20 olmalıdır.
Adım 1: Grafikten oku. Otobüs yola çıkarken şarj düzeyi %92, 40 km sonra %76'dır. 40 km'de 92 − 76 = 16 puan azaldığına göre her kilometrede [[16|40]] = [[2|5]] puan azalır.
Adım 2: Denklemi yaz. Gidilen yol x km, şarj düzeyi y ise y = 92 − [[2|5]] · x olur.
Adım 3: Eşitsizliği kur ve çöz. 92 − [[2|5]] · x ≥ 20 olmalıdır. Buradan −[[2|5]] · x ≥ −72 bulunur. İki tarafı negatif bir sayıya böldüğünde eşitsizlik yön değiştirir: x ≤ 180. Otobüs en fazla 180 km yol alabilir.
Adım 4: Bir sefer gidiş ve dönüşten oluşur: 2 · 12 = 24 km.
Adım 5: 180 : 24 = 7,5 eder. Yarım sefer yapılamayacağına göre otobüs en fazla 7 sefer yapar.
Sağlama: 7 sefer 7 · 24 = 168 km eder; şarj düzeyi 92 − [[2|5]] · 168 = 92 − 67,2 = %24,8 olur ve sınırın üstündedir. 8 sefer 192 km eder; şarj düzeyi 92 − 76,8 = %15,2 olur ve sınırın altına iner.
Sık yapılan hata: 7,5 gibi bir sonucu yukarı yuvarlamak. "En fazla" sorularında koşulu bozmayan en büyük tam sayı alınır.
Cevap A.`
},
{
  id: "dn9-mat-04",
  ders: "matematik",
  konu: "olasilik",
  kazanim: "M.8.5.1.5",
  zorluk: 4,
  soru: "Bir okulun bilim şenliğinde matematik kulübü \"Kök Avı\" adlı bir oyun standı kurmuştur. Stanttaki kutuda 1'den n'ye kadar numaralanmış n tane top vardır ve her numara tek bir topun üzerinde yazılıdır. Oyuncu kutudan rastgele bir top çeker; çektiği topun numarasının karekökü bir doğal sayıysa ödül kazanır. Örneğin 9 numaralı topu çeken oyuncu √{9} = 3 olduğu için ödül kazanır, 10 numaralı topu çeken oyuncu kazanamaz.\nKulüp, kutudaki top sayısının 60'tan az olmasını ve bir oyuncunun ödül kazanma olasılığının tam olarak [[1|6]] olmasını istemektedir.\n**Buna göre n'nin alabileceği kaç farklı değer vardır?**",
  gorsel: `<svg viewBox="0 0 560 150" role="img" aria-label="Kutudaki toplar: 1'den n'ye kadar numaralı. İlk on toptan 1, 4 ve 9 numaralı toplar ödül kazandıran top olarak boyanmıştır; n numaralı topun türü belirtilmemiştir."><text x="19" y="24" font-size="15" fill="currentColor" font-weight="bold">Kutudaki toplar</text><g stroke="currentColor" stroke-width="1.5"><circle cx="36" cy="64" r="17" fill="var(--vurgu)"/><circle cx="78" cy="64" r="17" fill="var(--dolgu)"/><circle cx="120" cy="64" r="17" fill="var(--dolgu)"/><circle cx="162" cy="64" r="17" fill="var(--vurgu)"/><circle cx="204" cy="64" r="17" fill="var(--dolgu)"/><circle cx="246" cy="64" r="17" fill="var(--dolgu)"/><circle cx="288" cy="64" r="17" fill="var(--dolgu)"/><circle cx="330" cy="64" r="17" fill="var(--dolgu)"/><circle cx="372" cy="64" r="17" fill="var(--vurgu)"/><circle cx="414" cy="64" r="17" fill="var(--dolgu)"/><circle cx="504" cy="64" r="17" fill="var(--kart)" stroke-dasharray="4 3"/></g><g font-size="15" text-anchor="middle" fill="currentColor"><text x="36" y="69" fill="var(--vurgu-ustu)" font-weight="bold">1</text><text x="78" y="69">2</text><text x="120" y="69">3</text><text x="162" y="69" fill="var(--vurgu-ustu)" font-weight="bold">4</text><text x="204" y="69">5</text><text x="246" y="69">6</text><text x="288" y="69">7</text><text x="330" y="69">8</text><text x="372" y="69" fill="var(--vurgu-ustu)" font-weight="bold">9</text><text x="414" y="69">10</text><text x="459" y="69" font-size="18">…</text><text x="504" y="69">n</text></g><circle cx="30" cy="122" r="9" fill="var(--vurgu)" stroke="currentColor" stroke-width="1.5"/><text x="46" y="127" font-size="14" fill="currentColor">Ödül kazandıran top</text><circle cx="290" cy="122" r="9" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><text x="306" y="127" font-size="14" fill="currentColor">Ödül kazandırmayan top</text></svg>`,
  secenekler: ["1", "2", "3", "4"],
  dogru: 2,
  hatalar: [
    "Arama erken bitirildi: [[6|36]] = [[1|6]] görülüp yalnızca n = 36 kabul edildi. Oysa n = 24 (4 ödüllü top) ve n = 30 (5 ödüllü top) için de olasılık [[1|6]] olur.",
    "Sınırdaki değer atlandı: n = 24 ve n = 30 bulundu; n = 36 denenirken 36 numaralı topun da ödül kazandırdığı (√{36} = 6) gözden kaçtı ve olasılık [[5|36]] sanıldı.",
    null,
    "Ödüllü toplar eksik sayıldı: n = 18 de kabul edildi. Oysa 18'e kadar 1, 4, 9 ve 16 olmak üzere 4 ödüllü numara vardır; olasılık [[4|18]] = [[2|9]] olur, [[1|6]] olmaz."
  ],
  aciklama: `Karekökü doğal sayı olan sayılara tam kare sayılar denir: 1, 4, 9, 16, 25, 36, 49… Her topun çekilme şansı eşit olduğunda bir olayın olasılığı, istenen durumların sayısının bütün durumların sayısına oranıdır.
Adım 1: Kutuda k tane ödüllü (tam kare numaralı) top olsun. Olasılık [[k|n]] = [[1|6]] olacağından n = 6 · k olmalıdır. Yani n, 6'nın katıdır ve ödüllü top sayısı n'nin altıda biridir.
Adım 2: n, 60'tan küçük olduğundan denenecek değerler 6, 12, 18, 24, 30, 36, 42, 48 ve 54'tür.
Adım 3: Her değer için n'ye kadar olan tam kareleri say ve gereken sayıyla karşılaştır.
n = 6: gereken 1, var olan 2 (1 ve 4). Uymaz.
n = 12: gereken 2, var olan 3 (1, 4, 9). Uymaz.
n = 18: gereken 3, var olan 4 (1, 4, 9, 16). Uymaz.
n = 24: gereken 4, var olan 4. Uyar.
n = 30: gereken 5, var olan 5 (25 eklendi). Uyar.
n = 36: gereken 6, var olan 6 (36 eklendi). Uyar.
n = 42 ve n = 48: gereken 7 ve 8, var olan 6. Uymaz.
n = 54: gereken 9, var olan 7 (49 eklendi). Uymaz.
Adım 4: Koşulu sağlayan değerler 24, 30 ve 36'dır; n üç farklı değer alabilir.
Sağlama: [[4|24]] = [[1|6]], [[5|30]] = [[1|6]] ve [[6|36]] = [[1|6]].
Sık yapılan hata: n = 36 iken 36 numaralı topun kendisinin de ödül kazandırdığını unutmak. Sınırdaki sayıyı ayrıca kontrol et.
Cevap C.`
}
);
