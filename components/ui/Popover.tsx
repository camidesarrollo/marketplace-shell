"use client";

import { useCallback, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";
import { placementClasses, useDismiss, type Placement } from "./use-dismiss";

export interface PopoverProps {
  /** Contenido del disparador (se envuelve en un <button>) */
  trigger: ReactNode;
  /** Clases del botón disparador */
  triggerClassName?: string;
  /** Etiqueta accesible del disparador si sólo contiene un ícono */
  triggerLabel?: string;
  title?: ReactNode;
  children: ReactNode;
  placement?: Placement;
  /** Modo controlado */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showClose?: boolean;
  className?: string;
}

/** Panel flotante con contenido enriquecido, abierto al hacer clic. */
export function Popover({
  trigger,
  triggerClassName,
  triggerLabel,
  title,
  children,
  placement = "bottom",
  open: controlled,
  onOpenChange,
  showClose = false,
  className,
}: Readonly<PopoverProps>) {
  const [internal, setInternal] = useState(false);
  const open = controlled ?? internal;
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const refs = useMemo(() => [rootRef], []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlled === undefined) setInternal(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );
  const dismiss = useCallback(() => setOpen(false), [setOpen]);
  useDismiss(open, refs, dismiss);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-popover`}
        aria-haspopup="dialog"
        aria-label={triggerLabel}
        onClick={() => setOpen(!open)}
        className={cn("inline-flex items-center rounded-full focus-visible:outline-none focus-visible:shadow-focus", triggerClassName)}
      >
        {trigger}
      </button>
      {open && (
        <div
          id={`${id}-popover`}
          role="dialog"
          aria-labelledby={title ? `${id}-title` : undefined}
          className={cn(
            "absolute z-50 w-72 max-w-[calc(100vw-2rem)] rounded-2xl bg-surface-container-lowest p-4 text-body-sm text-on-surface-variant shadow-level-3 animate-pop-in",
            placementClasses[placement],
            className,
          )}
        >
          {(title || showClose) && (
            <div className="mb-2 flex items-start justify-between gap-3">
              {title && (
                <h4 id={`${id}-title`} className="text-label-md font-bold text-on-surface">
                  {title}
                </h4>
              )}
              {showClose && (
                <button
                  type="button"
                  aria-label="Cerrar"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="-mr-1 -mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
                >
                  <Icon name="close" size="sm" />
                </button>
              )}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
