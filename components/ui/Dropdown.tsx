"use client";

import Link from "next/link";
import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";
import { placementClasses, useDismiss, type Placement } from "./use-dismiss";

export type DropdownItem =
  | {
      type?: "item";
      id: string;
      label: ReactNode;
      icon?: string;
      description?: ReactNode;
      shortcut?: string;
      href?: string;
      onSelect?: () => void;
      danger?: boolean;
      disabled?: boolean;
    }
  | { type: "divider"; id: string }
  | { type: "label"; id: string; label: ReactNode };

export interface DropdownProps {
  items: DropdownItem[];
  /** Texto del botón disparador por defecto */
  label?: ReactNode;
  /** Ícono del botón disparador por defecto */
  icon?: string;
  /** Disparador personalizado: recibe props a esparcir sobre un <button> */
  renderTrigger?: (props: {
    onClick: () => void;
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
    "aria-controls": string;
    id: string;
  }) => ReactNode;
  placement?: Placement;
  /** Ancho mínimo del menú */
  menuClassName?: string;
  className?: string;
}

export function Dropdown({
  items,
  label = "Opciones",
  icon,
  renderTrigger,
  placement = "bottom-start",
  menuClassName,
  className,
}: Readonly<DropdownProps>) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const focusTrigger = () => document.getElementById(`${id}-trigger`)?.focus();
  const refs = useMemo(() => [rootRef], []);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, refs, close);

  /** Items enfocables del menú, consultados en el DOM (sin refs durante el render). */
  const menuItems = () =>
    Array.from(
      document
        .getElementById(`${id}-menu`)
        ?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled]):not([aria-disabled="true"])') ?? [],
    );

  const focusAt = (index: number) => {
    const list = menuItems();
    if (!list.length) return;
    list[(index + list.length) % list.length].focus();
  };

  const openMenu = (focus: "first" | "last" = "first") => {
    setOpen(true);
    requestAnimationFrame(() => focusAt(focus === "first" ? 0 : -1));
  };

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMenu("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openMenu("last");
    }
  };

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const pos = menuItems().indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusAt(pos + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusAt(pos - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusAt(-1);
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key === "Escape") {
      focusTrigger();
    }
  };

  const triggerProps = {
    onClick: () => (open ? setOpen(false) : openMenu()),
    onKeyDown: onTriggerKeyDown,
    "aria-haspopup": "menu" as const,
    "aria-expanded": open,
    "aria-controls": `${id}-menu`,
    id: `${id}-trigger`,
  };

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      {renderTrigger ? (
        renderTrigger(triggerProps)
      ) : (
        <button
          type="button"
          {...triggerProps}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-container-lowest px-4 text-label-md text-on-surface shadow-level-1 transition-all hover:shadow-level-2 focus-visible:outline-none focus-visible:shadow-focus"
        >
          {icon && <Icon name={icon} size="md" className="text-on-surface-variant" />}
          {label}
          <Icon
            name="expand_more"
            size="md"
            className={cn("text-on-surface-variant transition-transform", open && "rotate-180")}
          />
        </button>
      )}

      {open && (
        <div
          id={`${id}-menu`}
          role="menu"
          aria-labelledby={`${id}-trigger`}
          onKeyDown={onMenuKeyDown}
          className={cn(
            "absolute z-50 min-w-56 rounded-2xl bg-surface-container-lowest p-1.5 shadow-level-3 animate-pop-in",
            placementClasses[placement],
            menuClassName,
          )}
        >
          {items.map((item) => {
            if (item.type === "divider") {
              return <div key={item.id} role="separator" className="my-1.5 h-px bg-surface-container-highest" />;
            }
            if (item.type === "label") {
              return (
                <div key={item.id} className="px-3 pb-1 pt-2 text-label-sm uppercase tracking-wider text-outline">
                  {item.label}
                </div>
              );
            }
            const itemClass = cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-label-md transition-colors",
              "focus-visible:outline-none",
              item.danger
                ? "text-error hover:bg-error-container/60 focus-visible:bg-error-container/60"
                : "text-on-surface hover:bg-surface-container-low focus-visible:bg-surface-container-low",
              item.disabled && "pointer-events-none opacity-40",
            );
            const content = (
              <>
                {item.icon && (
                  <Icon name={item.icon} size="md" className={item.danger ? "text-error" : "text-on-surface-variant"} />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block">{item.label}</span>
                  {item.description && (
                    <span className="block text-body-sm font-normal text-on-surface-variant">{item.description}</span>
                  )}
                </span>
                {item.shortcut && (
                  <kbd className="rounded-md bg-surface-container px-1.5 py-0.5 font-sans text-label-sm text-outline">
                    {item.shortcut}
                  </kbd>
                )}
              </>
            );
            const select = () => {
              item.onSelect?.();
              setOpen(false);
              focusTrigger();
            };
            return item.href ? (
              <Link
                key={item.id}
                href={item.href}
                role="menuitem"
                tabIndex={-1}
                aria-disabled={item.disabled || undefined}
                onClick={select}
                className={itemClass}
              >
                {content}
              </Link>
            ) : (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                tabIndex={-1}
                disabled={item.disabled}
                onClick={select}
                className={itemClass}
              >
                {content}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
