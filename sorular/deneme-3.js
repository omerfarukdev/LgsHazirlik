// 3. Aylık Deneme — bilgi dosyası. Bankadan dinamik beslenir (25 Ekim 2026 kararı).
// Sorular: denemeye özel az sayıda yeni soru (deneme-3-<ders>.js → window.LGS_DENEME["deneme-3"]) +
// `dinamik` plandaki konulardan, öğrencinin hiç cevaplamadığı banka soruları (js/app.js "Bankadan dinamik deneme").
// Kapsam: okulda 14 Eylül – 4 Aralık 2026 arasında işlenen konular (MEB yıllık planları, ara tatil hariç 11. haftaya kadar).
// 7-11 Aralık haftasında başlayan kazanımlar girmez, çünkü okuldan okula 1-2 hafta kayma olabilir:
// M.8.4.1.2 (grafik dönüşümü), F.8.3.1.3 (basıncın uygulamaları), Periyodik Sistem, İTA.8.2.7, DKAB.8.2.3.
// Her ders: yeni + dinamik = LGS soru sayısı (Türkçe, Matematik, Fen 20; İnkılap, Din, İngilizce 10).
// Yeni sorular Opus ile yazıldı (Fable hakkı bitmişti), ayrı bir Opus ajanı kör doğruladı.
window.LGS_DENEME_BILGI = window.LGS_DENEME_BILGI || {};
window.LGS_DENEME_BILGI["deneme-3"] = {
  ad: "3. Aylık Deneme",
  acilis: "2026-12-12",
  kapsam: "Okulda 4 Aralık'a kadar işlediğin konulardan: Çarpanlar ve Katlar, Üslü İfadeler, Kareköklü İfadeler, Veri Analizi (grafik yorumlama); Mevsimler, İklim, DNA ve Genetik Kod, Kalıtım, Mutasyon ve Modifikasyon, Adaptasyon, Biyoteknoloji, Katı Basıncı, Sıvı ve Gaz Basıncı; İnkılap Tarihi 1. ünite ve 2. ünitenin TBMM'nin açılışına kadarki bölümü; Kader İnancı, Zekât ve Sadaka; Fiilimsiler, Cümlenin Ögeleri, paragraf ve anlam bilgisi; İngilizce 1-4. üniteler.",
  dinamik: {
    turkce: {
      "paragrafta-anlam": 7, "cumlenin-ogeleri": 2, "fiilimsiler": 1, "sozcukte-anlam": 1,
      "cumlede-anlam": 1, "gorsel-grafik-okuma": 1, "sozel-mantik": 1, "yazim-kurallari": 1, "noktalama": 1
    },
    matematik: { "carpanlar-katlar": 3, "uslu-ifadeler": 4, "karekoklu-ifadeler": 6, "veri-analizi": 3 },
    fen: {
      "mevsimlerin-olusumu": 1, "iklim-hava-hareketleri": 2, "dna-genetik-kod": 2, "kalitim": 2,
      "mutasyon-modifikasyon": 1, "adaptasyon": 1, "biyoteknoloji": 2, "kati-basinci": 2, "sivi-gaz-basinci": 3
    },
    inkilap: { "ink-1-kahraman": 2, "ink-2-milli-uyanis": 5 },
    din: { "din-1-kader": 4, "din-2-zekat-sadaka": 3 },
    ingilizce: { "ing-1-friendship": 1, "ing-2-teen-life": 2, "ing-3-kitchen": 2, "ing-4-phone": 2 }
  },
  kazanimSiniri: {
    "veri-analizi": ["M.8.4.1.1"],
    "kati-basinci": ["F.8.3.1.1"],
    "sivi-gaz-basinci": ["F.8.3.1.2"],
    "ink-2-milli-uyanis": ["İTA.8.2.1", "İTA.8.2.2", "İTA.8.2.3", "İTA.8.2.4", "İTA.8.2.5", "İTA.8.2.6"],
    "din-2-zekat-sadaka": ["DKAB.8.2.1", "DKAB.8.2.2"]
  }
};
