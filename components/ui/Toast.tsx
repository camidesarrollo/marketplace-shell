"use client";

import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type ToastTone = "info" | "success" | "warning" | "error" | "neutral";

const toneConfig: Record<ToastTone, { icon: string; iconClass: string; bar: string }> = {
  info: { icon: "info", iconClass: "text-inverse-primary", bar: "bg-inverse-primary" },
  success: { icon: "check_circle", iconClass: "text-secondary-fixed-dim", bar: "bg-secondary-fixed-dim" },
  warning: { icon: "warning", iconClass: "text-tertiary-fixed-dim", bar: "bg-tertiary-fixed-dim" },
  error: { icon: "error", iconClass: "text-[#ffb4ab]", bar: "bg-[#ffb4ab]" },
  neutral: { icon: "notifications", iconClass: "text-inverse-on-surface", bar: "bg-inverse-on-surface" },
};

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastProps {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  icon?: string;
  action?: ToastAction;
  onClose?: () => void;
  /** Duración en ms para la barra de progreso (0 = sin barra) */
  duration?: number;
  /** Pausa la animación de la barra */
  paused?: boolean;
  className?: string;
}

/** Mensaje breve y flotante. Para mostrarlo usa `useToast()` de toast-context. */
export function Toast({
  title,
  description,
  tone = "neutral",
  icon,
  action,
  onClose,
  duration = 0,
  paused = false,
  className,
}: Readonly<ToastProps>) {
  const t = toneConfig[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={cn(
        "pointer-events-auto relative flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-2xl bg-inverse-surface p-4 pr-3 text-inverse-on-surface shadow-level-3 animate-toast-in",
        className,
      )}
    >
      <Icon name={icon ?? t.icon} size="lg" filled className={t.iconClass} />
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-label-md font-bold">{title}</p>
        {description && <p className="mt-0.5 text-body-sm text-inverse-on-surface/80">{description}</p>}
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-2 rounded-full text-label-md font-bold text-inverse-primary hover:underline focus-visible:outline-none focus-visible:shadow-focus"
          >
            {action.label}
          </button>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar notificación"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-inverse-on-surface/70 transition-colors hover:bg-white/10 hover:text-inverse-on-surface"
        >
          <Icon name="close" size="sm" />
        </button>
      )}
      {duration > 0 && (
        <span
          aria-hidden="true"
          className={cn("absolute bottom-0 left-0 h-0.5 w-full origin-left", t.bar)}
          style={{
            animation: `toast-progress ${duration}ms linear forwards`,
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      )}
    </div>
  );
}
