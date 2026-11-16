import type { ProductCategory } from "~/types/product";
import hamiraBagImg from "~/assets/tas-selempang-bahu-wanita/hamira-bag-tas-wanita-etnik-bali.webp";
import lanyardEndekImg from "~/assets/aksesoris-fashion/lanyard-endek-2-sisi-handmade-etnik-bali.webp";
import dompetPasporImg from "~/assets/dompet/dompet-etnik-bali-dompet-paspor-tenun-endek.webp";

export interface CategoryDetail {
  id: ProductCategory;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
}

export const categoriesData: CategoryDetail[] = [
  {
    id: "accessories",
    name: "Aksesoris Fashion",
    tagline: "Lanyard & Nametag Etnik",
    description: "Koleksi aksesoris lanyard dan nametag handmade berbahan tenun ikat Endek Bali asli dipadukan tali kulit premium.",
    image: lanyardEndekImg,
    itemCount: 3,
  },
  {
    id: "shoulder-bags",
    name: "Tas Selempang & Bahu Wanita",
    tagline: "Sling & Shoulder Bag Elegan",
    description: "Koleksi tas selempang dan bahu wanita handmade dengan paduan motif tenun ikat Endek Bali, serat goni, dan kulit asli.",
    image: hamiraBagImg,
    itemCount: 4,
  },
  {
    id: "handbags",
    name: "Tas Jinjing & Bahu",
    tagline: "Tote Bag & Tas Bahu Elegan",
    description: "Didesain untuk keanggunan sehari-hari, memadukan motif tenun Endek Bali dengan pegangan kulit asli yang kokoh.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    itemCount: 4,
  },
  {
    id: "clutches",
    name: "Clutch",
    tagline: "Aksen Anggun untuk Pesta & Acara",
    description: "Clutch genggam handmade dengan motif tenun Endek khas dan kancing penutup magnetik dari kulit asli.",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
    itemCount: 3,
  },
  {
    id: "wallets",
    name: "Dompet",
    tagline: "Sentuhan Tradisi di Saku Anda",
    description: "Dompet lipat, zip-around, dan dompet paspor etnik dari kulit sapi asli berhias tenun ikat Endek Bali.",
    image: dompetPasporImg,
    itemCount: 5,
  },
  {
    id: "pouches",
    name: "Pouch Serbaguna",
    tagline: "Pouch & Pengatur Harian",
    description: "Pouch serat goni alami dan tenun berkesan etnik untuk merapikan barang bawaan esensial Anda.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    itemCount: 2,
  },
];

