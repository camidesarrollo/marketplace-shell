import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export type StatusDotStatus = "online" | "busy" | "away" | "offline" | "error" | "info";

const colorClasses: Record<StatusDotStatus, string> = {
  online: "bg-secondary",
  busy: "bg-tertiary-fixed-dim",
  away: "bg-accent",
  offline: "bg-outline-variant",
  error: "bg-error",
  info: "bg-primary-container",
};

const defaultLabels: Record<StatusDotStatus, string> = {
  online: "Disponible",
  busy: "Ocupado",
  away: "Ausente",
  offline: "Desconectado",
  error: "Con problemas",
  info: "Información",
};

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  status?: StatusDotStatus;
  /** Texto visible junto al punto. Si se omite, el estado sólo se anuncia a lectores de pantalla */
  label?: string;
  pulse?: boolean;
  size?: "sm" | "md" | "lg";
  /** Añade un anillo blanco (para superponer sobre avatares) */
  ring?: boolean;
}

const sizeClasses = { sm: "h-1.5 w-1.5", md: "h-2 w-2", lg: "h-3 w-3" };

export function StatusDot({
  status = "online",
  label,
  pulse = false,
  size = "md",
  ring = false,
  className,
  ...rest
}: Readonly<StatusDotProps>) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)} {...rest}>
      <span className={cn("relative inline-flex", sizeClasses[size])} aria-hidden="true">
        {pulse && (
          <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60", colorClasses[status])} />
        )}
        <span
          className={cn(
            "relative inline-flex rounded-full",
            sizeClasses[size],
            colorClasses[status],
            ring && "ring-2 ring-white",
          )}
        />
      </span>
      {label ? (
        <span className="text-label-sm text-on-surface-variant">{label}</span>
      ) : (
        <span className="sr-only">{defaultLabels[status]}</span>
      )}
    </span>
  );
}
