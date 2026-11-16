export type ProductCategory =
  | "shoulder-bags"
  | "handbags"
  | "clutches"
  | "wallets"
  | "pouches"
  | "accessories";

export type ProductMaterial = "endek" | "goni" | "leather";

export type ProductBadgeType = "new" | "bestseller" | "limited" | "soldout";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductDimensions {
  length: number;
  width: number;
  height: number;
  unit: "cm" | "mm";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number; // In IDR (Indonesian Rupiah)
  compareAtPrice?: number;
  category: ProductCategory;
  categoryName: string;
  materials: ProductMaterial[];
  materialNames: string[];
  materialDescription: string;
  dimensions: string; // e.g. "28 x 12 x 22 cm"
  colors: ProductColor[];
  images: string[];
  shortDescription: string;
  description: string;
  craftsmanshipDetails: string;
  careInstructions: string[];
  shippingInfo: string;
  badge?: ProductBadgeType;
  isAvailable: boolean;
  featured?: boolean;
  sku?: string;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-low"
  | "price-high"
  | "name-asc";

export interface ProductFilterState {
  category?: ProductCategory | "all";
  material?: ProductMaterial | "all";
  search?: string;
  sort?: SortOption;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
}

