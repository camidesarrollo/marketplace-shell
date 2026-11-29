import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  /** Material Symbol */
  icon?: string;
  iconFilled?: boolean;
  /** Variación respecto a un período anterior, ej. "+12%" */
  delta?: ReactNode;
  trend?: "up" | "down" | "neutral";
  helper?: ReactNode;
  /**
   * - card: tarjeta de métrica (paneles de gestión)
   * - pill: cápsula flotante sobre imágenes (ej. "★ 4.9/5 | +18.000 hogares")
   * - inline: valor + etiqueta sin contenedor
   */
  variant?: "card" | "pill" | "inline";
  className?: string;
}

const trendClasses = {
  up: "bg-secondary-container/40 text-secondary",
  down: "bg-error-container text-on-error-container",
  neutral: "bg-surface-container text-on-surface-variant",
};
const trendIcon = { up: "trending_up", down: "trending_down", neutral: "trending_flat" };

export function Stat({
  label,
  value,
  icon,
  iconFilled = true,
  delta,
  trend = "neutral",
  helper,
  variant = "card",
  className,
}: Readonly<StatProps>) {
  if (variant === "pill") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-3 rounded-xl bg-primary-container/90 px-3.5 py-2 text-white shadow-lg backdrop-blur-md",
          className,
        )}
      >
        <div className="flex items-center text-tertiary-fixed-dim">
          {icon && <Icon name={icon} size="sm" filled={iconFilled} />}
          <span className="ml-1 text-label-md font-bold text-white">{value}</span>
        </div>
        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
        <span className="truncate text-label-sm text-on-primary-container">{label}</span>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <div className={cn("flex flex-col", className)}>
        <span className="text-headline-md font-bold text-primary-container">{value}</span>
        <span className="text-label-sm text-on-surface-variant">{label}</span>
      </div>
    );
  }

  return (
    <div className={cn("rounded-2xl bg-surface-container-lowest p-5 shadow-level-1", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-label-md text-on-surface-variant">{label}</span>
        {icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-fixed/50 text-primary-container">
            <Icon name={icon} size="md" filled={iconFilled} />
          </span>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        <span className="text-headline-lg font-bold tracking-tight text-on-surface">{value}</span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-label-sm",
              trendClasses[trend],
            )}
          >
            <Icon name={trendIcon[trend]} size="xs" />
            {delta}
          </span>
        )}
      </div>
      {helper && <p className="mt-1 text-body-sm text-outline">{helper}</p>}
    </div>
  );
}
