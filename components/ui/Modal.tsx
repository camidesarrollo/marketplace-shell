"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-[calc(100vw-2rem)] h-[calc(100dvh-2rem)]",
};

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Ícono destacado sobre el título (ej. "check_circle" para confirmaciones) */
  icon?: string;
  iconTone?: "primary" | "secondary" | "error" | "accent";
  children?: ReactNode;
  /** Botones del pie */
  footer?: ReactNode;
  size?: ModalSize;
  /** Centra cabecera y pie (estilo tarjeta de éxito) */
  centered?: boolean;
  /** Cierra al hacer clic en el fondo (por defecto true) */
  dismissible?: boolean;
  className?: string;
}

const iconToneClasses = {
  primary: "bg-primary-fixed text-primary-container",
  secondary: "bg-secondary-container text-secondary",
  error: "bg-error-container text-error",
  accent: "bg-tertiary-fixed text-tertiary-container",
};

/**
 * Diálogo modal sobre <dialog> nativo (foco atrapado, Escape, top-layer).
 * Elevación nivel 3 + fondo difuminado (backdrop-filter: blur(8px)).
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  icon,
  iconTone = "secondary",
  children,
  footer,
  size = "md",
  centered = false,
  dismissible = true,
  className,
}: Readonly<ModalProps>) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      onCancel={(e) => {
        e.preventDefault();
        if (dismissible) onClose();
      }}
      onClick={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] overflow-visible bg-transparent p-0 text-on-surface",
        "backdrop:bg-inverse-surface/40 backdrop:backdrop-blur-sm",
        "open:animate-pop-in",
        sizeClasses[size],
      )}
    >
      <div
        className={cn(
          "relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-card bg-surface-container-lowest shadow-level-3",
          size === "full" && "h-full",
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:shadow-focus"
        >
          <Icon name="close" size="md" />
        </button>

        {(title || description || icon) && (
          <header className={cn("px-6 pt-6 sm:px-8 sm:pt-8", centered ? "flex flex-col items-center text-center" : "pr-14")}>
            {icon && (
              <span
                className={cn("mb-4 flex h-16 w-16 items-center justify-center rounded-full", iconToneClasses[iconTone])}
              >
                <Icon name={icon} size="xl" weight={600} />
              </span>
            )}
            {title && (
              <h2 id={titleId} className="text-headline-md font-bold text-on-surface">
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className={cn("mt-2 text-body-md text-on-surface-variant", centered && "max-w-md")}>
                {description}
              </p>
            )}
          </header>
        )}

        {children && <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">{children}</div>}

        {footer && (
          <footer
            className={cn(
              "flex flex-wrap gap-3 px-6 pb-6 sm:px-8 sm:pb-8",
              !children && "pt-6",
              centered ? "justify-center" : "justify-end",
            )}
          >
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}
