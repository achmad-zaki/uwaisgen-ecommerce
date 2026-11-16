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
    id: "shoulder-bags",
    name: "Tas Selempang & Bahu Wanita",
    tagline: "Sling & Shoulder Bag Elegan",
    description: "Koleksi tas selempang dan bahu wanita handmade dengan paduan motif tenun ikat Endek Bali, serat goni, dan kulit asli.",
    image: hamiraBagImg,
    itemCount: 4,
  },
  {
    id: "accessories",
    name: "Aksesoris Fashion",
    tagline: "Lanyard & Nametag Etnik",
    description: "Koleksi aksesoris lanyard dan nametag handmade berbahan tenun ikat Endek Bali asli dipadukan tali kulit premium.",
    image: lanyardEndekImg,
    itemCount: 3,
  },
  {
    id: "wallets",
    name: "Dompet",
    tagline: "Sentuhan Tradisi di Saku Anda",
    description: "Dompet lipat bifold dan dompet paspor etnik dari kulit asli berhias tenun ikat Endek Bali.",
    image: dompetPasporImg,
    itemCount: 2,
  },
];

