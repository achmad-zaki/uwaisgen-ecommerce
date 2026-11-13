import * as React from "react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  onActionClick?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionText = "Explore Collection",
  actionHref = "/products",
  onActionClick,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-4 text-center max-w-md mx-auto",
        className
      )}
    >
      <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary mb-5 shadow-xs">
        {icon}
      </div>

      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground tracking-tight mb-2">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
        {description}
      </p>

      {onActionClick ? (
        <Button onClick={onActionClick} size="lg">
          {actionText}
        </Button>
      ) : (
        <Button asChild size="lg">
          <Link to={actionHref}>{actionText}</Link>
        </Button>
      )}
    </div>
  );
}

