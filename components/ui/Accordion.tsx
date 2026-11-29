"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  /** Material Symbol a la izquierda del título */
  icon?: string;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** "single": sólo un panel abierto a la vez; "multiple": varios */
  type?: "single" | "multiple";
  defaultOpen?: string[];
  /** Modo controlado */
  open?: string[];
  onOpenChange?: (open: string[]) => void;
  variant?: "cards" | "divided";
  className?: string;
}

export function Accordion({
  items,
  type = "single",
  defaultOpen = [],
  open: controlled,
  onOpenChange,
  variant = "cards",
  className,
}: Readonly<AccordionProps>) {
  const baseId = useId();
  const [internal, setInternal] = useState<string[]>(defaultOpen);
  const open = controlled ?? internal;

  const toggle = (id: string) => {
    const isOpen = open.includes(id);
    let next: string[];
    if (type === "single") next = isOpen ? [] : [id];
    else next = isOpen ? open.filter((x) => x !== id) : [...open, id];
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  return (
    <div
      className={cn(
        variant === "cards" ? "space-y-3" : "divide-y divide-surface-container-highest rounded-2xl bg-surface-container-lowest shadow-level-1",
        className,
      )}
    >
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div
            key={item.id}
            className={cn(
              variant === "cards" && "overflow-hidden rounded-2xl bg-surface-container-lowest shadow-level-1 transition-shadow",
              variant === "cards" && isOpen && "shadow-level-2",
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-5 py-4 text-left transition-colors",
                  "hover:bg-surface-container-low focus-visible:outline-none focus-visible:bg-surface-container-low",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                )}
              >
                {item.icon && (
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isOpen ? "bg-primary-container text-on-primary" : "bg-surface-container text-on-surface-variant",
                    )}
                  >
                    <Icon name={item.icon} size="md" />
                  </span>
                )}
                <span className="flex-1 text-title-md font-bold text-on-surface">{item.title}</span>
                <Icon
                  name="expand_more"
                  size="lg"
                  className={cn("text-on-surface-variant transition-transform duration-200", isOpen && "rotate-180")}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-emphasized",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className={cn("px-5 pb-5 text-body-md text-on-surface-variant", item.icon && "pl-17")}>
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
