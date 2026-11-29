import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | number;

const sizeMap: Record<Exclude<IconSize, number>, number> = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Nombre del Material Symbol (ej. "verified_user", "arrow_forward") */
  name: string;
  size?: IconSize;
  /** Relleno del símbolo (FILL 1) */
  filled?: boolean;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  /** Si se entrega, el ícono deja de ser decorativo y se anuncia */
  label?: string;
}

export function Icon({
  name,
  size = "md",
  filled = false,
  weight = 400,
  label,
  className,
  style,
  ...rest
}: Readonly<IconProps>) {
  const px = typeof size === "number" ? size : sizeMap[size];
  const iconStyle: CSSProperties = {
    fontSize: px,
    width: px,
    height: px,
    fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${Math.min(48, Math.max(20, px))}`,
    ...style,
  };

  return (
    <span
      className={cn("material-symbols-outlined shrink-0 select-none", className)}
      style={iconStyle}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      {...rest}
    >
      {name}
    </span>
  );
}
