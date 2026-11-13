import type { ProductMaterial } from "~/types/product";

export interface MaterialDetail {
  id: ProductMaterial;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
}

export const materialsData: Record<ProductMaterial, MaterialDetail> = {
  endek: {
    id: "endek",
    name: "Tenun Endek Bali",
    tagline: "Warisan Tenun Tradisional Pulau Dewata",
    description:
      "Endek adalah kain tenun ikat tradisional Bali yang sakral, dibuat menggunakan alat tenun kayu bukan mesin (ATBM) warisan leluhur. Setiap motif geometris sarat akan makna filosofis dan kehormatan budaya, ditenun helai demi helai oleh penenun wanita di desa-desa Bali.",
    features: [
      "Teknik tenun ikat tradisional ATBM asli buatan tangan",
      "Motif geometris kaya filosofi khas alam dan budaya Bali",
      "Tekstur lembut namun kokoh yang kian indah seiring waktu",
      "Dukungan langsung bagi kelompok penenun wanita di pedesaan",
    ],
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80",
  },
  goni: {
    id: "goni",
    name: "Serat Goni Alami",
    tagline: "Serat Alami Organik & Ramah Lingkungan",
    description:
      "Dikenal sebagai karung goni alami, serat tumbuhan ini menawarkan kekuatan tarik yang luar biasa, pesona alami, dan 100% ramah lingkungan serta mudah terurai. Kami merayakan tekstur alaminya yang hangat dipadukan dengan sentuhan jahit tangan presisi.",
    features: [
      "100% serat tanaman alami dan ramah lingkungan (biodegradable)",
      "Ketahanan tarik tinggi dan tahan terhadap gesekan",
      "Nuansa warna keemasan alami yang harmonis dengan kulit",
      "Alternatif ramah lingkungan menggantikan tekstil sintetis",
    ],
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
  },
  leather: {
    id: "leather",
    name: "Kulit Sapi Asli",
    tagline: "Lentur, Kuat & Memiliki Karakter Abadi",
    description:
      "Kami memilih kulit sapi asli kualitas terbaik untuk penguat struktur, pegangan tas, tali bahu, dan interior dompet. Setiap lembar dipotong presisi dan dipoles tepiannya secara manual oleh ahli pengrajin kulit di Bali.",
    features: [
      "Kulit sapi asli pilihan yang lentur dan berkarakter",
      "Tepian dihaluskan manual dengan jahitan pelana ekstra kuat",
      "Membentuk patina khas yang kian menawan seiring waktu",
      "Sangat awet untuk pemakaian harian jangka panjang",
    ],
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80",
  },
};

