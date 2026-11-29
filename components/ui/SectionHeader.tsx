import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface SectionHeaderProps {
  /** Píldora superior (ej. "Crea tu cuenta gratis") */
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Botones / enlaces a la derecha (o debajo en mobile) */
  actions?: ReactNode;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
  /** Sobre fondos oscuros (panel de marca) */
  inverse?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

const titleSize = {
  sm: "text-headline-sm",
  md: "text-headline-lg-mobile sm:text-headline-lg font-bold",
  lg: "text-headline-lg sm:text-display-sm font-extrabold",
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
  size = "lg",
  inverse = false,
  as: Heading = "h2",
  className,
}: Readonly<SectionHeaderProps>) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        "flex flex-col gap-4",
        !centered && actions && "sm:flex-row sm:items-end sm:justify-between",
        centered && "items-center text-center",
        className,
      )}
    >
      <div className={cn("min-w-0", centered ? "max-w-2xl" : "max-w-3xl")}>
        {eyebrow && (
          <span
            className={cn(
              "mb-3 inline-block rounded-full px-3 py-1 text-label-sm font-bold uppercase tracking-widest",
              inverse ? "bg-white/10 text-on-primary-container" : "bg-secondary-container/30 text-secondary",
            )}
          >
            {eyebrow}
          </span>
        )}
        <Heading className={cn("tracking-tight", titleSize[size], inverse ? "text-white" : "text-on-surface")}>
          {title}
        </Heading>
        {description && (
          <p className={cn("mt-2 text-body-md", inverse ? "text-on-primary-container" : "text-on-surface-variant")}>
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
