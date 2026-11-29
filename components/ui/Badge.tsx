import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type BadgeTone = "neutral" | "primary" | "secondary" | "accent" | "error" | "inverse";
export type BadgeVariant = "soft" | "solid" | "outline" | "glass";
export type BadgeSize = "sm" | "md";

const toneVariant: Record<BadgeTone, Record<BadgeVariant, string>> = {
  neutral: {
    soft: "bg-surface-container text-on-surface-variant",
    solid: "bg-inverse-surface text-inverse-on-surface",
    outline: "border border-outline-variant text-on-surface-variant",
    glass: "bg-white/10 text-white backdrop-blur-sm",
  },
  primary: {
    soft: "bg-primary-fixed/60 text-on-primary-fixed-variant",
    solid: "bg-primary-container text-on-primary",
    outline: "border border-primary-container/30 text-primary-container",
    glass: "bg-primary-container/30 text-primary-fixed backdrop-blur-sm",
  },
  secondary: {
    soft: "bg-secondary-container/30 text-secondary",
    solid: "bg-secondary text-on-secondary",
    outline: "border border-secondary/20 bg-secondary/10 text-secondary",
    glass: "bg-secondary/30 text-secondary-fixed backdrop-blur-sm",
  },
  accent: {
    soft: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    solid: "bg-accent text-on-accent",
    outline: "border border-accent/40 text-tertiary-container",
    glass: "bg-accent/20 text-tertiary-fixed-dim backdrop-blur-sm",
  },
  error: {
    soft: "bg-error-container text-on-error-container",
    solid: "bg-error text-on-error",
    outline: "border border-error/30 text-error",
    glass: "bg-error/20 text-error-container backdrop-blur-sm",
  },
  inverse: {
    soft: "bg-white/70 text-on-surface",
    solid: "bg-surface-container-lowest text-on-surface shadow-sm",
    outline: "border border-white/40 text-white",
    glass: "bg-white/10 text-on-primary-container backdrop-blur-sm",
  },
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "h-6 px-2.5 gap-1 text-label-sm",
  md: "h-7 px-3 gap-1.5 text-label-sm",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Material Symbol a la izquierda */
  icon?: string;
  iconFilled?: boolean;
  /** Punto de estado a la izquierda (opcionalmente pulsante) */
  dot?: boolean | "pulse";
  uppercase?: boolean;
}

export function Badge({
  tone = "neutral",
  variant = "soft",
  size = "md",
  icon,
  iconFilled = true,
  dot,
  uppercase,
  className,
  children,
  ...rest
}: Readonly<BadgeProps>) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full font-semibold whitespace-nowrap",
        toneVariant[tone][variant],
        sizeClasses[size],
        uppercase && "uppercase tracking-widest font-bold",
        className,
      )}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("h-2 w-2 rounded-full bg-current", dot === "pulse" && "animate-pulse")}
        />
      )}
      {icon && <Icon name={icon} size="sm" filled={iconFilled} />}
      {children}
    </span>
  );
}
