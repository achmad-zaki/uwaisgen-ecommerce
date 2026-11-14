import { Link } from "react-router";
import logoImg from "~/assets/logo.webp";
import {
  RiWhatsappLine,
  RiInstagramLine,
  RiMapPinLine,
  RiHeartLine,
} from "@remixicon/react";
import { siteConfig } from "~/config/site";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import { whatsappConfig } from "~/config/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/40 pt-16 pb-24 lg:pb-16 text-foreground">
      <div className="container-uwais">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group transition-opacity hover:opacity-90">
              <img
                src={logoImg}
                alt="UwaisGen"
                className="size-9 object-contain"
              />
              <span className="font-serif text-2xl font-semibold tracking-wider text-primary-900 group-hover:text-primary transition-colors">
                UWAISGEN
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tas dan dompet handmade yang merayakan keindahan tenun ikat Endek tradisional Bali, serat goni alami, dan kulit sapi asli.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
              <RiMapPinLine className="size-4 text-primary shrink-0" />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Col 2: Shop Categories */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              Koleksi
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={cat.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-primary hover:underline font-medium inline-flex items-center gap-1 text-xs uppercase tracking-wider"
                >
                  Lihat Semua Produk &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Brand & Heritage */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              Tentang UwaisGen
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/our-craft"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Keahlian & Material Kami
                </Link>
              </li>
              <li>
                <Link
                  to="/testimony"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Testimoni & Dokumentasi
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Kisah & Pengrajin Kami
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Kontak & Lokasi
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Wishlist Tersimpan
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Keranjang Belanja
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: WhatsApp Orders & Social */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              Pemesanan Langsung
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Seluruh pesanan dan konsultasi dilayani langsung oleh tim kami melalui WhatsApp resmi UwaisGen.
            </p>
            <div>
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-600 transition-colors shadow-xs"
              >
                <RiWhatsappLine className="size-5" />
                <span>Pesan via WhatsApp</span>
              </a>
              <span className="block text-[11px] text-muted-foreground mt-1.5 text-center">
                {whatsappConfig.displayPhoneNumber}
              </span>
            </div>

            <div className="pt-2">
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <RiInstagramLine className="size-5" />
                <span>Ikuti {siteConfig.instagram.handle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {currentYear} {siteConfig.name}. Karya dari Bali. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-1 text-muted-foreground/80">
            <span>Dibuat dengan penuh</span>
            <RiHeartLine className="size-3.5 text-primary" />
            <span>oleh Pengrajin Bali</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

