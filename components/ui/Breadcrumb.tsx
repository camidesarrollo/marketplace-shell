import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Material Symbol usado como separador */
  separator?: string;
  /** Colapsa los elementos intermedios cuando hay más de este número */
  maxItems?: number;
  className?: string;
}

export function Breadcrumb({ items, separator = "chevron_right", maxItems, className }: Readonly<BreadcrumbProps>) {
  let visible: (BreadcrumbItem | "ellipsis")[] = items;
  if (maxItems && items.length > maxItems && maxItems >= 2) {
    visible = [items[0], "ellipsis", ...items.slice(items.length - (maxItems - 1))];
  }

  return (
    <nav aria-label="Ruta de navegación" className={className}>
      <ol className="flex flex-wrap items-center gap-1 text-label-md text-on-surface-variant">
        {visible.map((item, index) => {
          const isLast = index === visible.length - 1;
          return (
            <li key={item === "ellipsis" ? "ellipsis" : `${item.label}-${index}`} className="inline-flex items-center gap-1">
              {item === "ellipsis" ? (
                <span className="px-1 text-outline" aria-hidden="true">
                  …
                </span>
              ) : isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-1",
                    isLast && "font-bold text-on-surface",
                  )}
                >
                  {item.icon && <Icon name={item.icon} size="sm" />}
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full px-1 transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:shadow-focus"
                >
                  {item.icon && <Icon name={item.icon} size="sm" />}
                  {item.label}
                </Link>
              )}
              {!isLast && <Icon name={separator} size="sm" className="text-outline" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
