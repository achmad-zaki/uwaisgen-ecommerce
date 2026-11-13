import { Link, useLocation } from "react-router";
import logoImg from "~/assets/logo.webp";
import {
  RiCloseLine,
  RiWhatsappLine,
  RiInstagramLine,
  RiArrowRightSLine,
} from "@remixicon/react";
import { siteConfig } from "~/config/site";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "~/components/ui/sheet";

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenuDrawer({ isOpen, onClose }: MobileMenuDrawerProps) {
  const location = useLocation();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="left" className="w-[85vw] max-w-xs p-0 flex flex-col justify-between">
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center justify-between">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2.5 tracking-wider font-serif"
            >
              <img
                src={logoImg}
                alt="UwaisGen"
                className="size-8 object-contain"
              />
              <span className="text-xl font-semibold tracking-wide text-primary-900">
                UWAISGEN
              </span>
            </Link>
          </div>

          {/* Main Navigation */}
          <div className="px-6 py-4 flex flex-col space-y-1">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mb-2">
              Menu
            </span>
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  <RiArrowRightSLine className="size-4 text-muted-foreground/60" />
                </Link>
              );
            })}
          </div>

          {/* Category Quick Links */}
          <div className="px-6 py-4 border-t border-border flex flex-col space-y-2">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">
              Kategori Produk
            </span>
            {siteConfig.categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.href}
                onClick={onClose}
                className="py-1.5 text-sm text-foreground/80 hover:text-primary transition-colors flex items-center justify-between"
              >
                <span>{cat.name}</span>
                <span className="text-xs text-muted-foreground font-serif italic">Lihat</span>
              </Link>
            ))}
          </div>

          {/* WhatsApp CTA & Footer Contact */}
          <div className="mt-auto p-6 border-t border-border bg-secondary/50">
            <a
              href={getGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-600 transition-colors shadow-xs"
            >
              <RiWhatsappLine className="size-5" />
              <span>Chat via WhatsApp</span>
            </a>

            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{siteConfig.location}</span>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <RiInstagramLine className="size-4" />
                <span>{siteConfig.instagram.handle}</span>
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

