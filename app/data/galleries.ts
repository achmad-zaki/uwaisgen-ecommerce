import type { GalleryCategoryTab, GalleryItem } from "~/types/gallery";

import kunjunganTitiekSoehartoImg from "~/assets/galleries/kunjungan-titiek-soeharto-inacraft.webp";
import founderBersamaPelangganImg from "~/assets/galleries/founder-rosilawati-bersama-pelanggan.webp";
import showcaseTenunImg from "~/assets/galleries/showcase-tas-dan-koleksi-tenun.webp";
import testimoniSelempangImg from "~/assets/galleries/testimoni-tas-selempang-kerja.webp";
import pelangganPouchImg from "~/assets/galleries/pelanggan-pouch-tenun-galeri.webp";
import pelangganBelanjaImg from "~/assets/galleries/pelanggan-belanja-koleksi-uwaisgen.webp";

export const galleryCategories: GalleryCategoryTab[] = [
  { id: "all", label: "Semua" },
  { id: "testimoni", label: "Testimoni" },
  { id: "pameran", label: "Pameran" },
  { id: "galeri", label: "Galeri & Workshop" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "kunjungan-titiek-soeharto-inacraft",
    category: "pameran",
    image: kunjunganTitiekSoehartoImg,
    alt: "Kunjungan Ibu Titiek Soeharto di Pameran INACRAFT",
  },
  {
    id: "founder-rosilawati-bersama-pelanggan",
    category: "galeri",
    image: founderBersamaPelangganImg,
    alt: "Founder Rosilawati bersama Pelanggan di Galeri",
  },
  {
    id: "showcase-tas-dan-koleksi-tenun",
    category: "pameran",
    image: showcaseTenunImg,
    alt: "Showcase Tas dan Busana Tenun",
  },
  {
    id: "testimoni-tas-selempang-kerja",
    category: "testimoni",
    image: testimoniSelempangImg,
    alt: "Foto Tas Selempang Tenun",
  },
  {
    id: "pelanggan-pouch-tenun-galeri",
    category: "testimoni",
    image: pelangganPouchImg,
    alt: "Foto Pelanggan Pouch Tenun di Galeri",
  },
  {
    id: "pelanggan-belanja-koleksi-uwaisgen",
    category: "galeri",
    image: pelangganBelanjaImg,
    alt: "Foto Pelanggan Belanja Koleksi UwaisGen",
  },
];
