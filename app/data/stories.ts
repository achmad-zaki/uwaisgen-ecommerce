export interface BrandMission {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const brandStoryData = {
  hero: {
    eyebrow: "MEREK LOKAL INDONESIA DARI BALI",
    title: "Harmoni Tradisi Bali & Desain Modern",
    subtitle:
      "Menghadirkan koleksi tas dan dompet kerajinan tangan (handmade) berkualitas tinggi yang memadukan keindahan desain modern dengan tradisi Bali yang kaya.",
  },
  ourStory: {
    heading: "Kearifan Lokal dalam Setiap Karya Handmade",
    paragraphs: [
      "UwaisGen adalah merek lokal Indonesia yang berbasis di Bali, yang menghadirkan koleksi tas dan dompet kerajinan tangan (handmade) dengan kualitas tinggi. Mengusung kearifan lokal, setiap produk UwaisGen memadukan keindahan desain modern dengan tradisi Bali yang kaya, menggunakan bahan baku terbaik seperti kain tenun endek khas Bali, goni, dan kulit asli.",
      "Setiap produk dibuat dengan penuh perhatian dan keahlian oleh pengrajin lokal Bali yang terampil, menjadikan setiap tas dan dompet unik, fungsional, dan estetis. UwaisGen tidak hanya berfokus pada kualitas, tetapi juga pada keberlanjutan, dengan menggunakan bahan-bahan yang ramah lingkungan dan mendukung perekonomian lokal serta pemberdayaan perempuan.",
    ],
    quote:
      "Dibuat dengan penuh perhatian dan keahlian oleh pengrajin lokal Bali yang terampil, menghasilkan karya unik, fungsional, dan estetis.",
  },
  vision: {
    title: "Visi UwaisGen",
    statement:
      "Menjadi brand aksesori berkelas dunia yang memperkenalkan keindahan, filosofi, dan kekayaan budaya Bali melalui karya autentik bernilai estetika tinggi, diproduksi secara berkelanjutan, ramah lingkungan, serta memberikan dampak positif bagi alam dan masyarakat.",
  },
  missions: [
    {
      id: "01",
      title: "Desain Modern & Nilai Budaya",
      description:
        "Menghadirkan aksesori berkualitas tinggi yang memadukan desain modern dengan nilai sejarah dan budaya Bali secara autentik.",
      icon: "RiSparklingLine",
    },
    {
      id: "02",
      title: "Prinsip Zero Waste & Keberlanjutan",
      description:
        "Menerapkan proses produksi yang ramah lingkungan dengan prinsip zero waste dan keberlanjutan pada setiap tahap pembuatan produk.",
      icon: "RiRecycleLine",
    },
    {
      id: "03",
      title: "Material Pilihan Bertanggung Jawab",
      description:
        "Menggunakan material pilihan yang bertanggung jawab untuk meminimalkan dampak terhadap lingkungan.",
      icon: "RiPlantLine",
    },
    {
      id: "04",
      title: "Pelestarian Warisan Budaya Bali",
      description:
        "Melestarikan warisan budaya Bali melalui karya handmade yang dikerjakan dengan ketelitian, dedikasi, dan sentuhan seni tinggi.",
      icon: "RiFlowerLine",
    },
    {
      id: "05",
      title: "Pemberdayaan Perempuan Lokal",
      description:
        "Memberdayakan perempuan lokal dengan menciptakan ruang kerja yang inklusif, adil, dan berkelanjutan.",
      icon: "RiHandHeartLine",
    },
    {
      id: "06",
      title: "Penguatan Ekonomi Kreatif Bali",
      description:
        "Mendukung pengrajin lokal serta memperkuat ekonomi kreatif Bali.",
      icon: "RiCommunityLine",
    },
    {
      id: "07",
      title: "Kepercayaan Skala Global",
      description:
        "Membangun brand yang dipercaya secara nasional dan internasional dengan mengedepankan kualitas, etika, dan nilai budaya.",
      icon: "RiGlobalLine",
    },
  ] satisfies BrandMission[],
  values: [
    {
      title: "Tenun Endek Khas Bali",
      description:
        "Menggunakan kain tenun ikat tradisional Bali yang ditenun secara manual, sarat filosofi budaya dan estetika unik.",
      icon: "RiFlowerLine",
    },
    {
      title: "Goni Alami & Kulit Asli",
      description:
        "Memilih bahan baku terbaik yang tahan lama, berkarakter, dan ramah lingkungan untuk meminimalkan jejak ekologis.",
      icon: "RiPlantLine",
    },
    {
      title: "Pemberdayaan Pengrajin & Perempuan",
      description:
        "Menciptakan ruang kerja yang inklusif, adil, dan berkelanjutan serta mendukung pengrajin lokal demi kemandirian ekonomi.",
      icon: "RiHandHeartLine",
    },
    {
      title: "Zero Waste & Berkelanjutan",
      description:
        "Menjalankan proses produksi bertanggung jawab dengan prinsip minim limbah untuk menjaga kelestarian alam Bali.",
      icon: "RiRecycleLine",
    },
  ],
  artisanSpotlight: [
    {
      name: "Ibu Ketut Sariani",
      role: "Ahli Penenun Endek, Klungkung",
      experience: "32 tahun menenun ikat tradisional Bali",
      quote:
        "Menenun adalah bentuk meditasi. Setiap helai benang harus selaras dengan jiwa motifnya. Saat seseorang membawa tas kami, sepotong cinta dari pulau kami ikut menyertai mereka.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Pak Wayan Arta",
      role: "Ahli Kerajinan Kulit, Sukawati",
      experience: "25 tahun menekuni seni kerajinan kulit",
      quote:
        "Kulit yang bagus akan merespons sentuhan tangan pembuatnya. Kami memotong dan menggosok setiap tepian dengan tangan agar tas ini bertahan puluhan tahun, bukan sekadar musiman.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Desain Motif & Penyiapan Benang",
      description:
        "Memilih benang katun berkualitas, mengikat benang sesuai pola motif geometris tradisional untuk proses pewarnaan ikat bertahap.",
    },
    {
      step: "02",
      title: "Penenunan Tradisional ATBM",
      description:
        "Para pengrajin menenun benang pada alat tenun bukan mesin kayu selama berhari-hari hingga menghasilkan lembaran motif Endek yang khas.",
    },
    {
      step: "03",
      title: "Pemilihan & Pemotongan Kulit",
      description:
        "Memeriksa lembaran kulit sapi asli dengan teliti, memotong pola secara manual, dan menipiskan tepi untuk sambungan yang rapi.",
    },
    {
      step: "04",
      title: "Perakitan & Jahitan Pelana",
      description:
        "Menyatukan kain tenun Endek, lapisan goni alami, dan panel struktur kulit menggunakan jahitan pelana bertulang yang kuat.",
    },
    {
      step: "05",
      title: "Penghalusan Tepi & Uji Kualitas",
      description:
        "Pengamplasan tangan, pelapisan lilin alami, dan pemolesan tepi kulit sebelum pemeriksaan akhir serta pemberian kartu keaslian.",
    },
  ],
};
