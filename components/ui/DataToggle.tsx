"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface DataToggleOption<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: string;
  /** Sólo variante "card" */
  description?: ReactNode;
  disabled?: boolean;
}

export interface DataToggleProps<T extends string = string> {
  options: DataToggleOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  /**
   * - segmented: control segmentado en cápsula (ej. selector de modo demo)
   * - card: tarjetas seleccionables con ícono y descripción (ej. "Soy Cliente / Soy Especialista")
   */
  variant?: "segmented" | "card";
  /** Color del estado activo */
  tone?: "primary" | "secondary";
  size?: "sm" | "md";
  fullWidth?: boolean;
  "aria-label"?: string;
  name?: string;
  className?: string;
}

/** Selección exclusiva entre varias opciones (radio group accesible). */
export function DataToggle<T extends string = string>({
  options,
  value: controlled,
  defaultValue,
  onValueChange,
  variant = "segmented",
  tone = "primary",
  size = "md",
  fullWidth = false,
  name,
  className,
  ...aria
}: DataToggleProps<T>) {
  const [internal, setInternal] = useState<T | undefined>(defaultValue ?? options[0]?.value);
  const value = controlled ?? internal;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (v: T) => {
    if (controlled === undefined) setInternal(v);
    onValueChange?.(v);
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    const next = enabled[(pos + dir + enabled.length) % enabled.length];
    select(options[next].value);
    refs.current[next]?.focus();
  };

  const activeTone =
    tone === "primary" ? "bg-primary-container text-on-primary" : "bg-secondary text-on-secondary";

  if (variant === "card") {
    return (
      <div role="radiogroup" className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2", className)} {...aria}>
        {options.map((opt, i) => {
          const checked = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              name={name}
              aria-checked={checked}
              tabIndex={checked || (!value && i === 0) ? 0 : -1}
              disabled={opt.disabled}
              onClick={() => select(opt.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "relative flex rounded-2xl bg-surface-container-lowest text-left transition-all duration-200",
                size === "sm" ? "items-center gap-3 px-3.5 py-3" : "items-start gap-3.5 p-4",
                "focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50",
                checked ? "shadow-level-2 ring-2 ring-primary-container/15" : "opacity-75 shadow-level-1 hover:opacity-100",
              )}
            >
              {opt.icon && (
                <span
                  className={cn(
                    "flex shrink-0 items-center justify-center rounded-xl transition-colors",
                    size === "sm" ? "h-9 w-9" : "h-10 w-10",
                    checked ? activeTone : "bg-surface-container text-on-surface-variant",
                  )}
                >
                  <Icon name={opt.icon} size="md" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className={cn("font-bold text-on-surface", size === "sm" ? "text-label-md" : "text-title-md")}>
                    {opt.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full transition-colors",
                      checked ? (tone === "primary" ? "bg-primary-container" : "bg-secondary") : "bg-surface-container",
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", checked ? "bg-white" : "bg-transparent")} />
                  </span>
                </span>
                {opt.description && (
                  <span
                    className={cn(
                      "block text-on-surface-variant",
                      size === "sm" ? "mt-0.5 truncate text-label-sm font-normal" : "mt-1 text-body-sm leading-snug",
                    )}
                  >
                    {opt.description}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-surface-container-high p-1",
        fullWidth && "flex w-full",
        className,
      )}
      {...aria}
    >
      {options.map((opt, i) => {
        const checked = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            name={name}
            aria-checked={checked}
            tabIndex={checked || (!value && i === 0) ? 0 : -1}
            disabled={opt.disabled}
            onClick={() => select(opt.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all",
              "focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50",
              size === "sm" ? "h-7 px-3 text-label-sm" : "h-9 px-4 text-label-md",
              fullWidth && "flex-1",
              checked
                ? cn(activeTone, "shadow-sm")
                : "bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container",
            )}
          >
            {opt.icon && <Icon name={opt.icon} size="sm" />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
