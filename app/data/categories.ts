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
    name: "Handbags",
    tagline: "Statement Totes & Shoulder Bags",
    description: "Designed for daily elegance, blending Balinese Endek patterns with reinforced genuine leather handles.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    itemCount: 4,
  },
  {
    id: "clutches",
    name: "Clutches",
    tagline: "Evening & Festive Accents",
    description: "Handcrafted handheld clutches featuring intricate Endek motifs and magnetic leather closures.",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
    itemCount: 3,
  },
  {
    id: "wallets",
    name: "Wallets",
    tagline: "Heritage in Your Pocket",
    description: "Compact bifold, zip-around, and card wallets crafted from fine leather accented with handwoven Endek.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    itemCount: 3,
  },
  {
    id: "pouches",
    name: "Pouches",
    tagline: "Everyday Organizers",
    description: "Earthy natural jute pouches and woven organizers to keep your essentials beautifully arranged.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    itemCount: 2,
  },
];

