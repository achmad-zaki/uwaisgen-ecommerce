import { RiWhatsappLine } from "@remixicon/react";
import { Button, type ButtonProps } from "~/components/ui/button";
import { cn } from "~/lib/utils";

interface WhatsAppButtonProps extends Omit<ButtonProps, "asChild"> {
  href: string;
  label?: string;
  className?: string;
}

export function WhatsAppButton({
  href,
  label = "Order via WhatsApp",
  variant = "default",
  size = "lg",
  className,
  ...props
}: WhatsAppButtonProps) {
  return (
    <Button
      asChild
      variant={variant}
      size={size}
      className={cn("gap-2 shadow-xs", className)}
      {...props}
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        <RiWhatsappLine className="size-5 shrink-0" />
        <span>{label}</span>
      </a>
    </Button>
  );
}

