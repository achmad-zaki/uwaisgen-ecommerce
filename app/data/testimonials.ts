import client1Img from "~/assets/client-1.webp";
import client2Img from "~/assets/client-2.webp";
import client3Img from "~/assets/client-3.webp";

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "client-1",
    name: "Jenny Kartika",
    role: "Business Owner",
    quote:
      "Produknya terbukti berkualitas, aku pake produknya udah 6 tahun masih awet",
    image: client3Img,
    rating: 5,
  },
  {
    id: "client-2",
    name: "Barbara Smith",
    role: "Designer",
    quote:
      "Beautiful product with good quality. I love the ethnic style like Uwais and the other local brand from Bali",
    image: client1Img,
    rating: 5,
  },
  {
    id: "client-3",
    name: "Anak Agung Widnyana",
    role: "Pengusaha Hotel",
    quote:
      "Kerajinan tas sangat cantik dengan kombinasi kain endek khas Bali. Cocok untuk yang mau tampil modis",
    image: client2Img,
    rating: 5,
  },
];
