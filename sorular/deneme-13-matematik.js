// Deneme 13 (Aylık deneme, 14 Eylül 2026 - 14 Mayıs 2027 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Benzerlik oranı (perdeye yansıtılan görüntü) 1 (M.8.3.3.2), Üslü ifadeler + eş üçgenlerle örüntü 1 (M.8.1.2.2), Katlamada eşlik + Pisagor + benzerlik 1 (M.8.3.3.1), Pisagor + karekökü iki tam sayı arasına yerleştirme 1 (M.8.3.1.5)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-13"] = window.LGS_DENEME["deneme-13"] || []).push(
{
  id: "dn13-mat-01",
  ders: "matematik",
  konu: "eslik-benzerlik",
  kazanim: "M.8.3.3.2",
  zorluk: 3,
  soru: "Bir okulun konferans salonundaki dikdörtgen biçimli perdenin genişliği 300 cm, yüksekliği 240 cm'dir. Salondaki projeksiyon cihazı, bilgisayar ekranındaki görüntüyü biçimini bozmadan büyüterek perdeye yansıtmaktadır; yani ekrandaki görüntü ile perdedeki görüntü benzer dikdörtgenlerdir.\nBir öğretmen, ekranındaki görüntünün genişliği 30 cm ve yüksekliği 20 cm olan bilgisayarını bu cihaza bağlamıştır. Perdedeki görüntü, şekildeki gibi perdenin genişliğini tam olarak kaplamış; görüntünün üstünde ve altında eşit yükseklikte birer boş şerit kalmıştır.\n**Buna göre boş şeritlerden birinin yüksekliği kaç santimetredir?**",
  gorsel: `<svg viewBox="0 0 560 292" role="img" aria-label="Genişliği 300 santimetre, yüksekliği 240 santimetre olan dikdörtgen perde. Yansıtılan görüntü perdenin genişliğini tam kaplıyor; görüntünün üstünde ve altında eşit yükseklikte birer boş şerit kalıyor."><rect x="120" y="64" width="270" height="180" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.5"/><rect x="120" y="46" width="270" height="216" fill="none" stroke="currentColor" stroke-width="3"/><text x="255" y="160" font-size="18" fill="currentColor" text-anchor="middle">Görüntü</text><line x1="120" y1="26" x2="390" y2="26" stroke="currentColor" stroke-width="1.2"/><path d="M120 20 V32 M390 20 V32" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="255" y="18" font-size="16" fill="currentColor" text-anchor="middle">300 cm</text><line x1="98" y1="46" x2="98" y2="262" stroke="currentColor" stroke-width="1.2"/><path d="M92 46 H104 M92 262 H104" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="88" y="159" font-size="16" fill="currentColor" text-anchor="end">240 cm</text><line x1="376" y1="55" x2="412" y2="55" stroke="currentColor" stroke-width="1.2"/><circle cx="376" cy="55" r="2.5" fill="currentColor"/><text x="418" y="60" font-size="16" fill="currentColor">boş şerit</text><line x1="376" y1="253" x2="412" y2="253" stroke="currentColor" stroke-width="1.2"/><circle cx="376" cy="253" r="2.5" fill="currentColor"/><text x="418" y="258" font-size="16" fill="currentColor">boş şerit</text></svg>`,
  secenekler: ["20", "30", "40", "50"],
  dogru: 0,
  hatalar: [
    null,
    "Benzerlik oranı yüksekliklerden kuruldu: 240 ÷ 20 = 12 alınıp genişlik 30 · 12 = 360 cm bulundu ve (360 − 300) ÷ 2 = 30 hesaplandı. Oysa görüntü perdenin yüksekliğini değil genişliğini tam kaplıyor; oran 300 ÷ 30 = 10'dur.",
    "Son adım atlandı: 240 − 200 = 40 cm, üstteki ve alttaki boş şeritlerin toplam yüksekliğidir. Şeritler eşit olduğundan biri bunun yarısıdır.",
    "Görüntünün yüksekliği perdenin genişliğinden çıkarıldı: (300 − 200) ÷ 2 = 50. Boş şeritler üstte ve altta kaldığına göre perdenin yüksekliği (240 cm) kullanılmalıydı."
  ],
  aciklama: `Benzer çokgenlerde karşılık gelen kenar uzunlukları orantılıdır; bu sabit orana benzerlik oranı denir.
Adım 1: Karşılık gelen kenarları eşleştir. Ekrandaki görüntünün genişliği (30 cm), perdedeki görüntünün genişliğine karşılık gelir. Perdedeki görüntü perdenin genişliğini tam kapladığına göre genişliği 300 cm'dir.
Adım 2: Benzerlik oranını bul: 300 ÷ 30 = 10. Perdedeki görüntünün her kenarı, ekrandaki karşılığının 10 katıdır.
Adım 3: Perdedeki görüntünün yüksekliği 20 · 10 = 200 cm'dir.
Adım 4: Perdenin yüksekliği 240 cm olduğundan boş kalan toplam yükseklik 240 − 200 = 40 cm'dir. Üstteki ve alttaki şeritler eşit olduğu için biri 40 ÷ 2 = 20 cm'dir.
Sağlama: Ekrandaki görüntüde genişlik ÷ yükseklik = 30 ÷ 20 = [[3|2]], perdedeki görüntüde 300 ÷ 200 = [[3|2]]; oranlar eşit, yani görüntü bozulmamış. Ayrıca 20 + 200 + 20 = 240 cm eder.
Sık yapılan hata: Oranı yüksekliklerden (240 ÷ 20 = 12) kurmak. Görüntü 12 katına büyüseydi genişliği 360 cm olur ve perdeye sığmazdı; perdeyi tam dolduran kenar genişliktir.
Cevap A.`
},
{
  id: "dn13-mat-02",
  ders: "matematik",
  konu: "uslu-ifadeler",
  kazanim: "M.8.1.2.2",
  zorluk: 3,
  soru: "Elif, okulun matematik panosu için kartondan bir süs hazırlamaktadır. Başlangıçta elinde, kenar uzunluğu 2^{6} cm olan eşkenar üçgen biçiminde bir karton vardır.\n1. adımda üçgenin kenarlarının orta noktalarını birleştirerek kartonu 4 eş eşkenar üçgene ayırmış ve ortadaki üçgeni kesip çıkarmıştır. Sonraki her adımda, kalan üçgenlerin her birine aynı işlemi uygulamıştır. İlk iki adım şekilde gösterilmiştir.\nElif, 4. adımın sonunda kalan küçük üçgenlerin her birinin bütün kenarlarına boydan boya renkli şerit yapıştıracaktır.\n**Buna göre Elif'in kullanacağı şeridin toplam uzunluğu kaç santimetredir?**",
  gorsel: `<svg viewBox="0 0 560 212" role="img" aria-label="Üç şekil. Başlangıç: kenar uzunluğu 2 üssü 6 santimetre olan eşkenar üçgen karton. 1. adım: üçgen 4 eş eşkenar üçgene ayrılmış, ortadaki çıkarılmış, köşelerde 3 üçgen kalmış. 2. adım: kalan 3 üçgenin her birine aynı işlem uygulanmış, 9 küçük üçgen kalmış."><polygon points="25,152 165,152 95,30.8" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><text x="95" y="202" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">Başlangıç</text><polygon points="210,152 350,152 280,30.8" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/><polygon points="210,152 280,152 245,91.4" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="280,152 350,152 315,91.4" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="245,91.4 315,91.4 280,30.8" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><text x="280" y="202" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">1. adım</text><polygon points="395,152 535,152 465,30.8" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/><polygon points="395,152 430,152 412.5,121.7" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="430,152 465,152 447.5,121.7" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="412.5,121.7 447.5,121.7 430,91.4" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="465,152 500,152 482.5,121.7" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="500,152 535,152 517.5,121.7" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="482.5,121.7 517.5,121.7 500,91.4" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="430,91.4 465,91.4 447.5,61.1" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="465,91.4 500,91.4 482.5,61.1" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><polygon points="447.5,61.1 482.5,61.1 465,30.8" fill="var(--dolgu)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><text x="465" y="202" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">2. adım</text><text x="95" y="174" font-size="18" fill="currentColor" text-anchor="middle">2<tspan dy="-8" font-size="14">6</tspan><tspan dy="8"> cm</tspan></text></svg>`,
  secenekler: ["3^{2} · 2^{4}", "3^{4} · 2^{2}", "3^{4} · 2^{3}", "3^{5} · 2^{2}"],
  dogru: 3,
  hatalar: [
    "Üçgen sayısı üs alınarak değil çarpılarak bulundu: 4. adımda 3 · 4 = 12 üçgen kaldığı sanıldı ve 12 · 12 = 144 = 3^{2} · 2^{4} hesaplandı. Her adımda üçgen sayısı 3 katına çıkar; dört adımda 3 · 3 · 3 · 3 = 3^{4} üçgen kalır.",
    "Çevre yerine tek kenar alındı: 3^{4} üçgenin birer kenarı toplanıp 3^{4} · 2^{2} bulundu. Şerit bütün kenarlara yapıştırılıyor; her üçgenin çevresi kenar uzunluğunun 3 katıdır.",
    "Bir adım eksik sayıldı: 3^{3} üçgen ve 2^{3} cm'lik kenar 3. adımın sonucudur; 3^{3} · 3 · 2^{3} = 3^{4} · 2^{3}. Soru 4. adımın sonunu soruyor.",
    null
  ],
  aciklama: `Kural: Tabanları aynı olan üslü ifadeler çarpılırken üsler toplanır, bölünürken üsler çıkarılır: a^{m} · a^{n} = a^{m+n} ve a^{m} ÷ a^{n} = a^{m−n}.
Adım 1: Üçgen sayısını bul. Her adımda bir üçgen 4 eş üçgene ayrılıyor ve ortadaki çıkarılıyor; yani her üçgenin yerine 3 üçgen kalıyor. Kalan üçgen sayısı 1. adımda 3, 2. adımda 3^{2}, 3. adımda 3^{3}, 4. adımda 3^{4} olur.
Adım 2: Kenar uzunluğunu bul. Orta noktalar birleştirildiği için her adımda kenar yarıya iner, yani 2'ye bölünür. Dört adımda kenar 2^{6} ÷ 2^{4} = 2^{6−4} = 2^{2} cm olur.
Adım 3: Küçük bir üçgenin çevresi, kenar uzunluğunun 3 katıdır: 3 · 2^{2} cm.
Adım 4: Şeridin toplam uzunluğu = üçgen sayısı · bir üçgenin çevresi = 3^{4} · 3 · 2^{2} = 3^{5} · 2^{2} cm.
Sağlama: 3^{4} = 81 üçgen kalır; her birinin kenarı 2^{2} = 4 cm, çevresi 12 cm'dir. 81 · 12 = 972 ve 3^{5} · 2^{2} = 243 · 4 = 972.
Sık yapılan hata: Üçgen sayısını 3 · 4 = 12 diye çarparak bulmak. Sayı her adımda 3 katına çıktığı için adım sayısı üs olur: 3^{4}.
Cevap D.`
},
{
  id: "dn13-mat-03",
  ders: "matematik",
  konu: "eslik-benzerlik",
  kazanim: "M.8.3.3.1",
  zorluk: 4,
  soru: "Zeynep, el işi dersinde dikdörtgen biçimli ABCD kartonundan bir zarf yapacaktır. Kartonun kenar uzunlukları Şekil I'de verilmiştir.\nZeynep ilk adımda kartonu, A köşesinden geçen ve [DC] kenarını E noktasında kesen [AE] doğru parçası boyunca katlamıştır. Bu katlamada D köşesi, Şekil II'deki gibi [BC] kenarı üzerindeki F noktasına gelmiştir.\nZeynep, Şekil II'de oluşan ABF ve FCE üçgenlerinin benzer olduğunu fark etmiştir (ABF ~ FCE).\n**Buna göre E noktasının D köşesine uzaklığı olan |DE| kaç santimetredir?**",
  gorsel: `<svg viewBox="0 0 560 262" role="img" aria-label="Şekil I: ABCD dikdörtgeni; AB kenarı 16 santimetre, AD kenarı 20 santimetre. DC kenarı üzerindeki E noktası ile A köşesi kesikli katlama çizgisiyle birleştirilmiş. Şekil II: karton AE boyunca katlanmış; D köşesi BC kenarı üzerindeki F noktasına gelmiş. ABF ve FCE üçgenleri ile katlanan AFE üçgeni görülüyor."><polygon points="80,200 200,200 200,50 80,50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="80" y1="200" x2="155" y2="50" stroke="var(--vurgu)" stroke-width="2" stroke-dasharray="7 5"/><text x="72" y="216" font-size="16" fill="currentColor" text-anchor="end">A</text><text x="208" y="216" font-size="16" fill="currentColor">B</text><text x="208" y="44" font-size="16" fill="currentColor">C</text><text x="72" y="44" font-size="16" fill="currentColor" text-anchor="end">D</text><text x="155" y="42" font-size="16" fill="currentColor" text-anchor="middle">E</text><text x="140" y="220" font-size="16" fill="currentColor" text-anchor="middle">16 cm</text><text x="70" y="130" font-size="16" fill="currentColor" text-anchor="end">20 cm</text><text x="140" y="252" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">Şekil I</text><path d="M350,200 L350,50 L425,50" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5"/><polygon points="350,200 470,200 470,50 425,50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><polygon points="350,200 470,110 425,50" fill="var(--dolgu)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="350" y1="200" x2="425" y2="50" stroke="var(--vurgu)" stroke-width="2.5"/><text x="342" y="216" font-size="16" fill="currentColor" text-anchor="end">A</text><text x="478" y="216" font-size="16" fill="currentColor">B</text><text x="478" y="44" font-size="16" fill="currentColor">C</text><text x="425" y="42" font-size="16" fill="currentColor" text-anchor="middle">E</text><text x="478" y="115" font-size="16" fill="currentColor">F</text><text x="410" y="252" font-size="16" font-weight="bold" fill="currentColor" text-anchor="middle">Şekil II</text></svg>`,
  secenekler: ["12", "10", "8", "6"],
  dogru: 1,
  hatalar: [
    "Ara sonuç cevap sanıldı: 12 cm, ABF dik üçgeninde Pisagor bağıntısıyla bulunan |BF| uzunluğudur. |DE| için önce |FC|, sonra benzerlik oranı bulunmalıydı.",
    null,
    "Ara sonuç cevap sanıldı: 8 cm, |FC| = 20 − 12 uzunluğudur. Benzerlik oranı (16 ÷ 8 = 2) ile |FE| bulunmalı, sonra katlamadan gelen |DE| = |FE| eşitliği kullanılmalıydı.",
    "Karşılık gelen kenar karıştırıldı: benzerlik oranıyla |CE| = 12 ÷ 2 = 6 cm bulundu. |DE|, katlanınca üzerine geldiği [FE] kenarına eşittir; [FE] ise [AF] kenarının karşılığıdır: 20 ÷ 2 = 10 cm."
  ],
  aciklama: `Bir kâğıt katlandığında katlanan parça, katlanmadan önceki hâline eştir. Eş üçgenlerde karşılık gelen kenarlar eşit, benzer üçgenlerde ise orantılıdır.
Adım 1: Eşliği yaz. ADE üçgeni [AE] boyunca katlanınca AFE üçgeni olur: ADE ≅ AFE. Buradan |AF| = |AD| = 20 cm ve |FE| = |DE| bulunur.
Adım 2: ABF dik üçgeninde (dik açı B köşesinde) Pisagor bağıntısını kur: |BF|^{2} = 20^{2} − 16^{2} = 400 − 256 = 144, yani |BF| = 12 cm.
Adım 3: |BC| = |AD| = 20 cm olduğundan |FC| = 20 − 12 = 8 cm'dir.
Adım 4: ABF ~ FCE yazılışında köşelerin sırası karşılık gelen kenarları verir: [AB] ile [FC], [BF] ile [CE], [AF] ile [FE]. Benzerlik oranı |AB| ÷ |FC| = 16 ÷ 8 = 2'dir; yani ABF üçgeninin her kenarı, FCE üçgenindeki karşılığının 2 katıdır.
Adım 5: |FE| = |AF| ÷ 2 = 20 ÷ 2 = 10 cm. Adım 1'e göre |DE| = |FE| = 10 cm'dir.
Sağlama: |CE| = |BF| ÷ 2 = 6 cm ve |DE| + |EC| = 10 + 6 = 16 cm = |DC|. Ayrıca FCE dik üçgeninde 6^{2} + 8^{2} = 100 = 10^{2}.
Sık yapılan hata: |BF| = 12 ya da |FC| = 8 bulununca durmak. Soru |DE| uzunluğunu soruyor; katlamadan gelen |DE| = |FE| eşitliği kullanılmadan sonuca varılamaz.
Cevap B.`
},
{
  id: "dn13-mat-04",
  ders: "matematik",
  konu: "ucgenler",
  kazanim: "M.8.3.1.5",
  zorluk: 4,
  soru: "Dikdörtgen biçimli bir sebze bahçesinin uzun kenarları 20 m, kısa kenarları 6 m'dir. Bahçenin su kuyusu, uzun kenarlardan birinin orta noktası olan K noktasındadır.\nBahçe sahibi, karşıdaki uzun kenarın üzerinde seçeceği bir noktaya (köşeler de seçilebilir) bir musluk taktıracak; kuyu ile musluk arasına, şekildeki gibi zemin üzerinden dümdüz giden bir boru hattı döşetecektir. Şekilde musluğun yeri yalnızca örnek olarak gösterilmiştir.\nBoru hattı, her biri 1 m uzunluğundaki boru parçaları uç uca eklenerek oluşturulacaktır. Parçalar kesilmeyecek; hat tam kuyuda başlayıp tam muslukta bitecektir.\n**Buna göre boru hattının uzunluğu kaç farklı değer alabilir?**",
  gorsel: `<svg viewBox="0 0 560 268" role="img" aria-label="Dikdörtgen biçimli bahçe. Kısa kenar 6 metre. Alt uzun kenarın orta noktasında K kuyusu var; K'nin iki yanındaki parçalar 10'ar metre. Üst uzun kenar üzerinde bir musluk işaretli ve K kuyusundan musluğa düz bir boru hattı çizilmiş."><rect x="60" y="66" width="440" height="132" fill="var(--dolgu)" stroke="currentColor" stroke-width="2"/><line x1="280" y1="198" x2="423" y2="66" stroke="var(--vurgu)" stroke-width="4" stroke-linecap="round"/><circle cx="280" cy="198" r="5" fill="currentColor"/><circle cx="423" cy="66" r="5" fill="currentColor"/><text x="423" y="52" font-size="16" fill="currentColor" text-anchor="middle">Musluk</text><text x="280" y="220" font-size="16" fill="currentColor" text-anchor="middle">K (kuyu)</text><text x="339.5" y="134" font-size="16" fill="currentColor" text-anchor="end">boru hattı</text><line x1="60" y1="234" x2="500" y2="234" stroke="currentColor" stroke-width="1.2"/><path d="M60 228 V240 M280 228 V240 M500 228 V240" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="170" y="256" font-size="16" fill="currentColor" text-anchor="middle">10 m</text><text x="390" y="256" font-size="16" fill="currentColor" text-anchor="middle">10 m</text><line x1="42" y1="66" x2="42" y2="198" stroke="currentColor" stroke-width="1.2"/><path d="M36 66 H48 M36 198 H48" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="34" y="137" font-size="16" fill="currentColor" text-anchor="end">6 m</text></svg>`,
  secenekler: ["11", "7", "6", "5"],
  dogru: 2,
  hatalar: [
    "Farklı uzunluklar yerine musluk yerleri sayıldı: 7, 8, 9, 10 ve 11 m'lik hatların her biri için kuyunun karşısındaki noktanın sağında ve solunda birer yer vardır; 1 + 5 · 2 = 11 bulundu. Sağdaki ve soldaki hat aynı uzunluktadır; soru uzunlukları soruyor.",
    "Üst sınır yukarı yuvarlandı: en uzun hat √{136} m'dir ve 11 ile 12 arasındadır (11^{2} = 121, 12^{2} = 144). 12 m'lik hat bahçeye sığmaz; 12 sayılmamalıydı.",
    null,
    "Alt sınır dışarıda bırakıldı: musluk kuyunun tam karşısına takılırsa hat kısa kenar kadar, yani 6 m olur. Bu da 1 m'lik parçalarla kurulabilir; 6 sayılmalıydı."
  ],
  aciklama: `Bir noktanın bir doğruya en kısa uzaklığı, o doğruya indirilen dikmenin uzunluğudur. Pisagor bağıntısı: Bir dik üçgende dik kenarların uzunluklarının kareleri toplamı, hipotenüsün uzunluğunun karesine eşittir.
Adım 1: En kısa hattı bul. Musluk, kuyunun tam karşısındaki noktaya takılırsa hat uzun kenarlara dik olur ve uzunluğu kısa kenar kadar, yani 6 m'dir.
Adım 2: Dik üçgeni gör. Musluk bu noktadan d metre sağa ya da sola kaydırılırsa dik kenarları 6 m ve d m olan bir dik üçgen oluşur; boru hattı bu üçgenin hipotenüsüdür. d büyüdükçe hat uzar.
Adım 3: En uzun hattı bul. Kuyu uzun kenarın orta noktasında olduğundan, kuyunun tam karşısındaki nokta da karşı kenarın orta noktasıdır. Bu yüzden d en çok 20 ÷ 2 = 10 m olabilir; o zaman musluk köşededir. En uzun hat √{6^{2} + 10^{2}} = √{136} m'dir.
Adım 4: √{136} sayısını iki tam sayı arasına yerleştir: 11^{2} = 121 < 136 < 144 = 12^{2} olduğundan √{136}, 11 ile 12 arasındadır.
Adım 5: Hat 1 m'lik parçalardan oluştuğu için uzunluğu tam sayıdır ve 6 ile √{136} arasında (6 dâhil) olmalıdır: 6, 7, 8, 9, 10, 11. Bunlar 6 farklı değerdir.
Sağlama: 11 m'lik hat için d^{2} = 121 − 36 = 85'tir; √{85} yaklaşık 9,2 m olup 10 m'den kısadır, musluk kenarın üzerinde kalır. 12 m'lik hat için d^{2} = 144 − 36 = 108 olur; d, 10 m'den uzun çıkar ve musluk bahçenin dışına düşer.
Sık yapılan hata: 6 m'lik hattı saymamak ya da √{136} sayısını 12'ye yuvarlayıp 12 m'yi de saymak. Sınırlardaki değerleri tek tek denetle.
Cevap C.`
}
);
