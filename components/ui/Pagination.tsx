"use client";

import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Cantidad de páginas visibles a cada lado de la actual */
  siblingCount?: number;
  /** Muestra "Página X de Y" en lugar de los números (mobile) */
  compact?: boolean;
  className?: string;
}

type PageToken = number | "start-ellipsis" | "end-ellipsis";

export function getPaginationRange(page: number, total: number, siblings = 1): PageToken[] {
  const totalNumbers = siblings * 2 + 5;
  if (total <= totalNumbers) return Array.from({ length: total }, (_, i) => i + 1);

  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, total);
  const showLeft = left > 3;
  const showRight = right < total - 2;

  if (!showLeft && showRight) {
    const count = 3 + siblings * 2;
    return [...Array.from({ length: count }, (_, i) => i + 1), "end-ellipsis", total];
  }
  if (showLeft && !showRight) {
    const count = 3 + siblings * 2;
    return [1, "start-ellipsis", ...Array.from({ length: count }, (_, i) => total - count + i + 1)];
  }
  return [1, "start-ellipsis", ...Array.from({ length: right - left + 1 }, (_, i) => left + i), "end-ellipsis", total];
}

const navBtn =
  "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-full px-3 text-label-md transition-all " +
  "focus-visible:outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-40";

export function Pagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  compact = false,
  className,
}: Readonly<PaginationProps>) {
  if (totalPages <= 1) return null;
  const go = (p: number) => onPageChange(Math.min(totalPages, Math.max(1, p)));

  return (
    <nav aria-label="Paginación" className={cn("flex items-center justify-center gap-1", className)}>
      <button
        type="button"
        onClick={() => go(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
        className={cn(navBtn, "bg-surface-container-lowest text-on-surface shadow-level-1 hover:shadow-level-2")}
      >
        <Icon name="chevron_left" size="md" />
        <span className="hidden sm:inline">Anterior</span>
      </button>

      {compact ? (
        <span className="px-3 text-label-md text-on-surface-variant">
          Página <strong className="text-on-surface">{page}</strong> de {totalPages}
        </span>
      ) : (
        <ul className="flex items-center gap-1">
          {getPaginationRange(page, totalPages, siblingCount).map((token) =>
            typeof token === "number" ? (
              <li key={token}>
                <button
                  type="button"
                  onClick={() => go(token)}
                  aria-current={token === page ? "page" : undefined}
                  aria-label={`Página ${token}`}
                  className={cn(
                    navBtn,
                    "px-0",
                    token === page
                      ? "bg-primary-container text-on-primary shadow-md"
                      : "text-on-surface-variant hover:bg-surface-container",
                  )}
                >
                  {token}
                </button>
              </li>
            ) : (
              <li key={token} aria-hidden="true" className="px-1 text-outline">
                …
              </li>
            ),
          )}
        </ul>
      )}

      <button
        type="button"
        onClick={() => go(page + 1)}
        disabled={page >= totalPages}
        aria-label="Página siguiente"
        className={cn(navBtn, "bg-surface-container-lowest text-on-surface shadow-level-1 hover:shadow-level-2")}
      >
        <span className="hidden sm:inline">Siguiente</span>
        <Icon name="chevron_right" size="md" />
      </button>
    </nav>
  );
}
