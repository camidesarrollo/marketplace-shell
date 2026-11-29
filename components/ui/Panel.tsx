import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type PanelVariant = "surface" | "muted" | "brand" | "glass" | "outline";

const variantClasses: Record<PanelVariant, string> = {
  surface: "bg-surface-container-lowest shadow-level-1",
  muted: "bg-surface-container-low",
  brand: "bg-primary-container text-on-primary",
  glass: "bg-surface-container-highest/10 backdrop-blur-md text-on-primary shadow-2xl",
  outline: "border border-outline-variant/60 bg-transparent",
};

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: PanelVariant;
  title?: ReactNode;
  description?: ReactNode;
  icon?: string;
  /** Acciones en la cabecera (derecha) */
  actions?: ReactNode;
  footer?: ReactNode;
  padding?: "sm" | "md" | "lg";
  /** Destellos decorativos (variante brand) */
  glow?: boolean;
}

const paddingClasses = { sm: "p-4", md: "p-6", lg: "p-6 sm:p-10" };

/** Panel de contenido / gestión con cabecera, cuerpo y pie. */
export function Panel({
  variant = "surface",
  title,
  description,
  icon,
  actions,
  footer,
  padding = "md",
  glow,
  className,
  children,
  ...rest
}: Readonly<PanelProps>) {
  const dark = variant === "brand" || variant === "glass";
  const hasHeader = title || description || actions || icon;
  return (
    <section
      className={cn("relative overflow-hidden rounded-2xl", variantClasses[variant], paddingClasses[padding], className)}
      {...rest}
    >
      {glow && variant === "brand" && (
        <>
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-secondary-container/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-on-tertiary-container/10 blur-3xl" />
        </>
      )}
      <div className="relative z-10">
        {hasHeader && (
          <header className="mb-5 flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              {icon && (
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    dark ? "bg-white/10 text-secondary-fixed" : "bg-primary-container text-on-primary",
                  )}
                >
                  <Icon name={icon} size="md" />
                </span>
              )}
              <div className="min-w-0">
                {title && (
                  <h3 className={cn("text-title-md font-bold", dark ? "text-white" : "text-on-surface")}>{title}</h3>
                )}
                {description && (
                  <p className={cn("mt-0.5 text-body-sm", dark ? "text-on-primary-container" : "text-on-surface-variant")}>
                    {description}
                  </p>
                )}
              </div>
            </div>
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
          </header>
        )}
        {children}
        {footer && (
          <footer
            className={cn(
              "mt-6 flex flex-wrap items-center gap-3 border-t pt-4",
              dark ? "border-white/10" : "border-surface-container-highest",
            )}
          >
            {footer}
          </footer>
        )}
      </div>
    </section>
  );
}
