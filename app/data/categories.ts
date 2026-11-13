import type { ProductCategory } from "~/types/product";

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
    description: "Dompet lipat, zip-around, dan dompet kartu ringkas dari kulit sapi asli berhias tenun ikat Endek.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    itemCount: 3,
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

