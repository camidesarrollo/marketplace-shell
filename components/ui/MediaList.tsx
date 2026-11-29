import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface MediaListItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Material Symbol dentro de un contenedor redondeado */
  icon?: string;
  /** Imagen (avatar o miniatura) en lugar del ícono */
  image?: { src: string; alt: string };
  meta?: ReactNode;
  action?: ReactNode;
  href?: string;
}

export interface MediaListProps {
  items: MediaListItem[];
  /** "avatar" = imagen circular; "thumbnail" = miniatura redondeada */
  mediaShape?: "avatar" | "thumbnail";
  /** "light" sobre superficies claras; "dark" sobre paneles de marca */
  theme?: "light" | "dark";
  divided?: boolean;
  className?: string;
}

/**
 * Lista con medio (ícono / avatar) + título + descripción.
 * Basada en los "pilares de valor" y el testimonio del panel de marca.
 */
export function MediaList({
  items,
  mediaShape = "avatar",
  theme = "light",
  divided = false,
  className,
}: Readonly<MediaListProps>) {
  const dark = theme === "dark";
  return (
    <ul
      className={cn(
        divided ? (dark ? "divide-y divide-white/10" : "divide-y divide-surface-container-highest") : "space-y-4",
        className,
      )}
    >
      {items.map((item) => {
        const content = (
          <>
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image.src}
                alt={item.image.alt}
                loading="lazy"
                className={cn(
                  "shrink-0 object-cover shadow-md",
                  mediaShape === "avatar" ? "h-11 w-11 rounded-full" : "h-14 w-14 rounded-xl",
                )}
              />
            ) : item.icon ? (
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                  dark ? "bg-white/10 text-secondary-fixed" : "bg-secondary-container/40 text-secondary",
                )}
              >
                <Icon name={item.icon} size={20} />
              </span>
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h4 className={cn("text-title-md font-bold leading-tight", dark ? "text-white" : "text-on-surface")}>
                  {item.title}
                </h4>
                {item.meta && (
                  <span className={cn("shrink-0 text-label-sm", dark ? "text-on-primary-container" : "text-outline")}>
                    {item.meta}
                  </span>
                )}
              </div>
              {item.description && (
                <p className={cn("mt-0.5 text-body-sm", dark ? "text-on-primary-container" : "text-on-surface-variant")}>
                  {item.description}
                </p>
              )}
            </div>
            {item.action && <div className="shrink-0 self-center">{item.action}</div>}
          </>
        );
        return (
          <li key={item.id} className={cn(divided && "py-3 first:pt-0 last:pb-0")}>
            {item.href ? (
              <a
                href={item.href}
                className={cn(
                  "-m-2 flex items-start gap-3.5 rounded-2xl p-2 transition-colors",
                  dark ? "hover:bg-white/5" : "hover:bg-surface-container-low",
                )}
              >
                {content}
              </a>
            ) : (
              <div className="flex items-start gap-3.5">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
