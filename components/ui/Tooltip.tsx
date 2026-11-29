"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";
import { placementClasses, type Placement } from "./use-dismiss";

export interface TooltipProps {
  content: ReactNode;
  /** Elemento enfocable que dispara el tooltip */
  children: ReactElement<Record<string, unknown>>;
  placement?: Extract<Placement, "top" | "bottom" | "left" | "right">;
  /** Retardo en ms antes de mostrar */
  delay?: number;
  className?: string;
}

/** Etiqueta breve que aparece en hover/foco. Se asocia con aria-describedby. */
export function Tooltip({ content, children, placement = "top", delay = 150, className }: Readonly<TooltipProps>) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = isValidElement(children)
    ? cloneElement(children, { "aria-describedby": open ? id : undefined })
    : children;

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {trigger}
      {open && (
        <span
          id={id}
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-50 w-max max-w-64 rounded-lg bg-inverse-surface px-2.5 py-1.5 text-label-sm text-inverse-on-surface shadow-level-2 animate-fade-in",
            placementClasses[placement],
            className,
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
