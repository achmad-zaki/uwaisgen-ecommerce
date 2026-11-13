export type GalleryCategory = "all" | "pameran" | "galeri" | "testimoni";

export interface GalleryCategoryTab {
  id: GalleryCategory;
  label: string;
}

export interface GalleryItem {
  id: string;
  category: "pameran" | "galeri" | "testimoni";
  image: string;
  alt: string;
}
