import resortOverviewImg from "~/assets/resort-overview.webp";

export interface BalineseHotelFeature {
  name: string;
  order: number;
  location: string;
  categoryTag: string;
  summary: string;
  featuresTitle: string;
  features: string[];
  worldRecognition: string;
  image: string;
  alt: string;
  quote?: string;
}

export interface BalineseArchitectureReason {
  number: string;
  title: string;
  description: string;
  detail?: string;
  principle?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  updatedDate?: string;
  coverImage: string;
  coverImageAlt: string;
  author?: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
  introParagraphs: string[];
  leadParagraph: string;
  hotels: BalineseHotelFeature[];
  reasonsTitle: string;
  reasonsIntro: string;
  reasons: BalineseArchitectureReason[];
  conclusion: {
    paragraphs: string[];
    quote?: string;
  };
  relatedArticleSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "hotel-resort-bali-arsitektur-tradisional",
    title: "Hotel & Resort Bali Bergaya Arsitektur Tradisional yang Disukai Turis Internasional",
    eyebrow: "Arsitektur & Budaya Bali",
    subtitle:
      "Menyelami perpaduan mahakarya arsitektur vernakular Bali, filosofi Tri Hita Karana, dan kemewahan perhotelan kelas dunia yang memikat wisatawan mancanegara.",
    excerpt:
      "Pulau Bali tidak hanya terkenal karena pantainya yang indah dan budayanya yang kaya, tetapi juga karena konsep akomodasi unik yang memadukan kemewahan dengan arsitektur tradisional. Banyak hotel dan resort di Bali yang mengusung desain khas Bali dengan sentuhan alam, ukiran kayu, serta tata ruang yang mengikuti filosofi budaya lokal. Konsep ini sangat disukai wisatawan internasional karena memberikan pengalaman menginap yang tidak hanya nyaman, tetapi juga menghadirkan nuansa budaya yang autentik.",
    readTime: "6 menit baca",
    publishedDate: "14 November 2024",
    updatedDate: "14 November 2024",
    coverImage: resortOverviewImg,
    coverImageAlt:
      "Resort tradisional Bali dengan arsitektur kayu, atap alang-alang dan suasana alam asri",
    tags: [
      "Arsitektur Tradisional",
      "Resort Mewah Bali",
      "Tri Hita Karana",
      "Ubud & Uluwatu",
      "Eco-Luxury",
    ],
    introParagraphs: [
      "Pulau Bali tidak hanya terkenal karena pantainya yang indah dan budayanya yang kaya, tetapi juga karena konsep akomodasi unik yang memadukan kemewahan dengan arsitektur tradisional. Banyak hotel dan resort di Bali yang mengusung desain khas Bali dengan sentuhan alam, ukiran kayu, serta tata ruang yang mengikuti filosofi budaya lokal.",
      "Konsep ini sangat disukai wisatawan internasional karena memberikan pengalaman menginap yang tidak hanya nyaman, tetapi juga menghadirkan nuansa budaya yang autentik.",
      "Berikut beberapa hotel dan resort di Bali yang terkenal dengan arsitektur tradisional yang memukau dan menjadi favorit turis global.",
    ],
    leadParagraph:
      "Pulau Bali tidak hanya terkenal karena pantainya yang indah dan budayanya yang kaya, tetapi juga karena konsep akomodasi unik yang memadukan kemewahan dengan arsitektur tradisional. Banyak hotel dan resort di Bali yang mengusung desain khas Bali dengan sentuhan alam, ukiran kayu, serta tata ruang yang mengikuti filosofi budaya lokal.",
    hotels: [
      {
        name: "Four Seasons Resort Bali at Sayan",
        order: 1,
        location: "Sayan, Ubud",
        categoryTag: "Lembah Sungai Ayung · Ubud",
        summary:
          "Terletak di kawasan hijau Ubud, resort ini dikenal dengan desain arsitektur yang menyatu dengan alam. Bangunan resort dibuat mengikuti kontur lembah Sungai Ayung sehingga memberikan suasana yang tenang dan eksklusif.",
        featuresTitle: "Ciri khas arsitekturnya antara lain:",
        features: [
          "Atap alang-alang tradisional",
          "Struktur kayu dan batu alam",
          "Tata taman tropis yang alami",
        ],
        worldRecognition:
          "Resort ini sering masuk daftar hotel terbaik dunia karena mampu menghadirkan pengalaman budaya Bali yang autentik dalam kemasan mewah.",
        image:
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
        alt: "Lembah tropis dan arsitektur Four Seasons Resort Bali at Sayan di tepi Sungai Ayung",
        quote:
          "Sebuah jembatan gantung membawa tamu melintasi kanopi hutan menuju lobi berbentuk mangkuk teratai terapung di atas lembah Ayung.",
      },
      {
        name: "Amandari",
        order: 2,
        location: "Kedewatan, Ubud",
        categoryTag: "Pola Desa Adat · Ubud",
        summary:
          "Resort mewah ini dirancang menyerupai desa tradisional Bali. Bangunannya mengikuti pola arsitektur desa dengan jalan kecil, pura, serta rumah-rumah dengan halaman pribadi.",
        featuresTitle: "Beberapa elemen arsitektur khas Bali yang terlihat di Amandari:",
        features: [
          "Gerbang batu tradisional",
          "Bale-bale terbuka",
          "Ukiran batu khas Bali",
        ],
        worldRecognition:
          "Konsep ini membuat tamu merasakan pengalaman tinggal di desa Bali yang tenang namun tetap dengan standar layanan hotel bintang lima.",
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
        alt: "Suasana bale paviliun tradisional dan ukiran batu khas di Amandari Ubud",
        quote:
          "Jalur setapak batu paras menghubungkan paviliun beratap sirap dengan pura desa kuno yang tetap dipelihara oleh warga lokal.",
      },
      {
        name: "Alila Villas Uluwatu",
        order: 3,
        location: "Pecatu, Uluwatu",
        categoryTag: "Tebing Samudra · Uluwatu",
        summary:
          "Berbeda dengan resort tradisional klasik, hotel ini memadukan arsitektur modern dengan filosofi desain Bali. Terletak di tebing Uluwatu, resort ini menawarkan pemandangan laut yang spektakuler.",
        featuresTitle: "Ciri desainnya meliputi:",
        features: [
          "Material batu kapur dan kayu lokal",
          "Konsep ruang terbuka",
          "Desain ramah lingkungan",
        ],
        worldRecognition:
          "Resort ini juga dikenal sebagai salah satu hotel paling fotogenik di Bali.",
        image:
          "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
        alt: "Paviliun kayu terapung dan kolam renang tebing Alila Villas Uluwatu menghadap Samudra Hindia",
        quote:
          "Cabana ikonik dari kayu daur ulang bertengger di bibir jurang batu kapur, membingkai pemandangan matahari terbenam tanpa halangan.",
      },
      {
        name: "The Legian Bali",
        order: 4,
        location: "Seminyak",
        categoryTag: "Karya Seni Lokal · Seminyak",
        summary:
          "Terletak di kawasan wisata populer Seminyak, hotel ini menggabungkan kemewahan modern dengan unsur seni Bali.",
        featuresTitle: "Keunikan desainnya antara lain:",
        features: [
          "Ornamen ukiran tradisional",
          "Patung seni Bali di berbagai sudut hotel",
          "Interior yang menampilkan karya seniman lokal",
        ],
        worldRecognition:
          "Hal ini membuat pengalaman menginap terasa lebih artistik dan berkarakter.",
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80",
        alt: "Kolam bertingkat dan ornamen seni Bali The Legian Seminyak di tepi pantai",
        quote:
          "Setiap sudut koridor dan suite dihiasi patung batu paras, panel kayu ukir, serta koleksi tekstil tenun dari maestro seni Bali.",
      },
      {
        name: "Bambu Indah",
        order: 5,
        location: "Sayan, Ubud",
        categoryTag: "Eco-Luxury Bambu · Ubud",
        summary:
          "Resort unik ini terkenal karena bangunannya yang sebagian besar terbuat dari bambu dan material alami. Konsepnya mengedepankan eco-luxury dan keberlanjutan lingkungan.",
        featuresTitle: "Beberapa keunikan Bambu Indah:",
        features: [
          "Rumah bambu dengan desain artistik",
          "Kolam alami dari mata air",
          "Konsep eco resort yang ramah lingkungan",
        ],
        worldRecognition:
          "Banyak wisatawan internasional memilih resort ini karena ingin merasakan pengalaman menginap yang berbeda dari hotel konvensional.",
        image:
          "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80",
        alt: "Konstruksi organik kubah bambu alami dan kolam mata air alami di Bambu Indah Ubud",
        quote:
          "Kurva organik bambu petung raksasa membuktikan bahwa kemewahan sejati lahir dari harmoni penuh terhadap alam tanpa merusak hutan.",
      },
    ],
    reasonsTitle: "Mengapa Turis Internasional Menyukai Arsitektur Tradisional Bali?",
    reasonsIntro:
      "Ada beberapa alasan mengapa hotel bergaya tradisional Bali sangat diminati wisatawan mancanegara:",
    reasons: [
      {
        number: "1",
        title: "Pengalaman budaya yang autentik",
        description:
          "Wisatawan ingin merasakan budaya lokal secara langsung melalui desain bangunan.",
        detail:
          "Bukan sekadar dekorasi kosmetik, struktur bangunan menghadirkan ruang hidup yang mencerminkan cara hidup masyarakat Bali selama berabad-abad.",
        principle: "Autentisitas & Identitas Lokal",
      },
      {
        number: "2",
        title: "Desain yang menyatu dengan alam",
        description:
          "Arsitektur Bali menekankan keseimbangan antara manusia, alam, dan spiritualitas.",
        detail:
          "Ruang terbuka tanpa sekat kaca masif memungkinkan sirkulasi angin alami tropis, desir daun kelapa, dan gemericik air mengalir bebas.",
        principle: "Integrasi Ekologis Tropis",
      },
      {
        number: "3",
        title: "Estetika yang unik",
        description:
          "Ukiran, taman tropis, dan material alami menciptakan suasana yang berbeda dari hotel modern di kota besar.",
        detail:
          "Detail pahatan batu paras, sambungan kayu ulin tanpa paku, dan atap rumbia jerami menawarkan tekstur visual hangat yang tak ditemukan di gedung pencakar langit kaca.",
        principle: "Kekayaan Tekstur Vernakular",
      },
      {
        number: "4",
        title: "Filosofi arsitektur yang mendalam",
        description:
          "Banyak bangunan mengikuti konsep tata ruang tradisional Bali yang disebut Tri Hita Karana, yaitu keseimbangan antara manusia, alam, dan Tuhan.",
        detail:
          "Tata letak Sanga Mandala membagi zona sakral, ruang hunian, dan alam dengan perhitungan kosmis yang menenangkan jiwa para penghuninya.",
        principle: "Tri Hita Karana (Parahyangan, Pawongan, Palemahan)",
      },
    ],
    conclusion: {
      paragraphs: [
        "Hotel dan resort di Bali tidak hanya menawarkan kemewahan, tetapi juga menghadirkan pengalaman budaya yang unik melalui arsitektur tradisional. Kombinasi antara desain lokal, alam tropis, dan layanan kelas dunia menjadikan Bali sebagai salah satu destinasi wisata paling menarik di dunia.",
        "Bagi wisatawan internasional, menginap di resort bergaya tradisional Bali bukan sekadar liburan, tetapi juga kesempatan untuk merasakan filosofi hidup masyarakat Bali yang harmonis dengan alam.",
      ],
    },
    relatedArticleSlugs: [],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedBlogPost(): BlogPost {
  return blogPosts[0];
}

export function getRelatedBlogPosts(slug: string): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== slug);
}
