import type { Product } from "~/types/product";

export const productsData: Product[] = [
  {
    id: "uw-001",
    slug: "dewi-endek-leather-tote",
    name: "Dewi Endek & Leather Tote",
    price: 850000,
    compareAtPrice: 950000,
    category: "handbags",
    categoryName: "Tas Jinjing & Bahu",
    materials: ["endek", "leather"],
    materialNames: ["Tenun Endek Bali", "Kulit Sapi Asli"],
    materialDescription:
      "Kain tenun ikat Endek Bali asli dipadukan dengan pegangan dan penguat dasar dari kulit sapi samak nabati premium.",
    dimensions: "36 x 14 x 28 cm",
    colors: [
      { name: "Teal Heritage", hex: "#1D6F6E" },
      { name: "Terracotta Earth", hex: "#B58A62" },
      { name: "Midnight Charcoal", hex: "#292722" },
    ],
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Tote bag harian yang lapang, memadukan motif geometris tenun Endek Bali autentik dengan tali kulit sapi asli yang kokoh.",
    description:
      "Dewi Tote dirancang untuk wanita modern yang menghargai keindahan kerajinan warisan budaya dalam aktivitas harian. Dilengkapi dasar tas berkulit tebal yang kokoh dan dapat berdiri tegak, bagian bodi menampilkan tenun ikat Endek asli karya penenun wanita di Klungkung, Bali. Kompartemen dalamnya yang luas dapat memuat laptop 13 inci, buku agenda, pouch kosmetik, dan barang esensial harian Anda.",
    craftsmanshipDetails:
      "Setiap lembar kain tenun Endek memerlukan waktu lebih dari 3 hari proses tenun menggunakan alat tenun kayu tradisional ATBM. Tali pegangan kulit dijahit tangan menggunakan teknik pelana (saddle-stitch) dengan benang nilon berlilin untuk ketahanan seumur hidup.",
    careInstructions: [
      "Bersihkan noda pada kain Endek dengan kain lembap lembut dan sabun pembersih alami yang lembut.",
      "Oleskan pelembap khusus kulit berbahan dasar lilin lebah setiap 6 bulan sekali pada bagian kulit.",
      "Simpan di dalam kantong debu (dustbag) katun yang tersedia dan hindarkan dari sinar matahari langsung.",
    ],
    shippingInfo:
      "Dibuat langsung di Bali. Dikirim dalam 1–2 hari kerja dengan kemasan pelindung aman gratis.",
    badge: "bestseller",
    isAvailable: true,
    featured: true,
    sku: "UWG-HBG-001",
  },
  {
    id: "uw-002",
    slug: "sanur-natural-goni-tote",
    name: "Sanur Natural Goni Shoulder Tote",
    price: 680000,
    category: "handbags",
    categoryName: "Tas Jinjing & Bahu",
    materials: ["goni", "leather"],
    materialNames: ["Serat Goni Alami", "Kulit Sapi Asli"],
    materialDescription:
      "Bodi serat goni alami berbobot mantap berpadu dengan lis dan tali bahu dari kulit sapi asli jenis oiled pull-up.",
    dimensions: "34 x 12 x 32 cm",
    colors: [
      { name: "Natural Sand", hex: "#E5D9C8" },
      { name: "Olive Earth", hex: "#606A50" },
    ],
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Tas bahu minimalis ramah lingkungan dari serat goni organik dengan tali bahu kulit sapi asli yang lembut dan nyaman.",
    description:
      "Rasakan kehangatan tekstur alami bersama Sanur Goni Tote. Ringan namun sangat kuat, tenunan serat goni alami memberikan sirkulasi udara yang baik, sementara aksen kulit aslinya menghadirkan struktur tas modern dan berkelas.",
    craftsmanshipDetails:
      "Serat goni ditenun secara tradisional dan dilapisi pati alami untuk ketahanan bentuk serta daya tahan terhadap percikan air. Seluruh tepi tas dijilid rapi dengan kulit samak nabati.",
    careInstructions: [
      "Hindari merendam tas ke dalam air; cukup bersihkan perlahan menggunakan kain mikrofiber kering atau sedikit lembap.",
      "Keringkan dengan cara diangin-anginkan di tempat teduh jika terkena kelembapan.",
    ],
    shippingInfo: "Dikirim ke seluruh Indonesia dan mancanegara dari Denpasar, Bali. Kemasan aman dengan bubble wrap dan boks kokoh.",
    badge: "new",
    isAvailable: true,
    featured: true,
    sku: "UWG-HBG-002",
  },
  {
    id: "uw-003",
    slug: "ubud-artisan-bucket-bag",
    name: "Ubud Artisan Bucket Bag",
    price: 790000,
    category: "handbags",
    categoryName: "Tas Jinjing & Bahu",
    materials: ["endek", "leather"],
    materialNames: ["Tenun Endek Bali", "Kulit Sapi Asli"],
    materialDescription:
      "Dasar silinder kulit kokoh berpadu dengan kerah serut (drawstring) tenun Endek Bali yang fleksibel.",
    dimensions: "22 x 22 x 26 cm",
    colors: [
      { name: "Deep Teal", hex: "#1D6F6E" },
      { name: "Heritage Brown", hex: "#6B4D3E" },
    ],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Siluet bucket bag kontemporer dengan penutup serut aman, menyatukan tenun Endek tradisional dan kulit asli terstruktur.",
    description:
      "Ubud Bucket Bag menampilkan bentuk silinder arsitektural yang rapi berlapis kulit sapi halus, dengan bagian atas serut fleksibel dari tenun Endek Bali. Dilengkapi pegangan jinjing dan tali bahu kulit yang dapat disesuaikan panjangnya.",
    craftsmanshipDetails:
      "Dasar silinder kulit diperkuat secara manual. Tali serut kulit dijalin dengan tangan menggunakan stopper kuningan padat khusus.",
    careInstructions: [
      "Jaga kelembutan kulit dengan mengoleskan krim pelembap kulit dua kali setahun.",
      "Jangan dicuci menggunakan mesin cuci atau dicuci kering (dry clean).",
    ],
    shippingInfo: "Dikirim dalam 24–48 jam langsung dari Bali.",
    isAvailable: true,
    featured: false,
    sku: "UWG-HBG-003",
  },
  {
    id: "uw-004",
    slug: "canggu-slouchy-hobo-bag",
    name: "Canggu Woven Hobo Bag",
    price: 890000,
    category: "handbags",
    categoryName: "Tas Jinjing & Bahu",
    materials: ["endek", "goni", "leather"],
    materialNames: ["Tenun Endek Bali", "Serat Goni Alami", "Kulit Sapi Asli"],
    materialDescription:
      "Mahakarya tri-material yang memadukan dasar serat goni alami, panel motif belah ketupat Endek, dan tali kulit warna espresso.",
    dimensions: "38 x 10 x 30 cm",
    colors: [
      { name: "Espresso & Woven Tan", hex: "#B58A62" },
      { name: "Charcoal & Teal", hex: "#1D6F6E" },
    ],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Hobo bag santai yang merayakan ketiga elemen khas UwaisGen: tenun Endek, goni alami, dan kulit sapi asli.",
    description:
      "Santai namun berkesan mewah, Canggu Hobo Bag jatuh dengan anggun mengikuti lekuk tubuh. Tali bahu ergonomisnya mendistribusikan beban secara merata untuk kenyamanan saat berjalan-jalan santai maupun bepergian di akhir pekan.",
    craftsmanshipDetails:
      "Disatukan dengan jahitan kunci ganda dan penguat lipatan pada seluruh titik tumpuan beban.",
    careInstructions: ["Bersihkan noda pada kain menggunakan deterjen lembut. Hindarkan dari hujan lebat."],
    shippingInfo: "Dikirim dari Bali dengan nomor resi pelacakan yang diberikan via WhatsApp.",
    badge: "limited",
    isAvailable: true,
    featured: true,
    sku: "UWG-HBG-004",
  },
  {
    id: "uw-005",
    slug: "legian-festive-clutch",
    name: "Legian Festive Hand Clutch",
    price: 450000,
    compareAtPrice: 520000,
    category: "clutches",
    categoryName: "Clutch",
    materials: ["endek", "leather"],
    materialNames: ["Tenun Endek Bali", "Kulit Sapi Asli"],
    materialDescription:
      "Kain Endek Bali berkilau dengan aksen benang metalik halus dan tepian kulit sapi yang lentur.",
    dimensions: "26 x 3 x 16 cm",
    colors: [
      { name: "Royal Teal", hex: "#1D6F6E" },
      { name: "Golden Sand", hex: "#B58A62" },
    ],
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Clutch genggam pesta berkelas dari kain tenun Endek berkilau, dilengkapi tali pergelangan kulit yang dapat dilepas.",
    description:
      "Pilihan sempurna untuk resepsi pernikahan, gala budaya, dan acara makan malam formal. Legian Clutch dilengkapi kompartemen beritsleting di bagian dalam serta slot kartu khusus yang menjadikannya sangat fungsional sekaligus menawan.",
    craftsmanshipDetails:
      "Dibentuk dengan tangan berpenutup magnetik tersembunyi serta lapisan pengeras khusus agar siluetnya tetap ramping dan tegas.",
    careInstructions: ["Simpan mendatar di dalam kantong debu. Hindarkan gesekan dengan perhiasan tajam."],
    shippingInfo: "Termasuk kemasan kado eksklusif lengkap dengan kartu tanda tangan pengrajin.",
    badge: "bestseller",
    isAvailable: true,
    featured: true,
    sku: "UWG-CLT-001",
  },
  {
    id: "uw-006",
    slug: "ayana-envelope-clutch",
    name: "Ayana Endek Envelope Clutch",
    price: 480000,
    category: "clutches",
    categoryName: "Clutch",
    materials: ["endek", "leather"],
    materialNames: ["Tenun Endek Bali", "Kulit Sapi Asli"],
    materialDescription:
      "Tutup amplop asimetris dari kulit sapi halus di atas bodi tenun ikat Endek Bali.",
    dimensions: "28 x 2 x 17 cm",
    colors: [
      { name: "Heritage Brown", hex: "#6B4D3E" },
      { name: "Teal Green", hex: "#1D6F6E" },
    ],
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Clutch amplop geometris anggun dengan tutup kulit bermagnet dan saku ponsel di bagian dalam.",
    description:
      "Ayana Envelope Clutch memikat perhatian dengan tutup amplop segitiga minimalis dari kulit asli yang membingkai motif tenun ikat Bali di bawahnya.",
    craftsmanshipDetails: "Tutup kulit sapi asli dipotong dengan tangan dipadukan dengan tenun ikat Endek pewarnaan tradisional.",
    careInstructions: ["Rawat bagian kulit dengan pelembap netral. Bersihkan debu pada kain secara lembut."],
    shippingInfo: "Dikirim dari Bali melalui kurir ekspres terpercaya.",
    isAvailable: true,
    featured: false,
    sku: "UWG-CLT-002",
  },
  {
    id: "uw-007",
    slug: "seminyak-woven-pouch-clutch",
    name: "Seminyak Woven Pouch Clutch",
    price: 420000,
    category: "clutches",
    categoryName: "Clutch",
    materials: ["goni", "leather"],
    materialNames: ["Serat Goni Alami", "Kulit Sapi Asli"],
    materialDescription: "Bodi goni alami tebal dengan tali pergelangan kulit halus dan ritsleting kuningan antik.",
    dimensions: "24 x 4 x 15 cm",
    colors: [
      { name: "Natural Goni", hex: "#E5D9C8" },
      { name: "Charcoal Edge", hex: "#292722" },
    ],
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Clutch goni bernuansa etnik-elegan dengan lis kulit dan ritsleting logam antik yang mudah dibuka.",
    description:
      "Teman setia bernuansa tropis untuk jalan-jalan sore dan santai. Dilapisi kanvas katun organik di bagian dalam untuk melindungi ponsel dan kosmetik Anda dari kelembapan.",
    craftsmanshipDetails: "Lis kulit dilipat dan dijahit tangan di sekeliling tas untuk menjaga bentuk dan kekuatan struktur.",
    careInstructions: ["Bersihkan noda secara lokal. Simpan di tempat yang kering dan berventilasi baik."],
    shippingInfo: "Stok tersedia di Denpasar, Bali.",
    isAvailable: true,
    featured: false,
    sku: "UWG-CLT-003",
  },
  {
    id: "uw-008",
    slug: "sukawati-bifold-wallet",
    name: "Sukawati Leather & Endek Bifold Wallet",
    price: 360000,
    compareAtPrice: 400000,
    category: "wallets",
    categoryName: "Dompet",
    materials: ["leather", "endek"],
    materialNames: ["Kulit Sapi Asli", "Tenun Endek Bali"],
    materialDescription:
      "Eksterior kulit sapi samak nabati dengan punggung tenun Endek Bali dan lapisan kompartemen uang tenun sutra-katun.",
    dimensions: "11.5 x 1.5 x 9.5 cm",
    colors: [
      { name: "Teal & Caramel", hex: "#1D6F6E" },
      { name: "Black & Grey Endek", hex: "#292722" },
    ],
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Dompet lipat dua pria klasik dari kulit sapi asli berkualitas dengan aksen tenun ikat Endek autentik.",
    description:
      "Menghadirkan 6 slot kartu, 2 slot tersembunyi untuk struk/kartu cadangan, dan kompartemen uang tunai panjang berlapis tenun ikat Endek. Pas dan nyaman di saku belakang celana maupun saku jas.",
    craftsmanshipDetails:
      "Dipotong presisi, dibevel tepiannya, dan dipoles tangan menggunakan getah organik Tokonole untuk tepi kulit yang licin mengilap bagai kaca.",
    careInstructions: ["Kulit sapi asli akan membentuk karakter patina menawan seiring waktu. Beri pelembap secara berkala."],
    shippingInfo: "Dikemas rapi dalam kotak kado eksklusif bertanda tangan UwaisGen.",
    badge: "bestseller",
    isAvailable: true,
    featured: true,
    sku: "UWG-WLT-001",
  },
  {
    id: "uw-009",
    slug: "bedugul-zip-around-wallet",
    name: "Bedugul Zip-Around Continental Wallet",
    price: 490000,
    category: "wallets",
    categoryName: "Dompet",
    materials: ["leather", "endek"],
    materialNames: ["Kulit Sapi Asli", "Tenun Endek Bali"],
    materialDescription:
      "Dompet ritsleting keliling dengan panel aksen tenun Endek di bagian tengah dan interior akordeon berkapasitas besar.",
    dimensions: "19.5 x 2.5 x 10 cm",
    colors: [
      { name: "Deep Teal Leather", hex: "#1D6F6E" },
      { name: "Sand Beige Leather", hex: "#E5D9C8" },
    ],
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Dompet wanita continental berkapasitas besar dengan 12 slot kartu, saku koin beritsleting, dan slot paspor.",
    description:
      "Simpan kartu, uang tunai, koin, dan dokumen perjalanan Anda dengan aman menggunakan ritsleting kuningan Jepang YKK yang halus serta sentuhan tenun Endek khas Bali yang memukau.",
    craftsmanshipDetails:
      "Lipatan akordeon diperkuat jahitan ganda menggunakan benang nilon berikatan khusus berkekuatan tinggi.",
    careInstructions: ["Hindari mengisi barang melebihi kapasitas dompet. Usap bagian kulit dengan kain lembap."],
    shippingInfo: "Dikirim dalam 24 jam. Sudah termasuk kotak kemasan eksklusif.",
    badge: "new",
    isAvailable: true,
    featured: true,
    sku: "UWG-WLT-002",
  },
  {
    id: "uw-010",
    slug: "nusa-minimalist-cardholder",
    name: "Nusa Minimalist Endek Cardholder",
    price: 240000,
    category: "wallets",
    categoryName: "Dompet",
    materials: ["leather", "endek"],
    materialNames: ["Kulit Sapi Asli", "Tenun Endek Bali"],
    materialDescription: "Dompet kartu ultra-ramping dari kulit sapi asli dengan slot tengah berhias tenun Endek Bali.",
    dimensions: "10 x 0.4 x 7.5 cm",
    colors: [
      { name: "Teal Accent", hex: "#1D6F6E" },
      { name: "Tan Woven", hex: "#B58A62" },
      { name: "Charcoal", hex: "#292722" },
    ],
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Dompet kartu saku depan ramping dengan 4 slot kartu dan kompartemen tengah untuk uang kertas terlipat.",
    description:
      "Didesain untuk kaum minimalis modern yang hanya membawa barang-barang esensial. Slot tengahnya dihiasi kain tenun Endek Bali yang menyematkan sentuhan kebanggaan budaya setiap kali Anda mengambil kartu.",
    craftsmanshipDetails: "Konstruksi lipatan satu lembar dengan saku kartu yang ditekan dan digaris secara manual.",
    careInstructions: ["Simpan di dalam saku yang bersih dan hindarkan gesekan dengan kunci yang tajam."],
    shippingInfo: "Dibuat langsung di Bali. Dikirim dalam amplop pelindung khusus yang aman.",
    isAvailable: true,
    featured: false,
    sku: "UWG-WLT-003",
  },
  {
    id: "uw-011",
    slug: "tanah-lot-jute-cosmetic-pouch",
    name: "Tanah Lot Jute & Leather Cosmetic Pouch",
    price: 280000,
    category: "pouches",
    categoryName: "Pouch Serbaguna",
    materials: ["goni", "leather"],
    materialNames: ["Serat Goni Alami", "Kulit Sapi Asli"],
    materialDescription:
      "Eksterior serat goni alami berlapis dengan furing tahan percikan air dan tarikan ritsleting kulit asli.",
    dimensions: "22 x 8 x 14 cm",
    colors: [
      { name: "Natural Goni", hex: "#E5D9C8" },
      { name: "Olive Earth", hex: "#606A50" },
    ],
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Pouch kosmetik dan perlengkapan mandi tahan percikan air dari serat goni alami berkesan hangat.",
    description:
      "Simpan produk perawatan kulit, makeup, atau kabel pengisi daya di dalam pouch goni yang dapat berdiri tegak ini. Bagian alasnya yang lebar menjaganya tetap stabil di atas meja rias maupun wastafel.",
    craftsmanshipDetails: "Dijahit dengan lis dalam tersembunyi dan tab penguat ritsleting ganda.",
    careInstructions: ["Bagian dalam mudah dibersihkan cukup dengan diseka kain lembap. Keringkan hingga tuntas."],
    shippingInfo: "Pengiriman cepat dari Denpasar, Bali.",
    badge: "bestseller",
    isAvailable: true,
    featured: false,
    sku: "UWG-PCH-001",
  },
  {
    id: "uw-012",
    slug: "amed-daily-woven-organizer",
    name: "Amed Daily Woven Organizer Pouch",
    price: 320000,
    category: "pouches",
    categoryName: "Pouch Serbaguna",
    materials: ["endek", "leather"],
    materialNames: ["Tenun Endek Bali", "Kulit Sapi Asli"],
    materialDescription:
      "Bodi tenun ikat Endek Bali menyeluruh dengan alas kulit asli dan ritsleting kuningan yang kokoh.",
    dimensions: "20 x 5 x 12 cm",
    colors: [
      { name: "Balinese Teal", hex: "#1D6F6E" },
      { name: "Sunset Ochre", hex: "#B58A62" },
    ],
    images: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Pouch serbaguna praktis yang ideal untuk alat tulis, kosmetik, atau aksesori gadget harian.",
    description:
      "Dibuat dari kain tenun ikat Endek premium dengan bantalan dalam yang empuk dan melindungi. Sangat pas dimasukkan ke dalam tas jinjing tote bag untuk kerapian selama perjalanan.",
    craftsmanshipDetails:
      "Panel tenun diselaraskan motifnya dengan ritsleting logam berkualitas tinggi.",
    careInstructions: ["Bersihkan noda pada kain secara perlahan. Jangan gunakan pemutih pakaian."],
    shippingInfo: "Langsung dari bengkel kerajinan tangan pengrajin di Bali.",
    isAvailable: true,
    featured: false,
    sku: "UWG-PCH-002",
  },
];

/**
 * Helper to fetch a product by slug
 */
export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}

/**
 * Helper to get featured products
 */
export function getFeaturedProducts(limit = 4): Product[] {
  return productsData.filter((p) => p.featured).slice(0, limit);
}

/**
 * Helper to get products by category
 */
export function getProductsByCategory(category: string): Product[] {
  return productsData.filter((p) => p.category === category);
}

/**
 * Helper to get related products
 */
export function getRelatedProducts(currentSlug: string, limit = 4): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return productsData.slice(0, limit);

  return productsData
    .filter((p) => p.slug !== currentSlug && (p.category === current.category || p.materials.some((m) => current.materials.includes(m))))
    .slice(0, limit);
}
