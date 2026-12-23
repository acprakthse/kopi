// Edit this file to replace the sample lots and enable email inquiries.
// Each translated pair is [English, Bahasa Indonesia]. Use a unique id per lot.
const business = {
  email: "", // Enter your export team's email address between the quotes.
  preview: true, // Set to false only when the information below is verified.
  formats: {
    green: {
      label: ["Green beans", "Biji hijau"],
      packing: ["60 kg lined jute bag", "Karung goni berlapis 60 kg"],
      sample: "200 g",
      minimum: "60 kg"
    },
    roasted: {
      label: ["Roasted coffee", "Kopi sangrai"],
      packing: ["250 g or 1 kg valve bag", "Kantong berkatup 250 g atau 1 kg"],
      sample: "100 g",
      minimum: "10 kg"
    }
  },
  lots: [
    {
      id: "gayo", name: "Sumatra Gayo", image: "gayo.jpg", code: "GYO-01",
      region: ["Aceh, Sumatra", "Aceh, Sumatra"],
      crop: "2026", species: "Arabica", variety: "Gayo 1, Gayo 2",
      altitude: "1,300–1,600", process: ["Wet-hulled", "Giling basah"],
      notes: ["Dark chocolate, cedar, brown sugar", "Cokelat hitam, kayu cedar, gula merah"],
      description: [
        "A full-bodied coffee with a syrupy sweetness and a long cocoa finish. A good starting point for an espresso blend that holds its character in milk.",
        "Kopi dengan body tebal, rasa manis pekat, dan jejak kakao yang panjang. Cocok sebagai dasar racikan espresso yang tetap terasa kuat dalam minuman susu."
      ],
      score: "84.50", moisture: "11.5%", screen: "16+", grade: "1",
      roast: ["Medium dark", "Medium dark"], brew: "Espresso"
    },
    {
      id: "java", name: "Java Preanger", image: "java.jpg", code: "JVP-02",
      region: ["West Java", "Jawa Barat"],
      crop: "2026", species: "Arabica", variety: "Sigarar Utang, Typica",
      altitude: "1,400–1,700", process: ["Fully washed", "Cuci penuh (fully washed)"],
      notes: ["Jasmine, mandarin, caramel", "Melati, jeruk mandarin, karamel"],
      description: [
        "Floral on the nose, with a bright mandarin acidity that softens into caramel as the cup cools. Try it as a single-origin filter coffee.",
        "Aroma bunga berpadu dengan keasaman jeruk mandarin yang beralih menjadi manis karamel saat suhu kopi turun. Cocok diseduh sebagai kopi filter single origin."
      ],
      score: "85.25", moisture: "11.0%", screen: "16+", grade: "1",
      roast: ["Light medium", "Light medium"], brew: "Filter"
    },
    {
      id: "bali", name: "Bali Kintamani", image: "bali.jpg", code: "BKT-03",
      region: ["Bangli, Bali", "Bangli, Bali"],
      crop: "2026", species: "Arabica", variety: "Kopyol, Kartika",
      altitude: "1,200–1,500", process: ["Natural", "Natural"],
      notes: ["Orange zest, strawberry, honey", "Kulit jeruk, stroberi, madu"],
      description: [
        "A fruit-forward cup with a rounded body and a sweet finish. Its strawberry and citrus notes come through particularly well over ice.",
        "Rasa buah yang menonjol dengan body seimbang dan akhir yang manis. Nuansa stroberi dan jeruk semakin terasa saat disajikan dengan es."
      ],
      score: "85.75", moisture: "11.2%", screen: "15+", grade: "1",
      roast: ["Medium", "Medium"], brew: "Filter / Espresso"
    }
  ]
};
