import type { Product } from "~/types/product";

export const productsData: Product[] = [
  {
    id: "uw-001",
    slug: "dewi-endek-leather-tote",
    name: "Dewi Endek & Leather Tote",
    price: 850000,
    compareAtPrice: 950000,
    category: "handbags",
    categoryName: "Handbags",
    materials: ["endek", "leather"],
    materialNames: ["Balinese Endek Weaving", "Genuine Leather"],
    materialDescription:
      "Handwoven Balinese Endek ikat textile paired with premium full-grain vegetable-tanned leather handles and base reinforcement.",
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
      "Spacious everyday tote harmonizing authentic Balinese Endek geometric motifs with sturdy genuine leather straps.",
    description:
      "The Dewi Tote is designed for the modern woman who values heritage craftsmanship in her daily routine. Built with a reinforced leather bottom that stands upright on surfaces, the body features authentic handwoven Balinese Endek made by female artisans in Klungkung, Bali. The spacious interior easily accommodates a 13-inch laptop, planner, cosmetic pouch, and daily essentials.",
    craftsmanshipDetails:
      "Each Endek panel requires over 3 days of traditional wooden handloom weaving. The leather handles are saddle-stitched by hand with waxed nylon thread for lifelong resilience.",
    careInstructions: [
      "Spot clean Endek fabric with a soft damp cloth and mild natural soap.",
      "Condition leather portions once every 6 months using natural beeswax conditioner.",
      "Store in the provided breathable cotton dustbag away from direct sunlight.",
    ],
    shippingInfo:
      "Handcrafted in Bali. Dispatched within 1–2 business days. Free safe packaging included.",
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
    categoryName: "Handbags",
    materials: ["goni", "leather"],
    materialNames: ["Natural Jute (Goni)", "Genuine Leather"],
    materialDescription:
      "Heavyweight natural jute fiber body structured with rich oiled pull-up leather trims and shoulder straps.",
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
      "Minimalist, eco-conscious shoulder bag crafted from organic jute fiber with buttery soft leather shoulder straps.",
    description:
      "Embrace the warmth of natural textures with the Sanur Goni Tote. Lightweight yet resilient, the natural jute weave offers organic breathability while the leather trim adds a refined, modern structure.",
    craftsmanshipDetails:
      "Hand-loomed goni fiber treated with natural starch for stiffness and water resistance. Edges are bound with vegetable-tanned leather binding.",
    careInstructions: [
      "Avoid submerging in water; wipe clean gently with a dry or lightly dampened microfiber cloth.",
      "Air dry completely in a shaded, well-ventilated area if exposed to moisture.",
    ],
    shippingInfo: "Ships worldwide from Denpasar, Bali. Protective bubble and cardboard packaging.",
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
    categoryName: "Handbags",
    materials: ["endek", "leather"],
    materialNames: ["Balinese Endek Weaving", "Genuine Leather"],
    materialDescription:
      "Structured cylindrical leather base with an Endek woven drawstring cinch collar.",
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
      "Contemporary bucket silhouette with secure drawstring closure, merging traditional Endek with structured leather.",
    description:
      "The Ubud Bucket Bag features a clean architectural cylinder shape wrapped in smooth cowhide leather, topped with a flexible handwoven Endek drawstring top. Includes both a top handle and an adjustable leather shoulder strap.",
    craftsmanshipDetails:
      "Molded leather base reinforced by hand. Hand-threaded leather drawstring cords with custom solid brass stoppers.",
    careInstructions: [
      "Keep leather supple by applying leather cream twice annually.",
      "Do not machine wash or dry clean.",
    ],
    shippingInfo: "Dispatched within 24–48 hours from Bali.",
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
    categoryName: "Handbags",
    materials: ["endek", "goni", "leather"],
    materialNames: ["Balinese Endek", "Natural Goni", "Genuine Leather"],
    materialDescription:
      "Tri-material masterpiece combining natural jute base, Endek diamond motif panel, and dark espresso leather strap.",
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
      "Relaxed hobo bag celebrating all three signature UwaisGen elements: Endek weaving, natural jute, and leather.",
    description:
      "Effortlessly casual yet distinctly luxurious, the Canggu Hobo Bag drapes softly against the body. Its ergonomic curved shoulder strap distributes weight comfortably for all-day market strolls or weekend travels.",
    craftsmanshipDetails:
      "Joined with double-row lock stitching and reinforced gussets at all high-stress tension points.",
    careInstructions: ["Spot clean fabric with mild detergent. Keep away from excessive rain."],
    shippingInfo: "Dispatched from Bali with tracking code provided via WhatsApp.",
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
    categoryName: "Clutches",
    materials: ["endek", "leather"],
    materialNames: ["Balinese Endek Weaving", "Genuine Leather"],
    materialDescription:
      "Vibrant Balinese Endek with subtle metallic thread highlights and supple leather trim.",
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
      "Refined evening clutch crafted with shimmering Balinese Endek fabric and a detachable leather wristlet strap.",
    description:
      "Perfect for cultural galas, dinners, and weddings. The Legian Clutch features an internal zippered compartment and dedicated card slots, making it as functional as it is stunning.",
    craftsmanshipDetails:
      "Hand-framed with invisible magnetic closure and reinforced backing to preserve its crisp silhouette.",
    careInstructions: ["Store flat in dustbag. Avoid contact with rough abrasive jewelry."],
    shippingInfo: "Includes complimentary gift packaging with artisan signature card.",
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
    categoryName: "Clutches",
    materials: ["endek", "leather"],
    materialNames: ["Balinese Endek", "Genuine Leather"],
    materialDescription:
      "Asymmetric envelope flap cut from smooth leather over an Endek ikat body.",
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
      "Sleek geometric envelope clutch with magnetic leather flap and internal phone pocket.",
    description:
      "The Ayana Envelope Clutch turns heads with its minimalist triangular leather flap that frames the intricate Balinese ikat pattern beneath.",
    craftsmanshipDetails: "Hand-cut full-grain leather flap paired with hand-dyed Endek weave.",
    careInstructions: ["Condition leather with neutral wax. Dust fabric gently."],
    shippingInfo: "Dispatched from Bali via express courier.",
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
    categoryName: "Clutches",
    materials: ["goni", "leather"],
    materialNames: ["Natural Goni", "Genuine Leather"],
    materialDescription: "Heavyweight goni with smooth leather wrist strap and antique brass zipper.",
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
      "Rustic-chic jute clutch with leather piping and an easy-access antiqued metal zipper.",
    description:
      "An earthy companion for tropical evenings. Lined with organic cotton canvas to protect your phone and cosmetics from moisture.",
    craftsmanshipDetails: "Hand-turned leather piping around the outer perimeter for structural integrity.",
    careInstructions: ["Spot clean only. Store in a dry place."],
    shippingInfo: "Ready stock in Denpasar, Bali.",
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
    categoryName: "Wallets",
    materials: ["leather", "endek"],
    materialNames: ["Genuine Leather", "Balinese Endek"],
    materialDescription:
      "Vegetable-tanned leather exterior with a signature Balinese Endek woven spine and billfold lining.",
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
      "Classic men's bifold wallet in full-grain cowhide leather with authentic woven Endek accents.",
    description:
      "Features 6 card slots, 2 hidden receipt slots, and a full-length cash compartment lined with silk-cotton Endek ikat. Fits comfortably in rear or jacket pockets.",
    craftsmanshipDetails:
      "Precision cut, edge-beveled, and hand-burnished using organic Tokonole gum for mirror-smooth edges.",
    careInstructions: ["Leather will develop a gorgeous patina over time. Condition occasionally."],
    shippingInfo: "Comes in a premium UwaisGen signature gift box.",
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
    categoryName: "Wallets",
    materials: ["leather", "endek"],
    materialNames: ["Genuine Leather", "Balinese Endek"],
    materialDescription:
      "Full zip-around closure with center Endek accent panel and high-capacity accordion interior.",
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
      "High-capacity continental wallet with 12 card slots, zippered coin pouch, and passport pocket.",
    description:
      "Keep cards, cash, coins, and travel documents completely secure with smooth Japanese YKK brass zippers and gorgeous Balinese Endek detailing.",
    craftsmanshipDetails:
      "Reinforced accordion gussets stitched with heavy-gauge bonded nylon thread.",
    careInstructions: ["Avoid overstuffing beyond capacity. Wipe leather with damp cloth."],
    shippingInfo: "Dispatched within 24 hours. Gift box included.",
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
    categoryName: "Wallets",
    materials: ["leather", "endek"],
    materialNames: ["Genuine Leather", "Balinese Endek"],
    materialDescription: "Ultra-slim genuine leather cardholder with center woven Endek stash slot.",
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
      "Slim front-pocket card sleeve with 4 card slots and a center folded cash compartment.",
    description:
      "Designed for modern minimalists who carry only essentials. The center slot features Balinese Endek woven fabric, giving a touch of cultural pride every time you reach for a card.",
    craftsmanshipDetails: "Single-piece folded construction with hand-creased card pockets.",
    careInstructions: ["Store in a clean pocket away from abrasive keys."],
    shippingInfo: "Handcrafted in Bali. Compact safe dispatch envelope.",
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
    categoryName: "Pouches",
    materials: ["goni", "leather"],
    materialNames: ["Natural Jute (Goni)", "Genuine Leather"],
    materialDescription:
      "Laminated natural jute exterior with water-resistant interior lining and leather zipper puller.",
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
      "Water-resistant toiletry and cosmetic organizer pouch crafted from natural golden jute.",
    description:
      "Stash your skincare, makeup, or charging cables inside this freestanding jute pouch. The wide base keeps it steady on bathroom countertops.",
    craftsmanshipDetails: "Sewn with hidden interior piping and reinforced zipper tabs.",
    careInstructions: ["Interior is wipe-clean with damp cloth. Air dry thoroughly."],
    shippingInfo: "Fast shipping from Denpasar, Bali.",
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
    categoryName: "Pouches",
    materials: ["endek", "leather"],
    materialNames: ["Balinese Endek", "Genuine Leather"],
    materialDescription:
      "Full Balinese Endek ikat textile body with leather base and sturdy brass zip closure.",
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
      "Versatile multipurpose pouch ideal for stationery, cosmetics, or everyday electronic cables.",
    description:
      "Crafted from premium Endek ikat weaving with a protective padded inner lining. Fits seamlessly into our tote bags for organized travel.",
    craftsmanshipDetails:
      "Pattern-matched woven panels with heavy-duty metal zipper.",
    careInstructions: ["Spot clean fabric. Do not bleach."],
    shippingInfo: "Direct from artisan workshop in Bali.",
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

