import { Link } from "react-router";
import { RiWhatsappLine, RiShieldCheckLine, RiInformationLine } from "@remixicon/react";
import type { CartItem } from "~/types/cart";
import { formatIDR } from "~/lib/format";
import { getCartOrderWhatsAppUrl } from "~/lib/whatsapp";
import { Button } from "~/components/ui/button";

interface CartSummaryProps {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export function CartSummary({ items, totalItems, subtotal }: CartSummaryProps) {
  const whatsAppCheckoutUrl = getCartOrderWhatsAppUrl(items);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-xs space-y-5">
      <h2 className="font-serif text-xl font-medium text-foreground pb-3 border-b border-border">
        Ringkasan Pesanan
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Total Barang:</span>
          <span className="font-medium text-foreground">{totalItems} pcs</span>
        </div>

        <div className="flex items-center justify-between text-muted-foreground">
          <span>Estimasi Subtotal:</span>
          <span className="text-base font-semibold text-foreground">
            {formatIDR(subtotal)}
          </span>
        </div>

        {/* Notice on WhatsApp Ordering */}
        <div className="rounded-lg bg-secondary/60 border border-border/80 p-3 text-xs text-muted-foreground space-y-1.5">
          <div className="flex items-center gap-1.5 font-medium text-foreground">
            <RiInformationLine className="size-4 text-primary shrink-0" />
            <span>Pemesanan via WhatsApp</span>
          </div>
          <p className="leading-relaxed">
            Menekan tombol di bawah akan membuka pesan otomatis yang merinci produk pilihan Anda. Tim pengrajin kami di Bali akan memeriksa ketersediaan stok, menghitung ongkos kirim ke alamat Anda, dan memberikan instruksi pembayaran.
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-border space-y-3">
        <Button
          asChild
          size="lg"
          disabled={items.length === 0}
          className="w-full gap-2 text-base font-medium bg-primary text-primary-foreground shadow-xs"
        >
          <a href={whatsAppCheckoutUrl} target="_blank" rel="noopener noreferrer">
            <RiWhatsappLine className="size-5" />
            <span>Lanjutkan Pesanan via WhatsApp</span>
          </a>
        </Button>

        <Button asChild variant="outline" size="lg" className="w-full">
          <Link to="/products">Lanjut Belanja</Link>
        </Button>
      </div>

      <div className="pt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground text-center">
        <RiShieldCheckLine className="size-4 text-primary shrink-0" />
        <span>Dukungan Langsung Pengrajin & Konsultasi Gratis</span>
      </div>
    </div>
  );
}

