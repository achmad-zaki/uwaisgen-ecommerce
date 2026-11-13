import * as React from "react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  align?: "left" | "center";
  cta?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  align = "center",
  cta,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-12",
        align === "center"
          ? "text-center max-w-2xl mx-auto"
          : "flex flex-col md:flex-row md:items-end md:justify-between gap-4",
        className
      )}
    >
      <div className={align === "left" ? "max-w-xl" : ""}>
        {eyebrow && (
          <span className="block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2 font-sans">
            {eyebrow}
          </span>
        )}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {cta && align === "left" && (
        <div className="shrink-0 pt-2 md:pt-0">
          <Link
            to={cta.href}
            className="group inline-flex items-center text-sm font-medium text-primary hover:text-primary-600 transition-colors"
          >
            <span>{cta.label}</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 ml-1.5">
              &rarr;
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}

