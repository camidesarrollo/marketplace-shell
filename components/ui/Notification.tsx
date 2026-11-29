"use client";

import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type NotificationTone = "info" | "success" | "warning" | "error" | "neutral";

const toneIcon: Record<NotificationTone, { name: string; box: string }> = {
  info: { name: "notifications", box: "bg-primary-fixed/60 text-primary-container" },
  success: { name: "check_circle", box: "bg-secondary-container/50 text-secondary" },
  warning: { name: "schedule", box: "bg-tertiary-fixed text-tertiary-container" },
  error: { name: "error", box: "bg-error-container text-error" },
  neutral: { name: "chat", box: "bg-surface-container text-on-surface-variant" },
};

export interface NotificationProps {
  title: ReactNode;
  message?: ReactNode;
  /** Fecha relativa (ej. "Hace 5 min") */
  time?: ReactNode;
  tone?: NotificationTone;
  /** Material Symbol personalizado */
  icon?: string;
  /** Avatar en lugar de ícono */
  avatar?: { src: string; alt: string };
  unread?: boolean;
  actions?: ReactNode;
  /** Hace toda la notificación clicable (abre el detalle) */
  onClick?: () => void;
  onDismiss?: () => void;
  className?: string;
}

/** Elemento de centro de notificaciones (bandeja / listado). */
export function Notification({
  title,
  message,
  time,
  tone = "info",
  icon,
  avatar,
  unread = false,
  actions,
  onClick,
  onDismiss,
  className,
}: Readonly<NotificationProps>) {
  const t = toneIcon[tone];
  return (
    <div
      className={cn(
        "group relative flex items-start gap-3 rounded-2xl p-4 transition-colors",
        unread ? "bg-surface-container-low" : "bg-surface-container-lowest",
        onClick && "hover:bg-surface-container",
        className,
      )}
    >
      {onClick && (
        <button
          type="button"
          onClick={onClick}
          className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:shadow-focus"
        >
          <span className="sr-only">Abrir notificación</span>
        </button>
      )}
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar.src} alt={avatar.alt} className="h-10 w-10 shrink-0 rounded-full object-cover shadow-sm" />
      ) : (
        <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", t.box)}>
          <Icon name={icon ?? t.name} size="md" filled />
        </span>
      )}
      <div className="pointer-events-none min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className={cn("text-label-md text-on-surface", unread && "font-bold")}>{title}</p>
          {time && <span className="shrink-0 text-label-sm font-normal text-outline">{time}</span>}
        </div>
        {message && <p className="mt-0.5 text-body-sm text-on-surface-variant">{message}</p>}
        {actions && <div className="pointer-events-auto relative z-10 mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {unread && (
        <span className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-accent">
          <span className="sr-only">No leída</span>
        </span>
      )}
      {onDismiss && (
        <button
          type="button"
          aria-label="Descartar notificación"
          onClick={onDismiss}
          className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-surface-container-lowest text-on-surface-variant opacity-0 shadow-level-1 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Icon name="close" size="xs" />
        </button>
      )}
    </div>
  );
}
