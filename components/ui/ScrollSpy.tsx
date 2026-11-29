"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface ScrollSpyItem {
  /** id del elemento de la página a observar */
  id: string;
  label: string;
  icon?: string;
}

export interface ScrollSpyProps {
  items: ScrollSpyItem[];
  /** Desplazamiento superior en px (altura de header fijo) */
  offset?: number;
  orientation?: "vertical" | "horizontal";
  title?: string;
  onActiveChange?: (id: string) => void;
  className?: string;
}

/**
 * Índice de navegación que resalta la sección visible (IntersectionObserver)
 * y desplaza suavemente al hacer clic.
 */
export function ScrollSpy({
  items,
  offset = 96,
  orientation = "vertical",
  title,
  onActiveChange,
  className,
}: Readonly<ScrollSpyProps>) {
  const [active, setActive] = useState(items[0]?.id);
  const activeRef = useRef(active);

  useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        });
        if (!visible.size) return;
        // La sección visible más alta en la página gana
        const first = items.find((i) => visible.has(i.id));
        if (first && first.id !== activeRef.current) {
          activeRef.current = first.id;
          setActive(first.id);
          onActiveChange?.(first.id);
        }
      },
      { rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, offset, onActiveChange]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - offset + 1;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    activeRef.current = id;
    setActive(id);
  };

  const vertical = orientation === "vertical";

  return (
    <nav aria-label={title ?? "En esta página"} className={className}>
      {title && vertical && (
        <p className="mb-3 px-3 text-label-sm uppercase tracking-widest text-outline">{title}</p>
      )}
      <ul
        className={cn(
          vertical
            ? "space-y-0.5 border-l-2 border-surface-container-highest"
            : "scrollbar-none flex gap-1 overflow-x-auto rounded-full bg-surface-container-lowest p-1 shadow-level-1",
        )}
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className={cn(!vertical && "shrink-0")}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.id);
                }}
                className={cn(
                  "flex items-center gap-2 text-label-md transition-all focus-visible:outline-none focus-visible:shadow-focus",
                  vertical
                    ? cn(
                        "-ml-0.5 border-l-2 py-1.5 pl-4 pr-2",
                        isActive
                          ? "border-primary-container font-bold text-primary-container"
                          : "border-transparent text-on-surface-variant hover:border-outline-variant hover:text-on-surface",
                      )
                    : cn(
                        "h-9 rounded-full px-4 whitespace-nowrap",
                        isActive
                          ? "bg-primary-container text-on-primary shadow-sm"
                          : "text-on-surface-variant hover:bg-surface-container",
                      ),
                )}
              >
                {item.icon && <Icon name={item.icon} size="sm" filled={isActive} />}
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
