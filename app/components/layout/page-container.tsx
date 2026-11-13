import * as React from "react";
import { cn } from "~/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

export function PageContainer({
  as: Component = "div",
  className,
  children,
  ...props
}: PageContainerProps) {
  return (
    <Component className={cn("container-uwais", className)} {...props}>
      {children}
    </Component>
  );
}

