import { Badge } from "~/components/ui/badge";
import type { ProductBadgeType } from "~/types/product";

interface ProductBadgeProps {
  badge?: ProductBadgeType;
  isAvailable?: boolean;
  className?: string;
}

export function ProductBadge({
  badge,
  isAvailable = true,
  className,
}: ProductBadgeProps) {
  if (!isAvailable) {
    return (
      <Badge variant="soldout" className={className}>
        Sold Out
      </Badge>
    );
  }

  if (!badge) return null;

  switch (badge) {
    case "bestseller":
      return (
        <Badge variant="tan" className={className}>
          Best Seller
        </Badge>
      );
    case "new":
      return (
        <Badge variant="teal" className={className}>
          New Arrival
        </Badge>
      );
    case "limited":
      return (
        <Badge variant="tan" className={className}>
          Limited Edition
        </Badge>
      );
    default:
      return null;
  }
}

