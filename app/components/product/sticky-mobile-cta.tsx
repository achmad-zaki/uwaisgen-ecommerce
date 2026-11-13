import { RiShoppingBag3Line, RiWhatsappLine } from "@remixicon/react";
import { formatIDR } from "~/lib/format";
import { Button } from "~/components/ui/button";

interface StickyMobileCTAProps {
  price: number;
  onAddToCart: () => void;
  whatsAppOrderUrl: string;
  isAvailable: boolean;
}

export function StickyMobileCTA({
  price,
  onAddToCart,
  whatsAppOrderUrl,
  isAvailable,
}: StickyMobileCTAProps) {
  return (
    <div className="fixed bottom-16 left-0 right-0 z-30 lg:hidden border-t border-border bg-background/95 backdrop-blur-md px-4 py-3 shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Price
          </span>
          <span className="text-base font-semibold text-foreground">
            {formatIDR(price)}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end">
          {isAvailable ? (
            <>
              <Button
                variant="outline"
                size="default"
                onClick={onAddToCart}
                className="gap-1.5 px-3 min-w-[100px] text-xs font-medium"
              >
                <RiShoppingBag3Line className="size-4" />
                <span>Add</span>
              </Button>

              <Button
                asChild
                size="default"
                className="gap-1.5 px-4 min-w-[120px] text-xs font-medium bg-primary text-primary-foreground"
              >
                <a href={whatsAppOrderUrl} target="_blank" rel="noopener noreferrer">
                  <RiWhatsappLine className="size-4" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </>
          ) : (
            <Button disabled size="default" className="w-full text-xs">
              Sold Out
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

