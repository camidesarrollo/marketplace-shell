"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface TabItem {
  id: string;
  label: ReactNode;
  icon?: string;
  /** Contador opcional junto a la etiqueta */
  count?: number;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** pill: cápsulas · underline: subrayado · card: pestañas sobre tarjeta */
  variant?: "pill" | "underline";
  fullWidth?: boolean;
  /** Clases del panel de contenido */
  panelClassName?: string;
  className?: string;
}

export function Tabs({
  items,
  value: controlled,
  defaultValue,
  onValueChange,
  variant = "pill",
  fullWidth = false,
  panelClassName,
  className,
}: Readonly<TabsProps>) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue ?? items.find((i) => !i.disabled)?.id);
  const active = controlled ?? internal;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    if (controlled === undefined) setInternal(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const enabled = items.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    let next: number | undefined;
    if (e.key === "ArrowRight") next = enabled[(pos + 1) % enabled.length];
    else if (e.key === "ArrowLeft") next = enabled[(pos - 1 + enabled.length) % enabled.length];
    else if (e.key === "Home") next = enabled[0];
    else if (e.key === "End") next = enabled[enabled.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    select(items[next].id);
    refs.current[next]?.focus();
  };

  const pill = variant === "pill";

  return (
    <div className={className}>
      <div
        role="tablist"
        className={cn(
          "scrollbar-none flex overflow-x-auto",
          pill ? "w-fit max-w-full gap-1 rounded-full bg-surface-container-high p-1" : "gap-6 border-b border-surface-container-highest",
          fullWidth && "w-full",
        )}
      >
        {items.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-label-md font-semibold transition-all",
                "focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-40",
                fullWidth && "flex-1",
                pill
                  ? cn(
                      "h-9 rounded-full px-4",
                      selected
                        ? "bg-primary-container text-on-primary shadow-sm"
                        : "text-on-surface-variant hover:bg-surface-container-lowest/70",
                    )
                  : cn(
                      "-mb-px h-11 border-b-2 px-1",
                      selected
                        ? "border-primary-container text-primary-container"
                        : "border-transparent text-on-surface-variant hover:text-on-surface",
                    ),
              )}
            >
              {tab.icon && <Icon name={tab.icon} size="sm" filled={selected} />}
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "min-w-5 rounded-full px-1.5 text-center text-label-sm",
                    selected && pill ? "bg-white/20" : "bg-surface-container text-on-surface-variant",
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {items.map((tab) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={tab.id !== active}
          tabIndex={0}
          className={cn("mt-6 focus-visible:outline-none animate-fade-in", panelClassName)}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
