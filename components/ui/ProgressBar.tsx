import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type ProgressTone = "primary" | "secondary" | "accent" | "error" | "auto";

const toneClasses: Record<Exclude<ProgressTone, "auto">, string> = {
  primary: "bg-primary-container",
  secondary: "bg-secondary",
  accent: "bg-on-tertiary-container",
  error: "bg-error",
};

const textToneClasses: Record<Exclude<ProgressTone, "auto">, string> = {
  primary: "text-primary-container",
  secondary: "text-secondary",
  accent: "text-on-tertiary-container",
  error: "text-error",
};

export interface ProgressBarProps {
  value?: number;
  max?: number;
  /** "auto" colorea según porcentaje: <34% error · <67% acento · resto secundario (medidor de fuerza) */
  tone?: ProgressTone;
  size?: "xs" | "sm" | "md";
  /** Divide la barra en N segmentos (ej. 3 para el medidor de contraseña) */
  segments?: number;
  label?: ReactNode;
  /** Texto a la derecha de la etiqueta; `true` muestra el porcentaje */
  valueLabel?: ReactNode | true;
  /** Animación indeterminada (ignora value) */
  indeterminate?: boolean;
  className?: string;
}

const sizeClasses = { xs: "h-1", sm: "h-1.5", md: "h-2.5" };

function resolveTone(tone: ProgressTone, pct: number): Exclude<ProgressTone, "auto"> {
  if (tone !== "auto") return tone;
  if (pct < 34) return "error";
  if (pct < 67) return "accent";
  return "secondary";
}

export function ProgressBar({
  value = 0,
  max = 100,
  tone = "secondary",
  size = "sm",
  segments,
  label,
  valueLabel,
  indeterminate = false,
  className,
}: Readonly<ProgressBarProps>) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const resolved = resolveTone(tone, pct);
  const fill = toneClasses[resolved];
  const textTone = textToneClasses[resolved];

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between gap-2">
          {label && <span className="text-label-sm text-on-surface">{label}</span>}
          {valueLabel && (
            <span className={cn("text-label-sm", tone === "auto" ? textTone : "text-on-surface-variant")}>
              {valueLabel === true ? `${Math.round(pct)}%` : valueLabel}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        aria-label={typeof label === "string" ? label : undefined}
        className={cn("relative flex w-full gap-1 overflow-hidden rounded-full", sizeClasses[size], !segments && "bg-surface-container-highest")}
      >
        {indeterminate ? (
          <div className={cn("absolute inset-y-0 w-2/5 rounded-full animate-progress-indeterminate", fill)} />
        ) : segments ? (
          Array.from({ length: segments }, (_, i) => {
            const filled = pct >= ((i + 1) / segments) * 100 - 0.001;
            return (
              <div
                key={i}
                className={cn(
                  "h-full flex-1 rounded-full transition-colors duration-300",
                  filled ? fill : "bg-surface-container-highest",
                )}
              />
            );
          })
        ) : (
          <div
            className={cn("h-full rounded-full transition-[width] duration-300 ease-emphasized", fill)}
            style={{ width: `${pct}%` }}
          />
        )}
      </div>
    </div>
  );
}
