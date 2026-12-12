// 13. Aylık Deneme — bilgi dosyası. Bankadan dinamik beslenir (25 Ekim 2026 kararı).
// Kapsam: okulda 14 Mayıs 2027 tarihine kadar biten haftalarda işlenen konular ve kazanımlar (MEB yıllık planları, js/takvim.js).
// Açılıştan önceki son hafta başlayan kazanımlar girmez (okuldan okula 1-2 hafta kayma olabilir).
// Her ders: yeni + dinamik = LGS soru sayısı (Türkçe, Matematik, Fen 20; İnkılap, Din, İngilizce 10).
// Yeni sorular Fable ile yazıldı, ayrı bir Opus ajanı kör doğruladı. Üreteç: deneme-kur.js.
window.LGS_DENEME_BILGI = window.LGS_DENEME_BILGI || {};
window.LGS_DENEME_BILGI["deneme-13"] = {
  ad: "13. Aylık Deneme",
  acilis: "2027-05-22",
  kapsam: "Okulda 14 Mayıs'a kadar işlediğin konulardan. Matematik: Çarpanlar ve Katlar, Üslü İfadeler, Kareköklü İfadeler, Veri Analizi, Basit Olayların Olma Olasılığı, Cebirsel İfadeler ve Özdeşlikler, Doğrusal Denklemler, Eşitsizlikler, Üçgenler, Eşlik ve Benzerlik. Fen: Mevsimlerin Oluşumu, İklim ve Hava Hareketleri, DNA ve Genetik Kod, Kalıtım, Mutasyon ve Modifikasyon, Adaptasyon, Biyoteknoloji, Katı Basıncı, Sıvı ve Gaz Basıncı, Periyodik Sistem, Fiziksel ve Kimyasal Değişimler, Kimyasal Tepkimeler, Asitler ve Bazlar, Maddenin Isı ile Etkileşimi, Türkiye'de Kimya Endüstrisi, Basit Makineler, Besin Zinciri ve Enerji Akışı, Enerji Dönüşümleri (Fotosentez ve Solunum), Madde Döngüleri ve Çevre Sorunları, Sürdürülebilir Kalkınma, Elektrik Yükleri ve Elektriklenme, Elektrik Yüklü Cisimler. İnkılap: 1. Bir Kahraman Doğuyor, 2. Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar, 3. Millî Bir Destan: Ya İstiklal Ya Ölüm!, 4. Atatürkçülük ve Çağdaşlaşan Türkiye, 5. Demokratikleşme Çabaları, 6. Atatürk Dönemi Türk Dış Politikası. Din: 1. Kader İnancı, 2. Zekât ve Sadaka, 3. Din ve Hayat, 4. Hz. Muhammed'in Örnekliği, 5. Kur'an-ı Kerim ve Özellikleri. Türkçe: Sözcükte Anlam, Cümlede Anlam, Paragrafta Anlam, Söz Sanatları, Metin Türleri, Görsel ve Grafik Okuma, Sözel Mantık, Yazım Kuralları, Noktalama İşaretleri, Fiilimsiler, Cümlenin Ögeleri, Cümle Türleri, Fiilde Çatı, Anlatım Bozuklukları. İngilizce: 1. Friendship, 2. Teen Life, 3. In the Kitchen, 4. On the Phone, 5. The Internet, 6. Adventures, 7. Tourism, 8. Chores, 9. Science.",
  dinamik: {
    "turkce": {
      "paragrafta-anlam": 7,
      "sozcukte-anlam": 1,
      "cumlede-anlam": 1,
      "gorsel-grafik-okuma": 1,
      "sozel-mantik": 1,
      "fiilimsiler": 1,
      "cumlenin-ogeleri": 1,
      "cumle-turleri": 1,
      "fiilde-cati": 1,
      "anlatim-bozukluklari": 1
    },
    "matematik": {
      "carpanlar-katlar": 2,
      "uslu-ifadeler": 1,
      "karekoklu-ifadeler": 2,
      "veri-analizi": 2,
      "olasilik": 2,
      "cebirsel-ifadeler": 1,
      "dogrusal-denklemler": 3,
      "esitsizlikler": 1,
      "ucgenler": 1,
      "eslik-benzerlik": 1
    },
    "fen": {
      "dna-genetik-kod": 1,
      "kalitim": 1,
      "kati-basinci": 1,
      "sivi-gaz-basinci": 1,
      "periyodik-sistem": 1,
      "fiziksel-kimyasal-degisim": 1,
      "kimyasal-tepkimeler": 1,
      "asitler-bazlar": 1,
      "isi-madde": 1,
      "basit-makineler": 1,
      "besin-zinciri": 1,
      "fotosentez-solunum": 1,
      "madde-donguleri": 1,
      "surdurulebilir-kalkinma": 1,
      "elektriklenme": 1,
      "elektrik-yuklu-cisimler": 1
    },
    "inkilap": {
      "ink-1-kahraman": 1,
      "ink-2-milli-uyanis": 1,
      "ink-3-milli-destan": 1,
      "ink-4-ataturkculuk": 2,
      "ink-5-demokratiklesme": 1,
      "ink-6-dis-politika": 1
    },
    "din": {
      "din-1-kader": 2,
      "din-2-zekat-sadaka": 2,
      "din-3-din-hayat": 1,
      "din-4-ornek": 1,
      "din-5-kuran": 1
    },
    "ingilizce": {
      "ing-1-friendship": 1,
      "ing-4-phone": 1,
      "ing-5-internet": 1,
      "ing-6-adventures": 1,
      "ing-7-tourism": 1,
      "ing-8-chores": 1,
      "ing-9-science": 1
    }
  },
  kazanimSiniri: {
    "ink-6-dis-politika": [
      "İTA.8.6.1",
      "İTA.8.6.2"
    ],
    "din-5-kuran": [
      "DKAB.8.5.1"
    ]
  }
};
