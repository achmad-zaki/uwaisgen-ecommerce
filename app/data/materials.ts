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
    name: "Balinese Endek Weaving",
    tagline: "Woven Heritage from Island of the Gods",
    description:
      "Endek is a sacred traditional Balinese ikat woven textile made using age-old wooden handlooms. Each geometric motif carries philosophical meaning and cultural prestige, woven thread-by-thread by skilled village weavers.",
    features: [
      "Authentic handloom woven ikat technique",
      "Rich cultural geometric motifs inspired by Balinese nature",
      "Soft yet durable texture that ages gracefully",
      "Direct support for local female weaving collectives",
    ],
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80",
  },
  goni: {
    id: "goni",
    name: "Natural Jute (Goni)",
    tagline: "Earthy, Organic & Biodegradable Fiber",
    description:
      "Known locally as goni, natural jute fiber provides exceptional tensile strength, rustic charm, and 100% biodegradable sustainability. We celebrate its raw natural texture complemented by tailored craftsmanship.",
    features: [
      "100% natural, biodegradable plant fiber",
      "High tensile durability and scratch resistance",
      "Warm golden natural hue that harmonizes with leather",
      "Eco-friendly alternative to synthetic textiles",
    ],
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
  },
  leather: {
    id: "leather",
    name: "Genuine Leather",
    tagline: "Timeless Supple Finish & Durability",
    description:
      "We select premium genuine leather for structural reinforcement, handles, straps, and wallet interiors. Each piece is precision cut and hand-burnished by master leathercraft artisans in Bali.",
    features: [
      "Supple full-grain and top-grain genuine cowhide",
      "Hand-burnished edges and reinforced saddle stitching",
      "Develops a rich, personalized patina over time",
      "Resistant to daily wear and tear",
    ],
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80",
  },
};

