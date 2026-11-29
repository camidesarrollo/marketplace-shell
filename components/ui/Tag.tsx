import type { ButtonHTMLAttributes, MouseEvent } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface TagProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Estado activo (chip de filtro seleccionado) */
  active?: boolean;
  icon?: string;
  /** Muestra botón de quitar y lo invoca al hacer clic sobre la "x" */
  onRemove?: () => void;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  size?: "sm" | "md";
}

/**
 * Chip / píldora de filtro (DESIGN.md › Chips y Píldoras de Filtro).
 * Inactivo: fondo surface-container. Activo: azul petróleo con texto blanco.
 */
export function Tag({
  active = false,
  icon,
  onRemove,
  onClick,
  size = "md",
  disabled,
  className,
  children,
  ...rest
}: Readonly<TagProps>) {
  const interactive = Boolean(onClick);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold transition-all duration-200",
        size === "md" ? "h-9 text-label-md" : "h-7 text-label-sm",
        active
          ? "bg-primary-container text-on-primary shadow-[0_4px_12px_-4px_rgba(22,78,99,0.45)]"
          : "bg-surface-container-low text-on-surface-variant",
        interactive && !active && "hover:bg-surface-container",
        disabled && "opacity-50",
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-pressed={interactive ? active : undefined}
        tabIndex={interactive ? undefined : -1}
        className={cn(
          "inline-flex h-full items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:shadow-focus",
          size === "md" ? "px-4" : "px-3",
          onRemove && (size === "md" ? "pr-1.5" : "pr-1"),
          interactive ? "cursor-pointer" : "cursor-default",
        )}
        {...rest}
      >
        {icon && <Icon name={icon} size="sm" filled={active} />}
        {children}
      </button>
      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          aria-label="Quitar"
          onClick={onRemove}
          className={cn(
            "mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors",
            active ? "hover:bg-white/20" : "hover:bg-surface-container-highest",
          )}
        >
          <Icon name="close" size="xs" />
        </button>
      )}
    </span>
  );
}
