// Deneme 3 (Aylık deneme, 14 Eylül - 4 Aralık 2026 kapsamı) — Matematik 4 yeni soru (kalan sorular bankadan gelir)
// Kareköklü ifadeler 1 (M.8.1.3.7), Üslü ifadeler + karekök 1 (M.8.1.2.2), Veri analizi + EBOB 1 (M.8.4.1.1), Veri analizi + kareköklü ifadeler 1 (M.8.4.1.1)
window.LGS_DENEME = window.LGS_DENEME || {};
(window.LGS_DENEME["deneme-3"] = window.LGS_DENEME["deneme-3"] || []).push(
{
  id: "dn3-mat-01",
  ders: "matematik",
  konu: "karekoklu-ifadeler",
  kazanim: "M.8.1.3.7",
  zorluk: 3,
  soru: "Bir kırtasiyedeki fotokopi makinesinde küçültme ayarları, kopyanın alanının asıl resmin alanına oranı olarak yazılmıştır. Örneğin 0,25 ayarında kopyanın alanı, asıl resmin alanının 0,25 katı olur.\nMelis, kare biçimli bir resmin kopyasını kare biçimli bir çerçeveye yerleştirecektir. Kopya çerçeveye sığmalı ve olabildiğince büyük olmalıdır. Resmin, çerçevenin ve makinedeki ayarların bilgileri tabloda verilmiştir.\n**Buna göre Melis makinede hangi ayarı seçmelidir?**",
  gorsel: `<table class="tablo"><tr><th>Bilgi</th><th>Değer</th></tr><tr><td>Resmin kenar uzunluğu</td><td>25 cm</td></tr><tr><td>Çerçevenin iç kenar uzunluğu</td><td>18 cm</td></tr><tr><td>Makinedeki küçültme ayarları</td><td>0,36 · 0,49 · 0,64 · 0,81</td></tr></table>`,
  secenekler: ["0,36", "0,49", "0,64", "0,81"],
  dogru: 1,
  hatalar: [
    "Koşulun yarısı uygulandı: 0,36 ayarında kopyanın kenarı 15 cm olur ve çerçeveye sığar; ama 0,49 ayarındaki 17,5 cm'lik kopya da sığar ve daha büyüktür.",
    null,
    "Karekök alınmadı: ayar kenar oranı sanılıp 25 · 0,64 = 16 cm bulundu. Ayar alan oranıdır; kenar √{0,64} = 0,8 katına iner ve kopya 20 cm olur, çerçeveye sığmaz.",
    "Ondalık karekökte virgül kaydı: √{0,81} = 0,09 sanıldı ve bütün kopyalar çok küçük göründü. Doğrusu √{0,81} = 0,9; kopya 22,5 cm olur, çerçeveye sığmaz."
  ],
  aciklama: `Bir karenin alanı k katına çıkarsa ya da k katına inerse kenar uzunluğu √{k} katına değişir. Ondalık bir sayının karekökünü bulmak için sayıyı kesre çevirip pay ile paydanın karekökünü alırsın: 0,49 = [[49|100]] olduğundan √{0,49} = [[7|10]] = 0,7.
Adım 1: Her ayarın kenarı kaç katına indirdiğini bul: √{0,36} = 0,6; √{0,49} = 0,7; √{0,64} = 0,8; √{0,81} = 0,9.
Adım 2: Kopyaların kenar uzunluklarını hesapla: 25 · 0,6 = 15 cm; 25 · 0,7 = 17,5 cm; 25 · 0,8 = 20 cm; 25 · 0,9 = 22,5 cm.
Adım 3: Çerçevenin iç kenarı 18 cm olduğundan yalnızca 15 cm ve 17,5 cm'lik kopyalar sığar.
Adım 4: Sığanlardan büyük olanı 17,5 cm'lik kopyadır; bu da 0,49 ayarıdır.
Sağlama: Alanlarla da bakabilirsin. Resmin alanı 625 cm², çerçevenin alanı 324 cm². 0,49 ayarında kopyanın alanı 625 · 0,49 = 306,25 cm² olur ve 324'ten küçüktür; 0,64 ayarında 400 cm² olur ve çerçeveyi aşar.
Sık yapılan hata: Alan oranını kenar oranı gibi kullanmak.
Cevap B.`
},
{
  id: "dn3-mat-02",
  ders: "matematik",
  konu: "uslu-ifadeler",
  kazanim: "M.8.1.2.2",
  zorluk: 3,
  soru: "Dijital bir resim, satırlar ve sütunlar hâlinde dizilmiş küçük karelerden oluşur; bu karelere piksel denir. Bir oyun tasarımcısı, kare biçimli bir oyun simgesi hazırlamıştır. Simgenin her satırındaki piksel sayısı, her sütunundaki piksel sayısına eşittir. Tasarımcı, simgeyi telefon ekranına uyarlamak için küçültmüştür. Eski ve yeni simgenin bilgileri tabloda verilmiştir.\n**Buna göre yeni simgede toplam kaç piksel vardır?**",
  gorsel: `<table class="tablo"><tr><th>Simge</th><th>Biçim</th><th>Piksel bilgisi</th></tr><tr><td>Eski simge</td><td>Kare</td><td>Toplam 4<sup>8</sup> piksel</td></tr><tr><td>Yeni simge</td><td>Kare</td><td>Bir satırındaki piksel sayısı, eski simgenin bir satırındaki piksel sayısının yarısı</td></tr></table>`,
  secenekler: ["2^{6}", "2^{7}", "2^{14}", "2^{15}"],
  dogru: 2,
  hatalar: [
    "Taban değiştirilirken üs değiştirilmedi: 4^{8} = 2^{8} sanılınca bir satırdaki piksel 2^{4}, yeni satır 2^{3}, toplam 2^{6} bulundu. Oysa 4 = 2^{2} olduğundan 4^{8} = 2^{16} olur.",
    "Son adım atlandı: yeni simgenin bir satırındaki piksel sayısı (2^{7}) cevap sanıldı; toplam piksel için bu sayının karesi alınmalıydı.",
    null,
    "Toplam piksel sayısı yarıya bölündü (2^{16} : 2 = 2^{15}). Oysa hem satırdaki hem sütundaki piksel sayısı yarıya iner; toplam dörtte birine düşer."
  ],
  aciklama: `Kare biçimli bir resimde toplam piksel sayısı, bir satırdaki piksel sayısının karesidir. Bu yüzden bir satırdaki piksel sayısı, toplamın kareköküdür. Üslü bir sayının karekökünde üs yarıya iner: √{2^{16}} = 2^{8}.
Adım 1: Tabanı 2'ye çevir: 4 = 2^{2} olduğundan 4^{8} = (2^{2})^{8} = 2^{16}.
Adım 2: Eski simgenin bir satırındaki piksel sayısı: √{2^{16}} = 2^{8} (yani 256).
Adım 3: Yeni simgede bir satırdaki piksel sayısı bunun yarısıdır: 2^{8} : 2 = 2^{7} (yani 128).
Adım 4: Yeni simge de kare olduğundan toplam piksel sayısı (2^{7})^{2} = 2^{14} olur.
Sağlama: 128 · 128 = 16 384 ve 2^{14} = 16 384. Eski simgede 256 · 256 = 65 536 piksel vardı; bunun dörtte biri 16 384'tür.
Sık yapılan hata: Kenar yarıya inince toplamın da yarıya indiğini sanmak; toplam dörtte birine iner.
Cevap C.`
},
{
  id: "dn3-mat-03",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.1",
  zorluk: 4,
  soru: "Bir kooperatif, üç hafta boyunca kuruttuğu kayısı ve incir miktarlarını aşağıdaki sütun grafiğinde göstermiştir.\nKooperatif, üç haftada kuruttuğu ürünlerin tamamını çuvallara dolduracaktır. Bütün çuvallara eşit kütlede ürün konacak, bir çuvala yalnızca tek tür ürün konacak ve hiç ürün artmayacaktır. Ayrıca taşıma kolaylığı için bir çuvala en fazla 20 kg ürün konabilmektedir.\n**Buna göre kooperatifin kullanacağı çuval sayısı en az kaçtır?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="Haftalara göre kurutulan kayısı ve incir miktarları"><text x="20" y="62" font-size="14" fill="currentColor">Kütle (kg)</text><rect x="330" y="16" width="18" height="18" fill="var(--vurgu)"/><text x="354" y="30" font-size="15" fill="currentColor">Kayısı</text><rect x="440" y="16" width="18" height="18" fill="var(--vurgu2)"/><text x="464" y="30" font-size="15" fill="currentColor">İncir</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35"><line x1="70" y1="264" x2="530" y2="264"/><line x1="70" y1="228" x2="530" y2="228"/><line x1="70" y1="192" x2="530" y2="192"/><line x1="70" y1="156" x2="530" y2="156"/><line x1="70" y1="120" x2="530" y2="120"/><line x1="70" y1="84" x2="530" y2="84"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="305">0</text><text x="62" y="269">6</text><text x="62" y="233">12</text><text x="62" y="197">18</text><text x="62" y="161">24</text><text x="62" y="125">30</text><text x="62" y="89">36</text></g><rect x="99" y="156" width="44" height="144" fill="var(--vurgu)"/><rect x="151" y="192" width="44" height="108" fill="var(--vurgu2)"/><rect x="252" y="84" width="44" height="216" fill="var(--vurgu)"/><rect x="304" y="228" width="44" height="72" fill="var(--vurgu2)"/><rect x="405" y="120" width="44" height="180" fill="var(--vurgu)"/><rect x="457" y="120" width="44" height="180" fill="var(--vurgu2)"/><line x1="70" y1="300" x2="530" y2="300" stroke="currentColor" stroke-width="2"/><line x1="70" y1="70" x2="70" y2="300" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="147" y="325">1. hafta</text><text x="300" y="325">2. hafta</text><text x="453" y="325">3. hafta</text></g></svg>`,
  secenekler: ["10", "8", "6", "5"],
  dogru: 0,
  hatalar: [
    null,
    "Türler karıştırıldı: toplam 150 kg, 20'şer kilogramlık çuvallara bölündü (150 : 20 = 7,5 → 8). Oysa her çuvala tek tür ürün konmalı ve bütün çuvallar eşit dolmalı; 20 ne 90'ı ne de 60'ı tam böler.",
    "Ara sonuç cevap sanıldı: yalnızca kayısı çuvalları sayıldı (90 : 15 = 6); incir için gereken 60 : 15 = 4 çuval eklenmedi.",
    "20 kg sınırı unutuldu: EBOB(90, 60) = 30 kg alınıp 3 + 2 = 5 çuval bulundu. Oysa 30 kg'lık çuval, en fazla 20 kg sınırını aşar."
  ],
  aciklama: `Bir çuvaldaki kütle hem kayısı toplamını hem incir toplamını tam bölmelidir; yani iki toplamın ortak bölenlerinden biri olmalıdır. Çuval sayısının en az olması için her çuvala olabildiğince çok ürün konmalıdır.
Adım 1: Grafikten oku. Kayısı: 24 + 36 + 30 = 90 kg. İncir: 18 + 12 + 30 = 60 kg.
Adım 2: 90 ile 60'ın ortak bölenleri: 1, 2, 3, 5, 6, 10, 15, 30. En büyüğü EBOB(90, 60) = 30'dur.
Adım 3: Bir çuvala en fazla 20 kg konabildiğinden 30 kg olmaz. 20'yi aşmayan en büyük ortak bölen 15'tir; her çuvala 15 kg konur.
Adım 4: Kayısı için 90 : 15 = 6 çuval, incir için 60 : 15 = 4 çuval gerekir. Toplam 6 + 4 = 10 çuval.
Sağlama: 10 kg'lık çuvallar seçilseydi 9 + 6 = 15 çuval gerekirdi; çuval ne kadar doluysa sayı o kadar azalır ve 15 kg, sınıra uyan en dolu seçenektir.
Sık yapılan hata: EBOB'u bulup sınırı kontrol etmeden cevap vermek.
Cevap A.`
},
{
  id: "dn3-mat-04",
  ders: "matematik",
  konu: "veri-analizi",
  kazanim: "M.8.4.1.1",
  zorluk: 4,
  soru: "Bir kitap fuarına her yıl katılan Kartal, Martı, Serçe ve Turna yayınevlerinin stantları kare biçimlidir. Yayınevlerinin geçen yılki ve bu yılki stant alanları aşağıdaki sütun grafiğinde metrekare cinsinden gösterilmiştir.\nFuar yönetimi, her standın ön kenarı boyunca, bu kenarla aynı uzunlukta ışıklı bir tabela asmaktadır. Stantlar büyüdüğü için bu yıl tabelaların hepsi geçen yılkilerden uzundur.\n**Buna göre tabelası geçen yılkine göre en çok uzayan yayınevi hangisidir?**",
  gorsel: `<svg viewBox="0 0 560 345" role="img" aria-label="Yayınevlerinin geçen yılki ve bu yılki stant alanları"><text x="20" y="40" font-size="14" fill="currentColor">Alan (m²)</text><rect x="300" y="12" width="18" height="18" fill="var(--vurgu)"/><text x="324" y="26" font-size="15" fill="currentColor">Geçen yıl</text><rect x="420" y="12" width="18" height="18" fill="var(--vurgu2)"/><text x="444" y="26" font-size="15" fill="currentColor">Bu yıl</text><g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35"><line x1="70" y1="252" x2="540" y2="252"/><line x1="70" y1="204" x2="540" y2="204"/><line x1="70" y1="156" x2="540" y2="156"/><line x1="70" y1="108" x2="540" y2="108"/><line x1="70" y1="60" x2="540" y2="60"/></g><g font-size="14" fill="currentColor" text-anchor="end"><text x="62" y="305">0</text><text x="62" y="257">20</text><text x="62" y="209">40</text><text x="62" y="161">60</text><text x="62" y="113">80</text><text x="62" y="65">100</text></g><rect x="87" y="290.4" width="40" height="9.6" fill="var(--vurgu)"/><rect x="131" y="240" width="40" height="60" fill="var(--vurgu2)"/><rect x="204" y="180" width="40" height="120" fill="var(--vurgu)"/><rect x="248" y="64.8" width="40" height="235.2" fill="var(--vurgu2)"/><rect x="322" y="146.4" width="40" height="153.6" fill="var(--vurgu)"/><rect x="366" y="60" width="40" height="240" fill="var(--vurgu2)"/><rect x="439" y="271.2" width="40" height="28.8" fill="var(--vurgu)"/><rect x="483" y="184.8" width="40" height="115.2" fill="var(--vurgu2)"/><g font-size="14" fill="currentColor" text-anchor="middle"><text x="107" y="284">4</text><text x="151" y="234">25</text><text x="224" y="174">50</text><text x="268" y="58">98</text><text x="342" y="140">64</text><text x="386" y="54">100</text><text x="459" y="265">12</text><text x="503" y="178">48</text></g><line x1="70" y1="300" x2="540" y2="300" stroke="currentColor" stroke-width="2"/><line x1="70" y1="48" x2="70" y2="300" stroke="currentColor" stroke-width="2"/><g font-size="15" fill="currentColor" text-anchor="middle"><text x="129" y="325">Kartal</text><text x="246" y="325">Martı</text><text x="364" y="325">Serçe</text><text x="481" y="325">Turna</text></g></svg>`,
  secenekler: ["Kartal", "Martı", "Serçe", "Turna"],
  dogru: 3,
  hatalar: [
    "Alanın kaç katına çıktığına bakıldı: Kartal'ın stant alanı 4 m²'den 25 m²'ye, 6,25 katına çıkmıştır; ama kenarı 2 m'den 5 m'ye, yalnızca 3 m (√{9} m) artmıştır.",
    "Kenar artışı yerine alan artışı karşılaştırıldı: Martı'nın alanı 48 m² artmıştır ve en büyük alan artışı budur; ama kenarı 5√{2} m'den 7√{2} m'ye, yalnızca 2√{2} = √{8} m artmıştır.",
    "Artış yerine bu yılki büyüklüğe bakıldı: Serçe'nin standı bu yıl en büyük standdır (100 m²); ama kenarı 8 m'den 10 m'ye, yalnızca 2 m (√{4} m) artmıştır.",
    null
  ],
  aciklama: `Kare biçimli bir standın kenar uzunluğu, alanının kareköküdür. Kareköklü ifadeleri karşılaştırmak için hepsini √{n} biçimine getirirsin; kök içindeki sayı büyüdükçe değer de büyür.
Adım 1: Tabelanın uzunluğu standın bir kenar uzunluğuna eşittir; bu yüzden kenarı en çok artan standı bulman gerekir. Grafikten alanları oku (geçen yıl → bu yıl): Kartal 4 → 25, Martı 50 → 98, Serçe 64 → 100, Turna 12 → 48.
Adım 2: Kenar uzunluklarını bul. Kartal: 2 m → 5 m. Martı: √{50} = 5√{2} m → √{98} = 7√{2} m. Serçe: 8 m → 10 m. Turna: √{12} = 2√{3} m → √{48} = 4√{3} m.
Adım 3: Kenar artışlarını hesapla. Kartal: 3 m. Martı: 7√{2} − 5√{2} = 2√{2} m. Serçe: 2 m. Turna: 4√{3} − 2√{3} = 2√{3} m.
Adım 4: Artışları kök biçiminde karşılaştır: 3 = √{9}, 2√{2} = √{8}, 2 = √{4}, 2√{3} = √{12}. En büyüğü √{12}'dir.
Adım 5: Kenarı, dolayısıyla tabelası en çok uzayan Turna yayınevidir (yaklaşık 3,46 m).
Sağlama: √{12} ile √{9}'u karşılaştır: 12 > 9 olduğundan 2√{3} > 3'tür. Turna'nın artışı Kartal'ınkinden de büyüktür.
Sık yapılan hata: Alanı en çok artan standın kenarının da en çok arttığını sanmak.
Cevap D.`
}
);
