// 8. Aylık Deneme — bilgi dosyası. Bankadan dinamik beslenir (25 Ekim 2026 kararı).
// Kapsam: okulda 26 Mart 2027 tarihine kadar biten haftalarda işlenen konular ve kazanımlar (MEB yıllık planları, js/takvim.js).
// Açılıştan önceki son hafta başlayan kazanımlar girmez (okuldan okula 1-2 hafta kayma olabilir).
// Her ders: yeni + dinamik = LGS soru sayısı (Türkçe, Matematik, Fen 20; İnkılap, Din, İngilizce 10).
// Yeni sorular Fable ile yazıldı, ayrı bir Opus ajanı kör doğruladı. Üreteç: deneme-kur.js.
window.LGS_DENEME_BILGI = window.LGS_DENEME_BILGI || {};
window.LGS_DENEME_BILGI["deneme-8"] = {
  ad: "8. Aylık Deneme",
  acilis: "2027-04-03",
  kapsam: "Okulda 26 Mart'a kadar işlediğin konulardan. Matematik: Çarpanlar ve Katlar, Üslü İfadeler, Kareköklü İfadeler, Veri Analizi, Basit Olayların Olma Olasılığı, Cebirsel İfadeler ve Özdeşlikler, Doğrusal Denklemler. Fen: Mevsimlerin Oluşumu, İklim ve Hava Hareketleri, DNA ve Genetik Kod, Kalıtım, Mutasyon ve Modifikasyon, Adaptasyon, Biyoteknoloji, Katı Basıncı, Sıvı ve Gaz Basıncı, Periyodik Sistem, Fiziksel ve Kimyasal Değişimler, Kimyasal Tepkimeler, Asitler ve Bazlar, Maddenin Isı ile Etkileşimi, Türkiye'de Kimya Endüstrisi, Basit Makineler, Besin Zinciri ve Enerji Akışı, Enerji Dönüşümleri (Fotosentez ve Solunum). İnkılap: 1. Bir Kahraman Doğuyor, 2. Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar, 3. Millî Bir Destan: Ya İstiklal Ya Ölüm!, 4. Atatürkçülük ve Çağdaşlaşan Türkiye. Din: 1. Kader İnancı, 2. Zekât ve Sadaka, 3. Din ve Hayat, 4. Hz. Muhammed'in Örnekliği. Türkçe: Sözcükte Anlam, Cümlede Anlam, Paragrafta Anlam, Söz Sanatları, Metin Türleri, Görsel ve Grafik Okuma, Sözel Mantık, Yazım Kuralları, Noktalama İşaretleri, Fiilimsiler, Cümlenin Ögeleri, Cümle Türleri, Fiilde Çatı. İngilizce: 1. Friendship, 2. Teen Life, 3. In the Kitchen, 4. On the Phone, 5. The Internet, 6. Adventures, 7. Tourism.",
  dinamik: {
    "turkce": {
      "paragrafta-anlam": 7,
      "sozcukte-anlam": 1,
      "cumlede-anlam": 1,
      "gorsel-grafik-okuma": 1,
      "sozel-mantik": 1,
      "noktalama": 1,
      "fiilimsiler": 1,
      "cumlenin-ogeleri": 1,
      "cumle-turleri": 1,
      "fiilde-cati": 1
    },
    "matematik": {
      "carpanlar-katlar": 1,
      "uslu-ifadeler": 3,
      "karekoklu-ifadeler": 4,
      "veri-analizi": 1,
      "olasilik": 1,
      "cebirsel-ifadeler": 2,
      "dogrusal-denklemler": 4
    },
    "fen": {
      "mevsimlerin-olusumu": 1,
      "dna-genetik-kod": 1,
      "kalitim": 1,
      "adaptasyon": 1,
      "biyoteknoloji": 1,
      "kati-basinci": 1,
      "sivi-gaz-basinci": 1,
      "periyodik-sistem": 1,
      "fiziksel-kimyasal-degisim": 1,
      "kimyasal-tepkimeler": 1,
      "asitler-bazlar": 1,
      "isi-madde": 1,
      "kimya-endustrisi": 1,
      "basit-makineler": 1,
      "besin-zinciri": 1,
      "fotosentez-solunum": 1
    },
    "inkilap": {
      "ink-1-kahraman": 2,
      "ink-2-milli-uyanis": 2,
      "ink-3-milli-destan": 1,
      "ink-4-ataturkculuk": 2
    },
    "din": {
      "din-1-kader": 2,
      "din-2-zekat-sadaka": 2,
      "din-3-din-hayat": 2,
      "din-4-ornek": 1
    },
    "ingilizce": {
      "ing-1-friendship": 1,
      "ing-2-teen-life": 1,
      "ing-3-kitchen": 1,
      "ing-4-phone": 1,
      "ing-5-internet": 1,
      "ing-6-adventures": 1,
      "ing-7-tourism": 1
    }
  },
  kazanimSiniri: {
    "ink-4-ataturkculuk": [
      "İTA.8.4.1",
      "İTA.8.4.2",
      "İTA.8.4.3",
      "İTA.8.4.4",
      "İTA.8.4.5",
      "İTA.8.4.6",
      "İTA.8.4.7"
    ],
    "din-4-ornek": [
      "DKAB.8.4.1"
    ]
  }
};
