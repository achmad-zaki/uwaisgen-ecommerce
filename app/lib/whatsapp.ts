import { whatsappConfig } from "~/config/whatsapp";
import { formatIDR } from "./format";
import type { CartItem } from "~/types/cart";
import type { Product, ProductColor } from "~/types/product";

/**
 * Builds a direct `https://wa.me/...` URL with URL-encoded message text.
 */
function createWhatsAppUrl(message: string): string {
  const cleanPhone = whatsappConfig.phoneNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a WhatsApp URL for general brand inquiries or custom consultation.
 */
export function getGeneralInquiryWhatsAppUrl(customTopic?: string): string {
  const topicText = customTopic
    ? `Saya ingin bertanya mengenai ${customTopic}.`
    : "Saya tertarik dengan koleksi tas dan dompet handmade UwaisGen.";

  const message = [
    whatsappConfig.greeting,
    "",
    topicText,
    "Bisa tolong berikan informasi lebih lanjut?",
    "",
    "Terima kasih!",
  ].join("\n");

  return createWhatsAppUrl(message);
}

/**
 * Generates a WhatsApp URL for ordering a single product directly from the PDP.
 */
export function getProductOrderWhatsAppUrl(params: {
  product: Product;
  quantity: number;
  selectedColor?: ProductColor;
  productUrl?: string;
}): string {
  const { product, quantity, selectedColor, productUrl } = params;
  const subtotal = product.price * quantity;

  const lines = [
    whatsappConfig.greeting,
    "",
    "Saya tertarik untuk memesan produk berikut:",
    `*Produk:* ${product.name}`,
  ];

  if (selectedColor) {
    lines.push(`*Pilihan Warna/Varian:* ${selectedColor.name}`);
  }

  lines.push(
    `*Jumlah:* ${quantity} pcs`,
    `*Harga Satuan:* ${formatIDR(product.price)}`,
    `*Total Perkiraan:* ${formatIDR(subtotal)}`
  );

  if (productUrl) {
    lines.push(`*Link Produk:* ${productUrl}`);
  }

  lines.push(
    "",
    "Mohon informasi ketersediaan stok dan estimasi pengiriman. Terima kasih!"
  );

  return createWhatsAppUrl(lines.join("\n"));
}

/**
 * Generates a WhatsApp URL for placing an order from the Cart with multiple items.
 */
export function getCartOrderWhatsAppUrl(items: CartItem[]): string {
  if (items.length === 0) {
    return createWhatsAppUrl(`${whatsappConfig.greeting}\n\nSaya ingin berkonsultasi mengenai produk UwaisGen.`);
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const lines = [
    whatsappConfig.greeting,
    "",
    "Saya ingin melanjutkan pemesanan untuk daftar produk berikut:",
    "",
  ];

  items.forEach((item, index) => {
    const variantInfo = item.selectedColor ? ` (${item.selectedColor.name})` : "";
    const itemTotal = item.price * item.quantity;
    lines.push(
      `${index + 1}. *${item.name}*${variantInfo}`,
      `   Qty: ${item.quantity} x ${formatIDR(item.price)} = ${formatIDR(itemTotal)}`
    );
  });

  lines.push(
    "",
    "---------------------------------",
    `*Subtotal Pesanan:* ${formatIDR(subtotal)}`,
    "---------------------------------",
    "",
    "Mohon bantuan untuk cek ketersediaan stok, ongkos kirim, dan instruksi pembayaran. Terima kasih!"
  );

  return createWhatsAppUrl(lines.join("\n"));
}

/**
 * Generates a WhatsApp URL for inquiring about a specific gallery photo or featured piece.
 */
export function getGalleryInquiryWhatsAppUrl(photoTitle: string): string {
  const cleanPhone = whatsappConfig.phoneNumber.replace(/[^0-9]/g, "");
  const message = [
    whatsappConfig.greeting,
    "",
    `Saya melihat dokumentasi di Galeri UwaisGen: *"${photoTitle}"*.`,
    "Saya tertarik untuk mengetahui lebih lanjut mengenai koleksi atau produk kerajinan terkait.",
    "Bisa dibantu informasi ketersediaan atau pemesanannya?",
    "",
    "Terima kasih!",
  ].join("\n");

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}


