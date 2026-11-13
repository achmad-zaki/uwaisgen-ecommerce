import { Link } from "react-router";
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
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-wider text-primary-900">
                UWAISGEN
              </span>
              <span className="block font-sans text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Bali · Heritage
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Handcrafted handmade bags and wallets celebrating traditional Balinese Endek woven fabric, natural jute, and genuine leather.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
              <RiMapPinLine className="size-4 text-primary shrink-0" />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Col 2: Shop Categories */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              Collections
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
                  View All Products &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Brand & Heritage */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              About UwaisGen
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/our-craft"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Our Craft & Materials
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Our Story & Artisans
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: WhatsApp Orders & Social */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-foreground">
              Direct Orders
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All orders and custom inquiries are handled personally through our official WhatsApp business channel.
            </p>
            <div>
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-600 transition-colors shadow-xs"
              >
                <RiWhatsappLine className="size-5" />
                <span>Order via WhatsApp</span>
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
                <span>Follow {siteConfig.instagram.handle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {currentYear} {siteConfig.name}. Crafted in Bali. All rights reserved.</p>
          <div className="flex items-center gap-1 text-muted-foreground/80">
            <span>Handmade with</span>
            <RiHeartLine className="size-3.5 text-primary" />
            <span>by Balinese Artisans</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

