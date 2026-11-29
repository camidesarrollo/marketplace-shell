import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";
import { Spinner } from "./Spinner";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "accent"
  | "ghost"
  | "surface"
  | "danger"
  | "link";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary-container text-on-primary shadow-md hover:bg-primary-hover hover:shadow-lg",
  secondary: "bg-secondary text-on-secondary shadow-md hover:bg-on-secondary-fixed-variant",
  outline:
    "bg-transparent text-primary-container border-[1.5px] border-primary-container hover:bg-primary-container/5",
  accent: "bg-accent text-on-accent font-bold shadow-md hover:brightness-95",
  ghost: "bg-transparent text-on-surface hover:bg-surface-container",
  surface: "bg-surface-container-lowest text-on-surface shadow-level-1 hover:shadow-level-2",
  danger: "bg-error text-on-error shadow-sm hover:opacity-90",
  link: "bg-transparent text-primary-container underline-offset-2 hover:underline px-0! h-auto!",
};

export const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 gap-1.5 text-label-sm",
  md: "h-10 px-5 gap-2 text-label-md",
  lg: "h-12 px-6 gap-2 text-label-md",
  xl: "h-14 px-8 gap-2 text-title-md font-bold",
};

const iconSize: Record<ButtonSize, "sm" | "md"> = { sm: "sm", md: "md", lg: "md", xl: "md" };

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Nombre de Material Symbol a la izquierda */
  leftIcon?: string;
  /** Nombre de Material Symbol a la derecha (se desplaza en hover) */
  rightIcon?: string;
  loading?: boolean;
  loadingText?: ReactNode;
  fullWidth?: boolean;
  /** Botón cuadrado sólo con ícono (requiere aria-label) */
  iconOnly?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = "primary",
  size = "lg",
  leftIcon,
  rightIcon,
  loading = false,
  loadingText,
  fullWidth,
  iconOnly,
  disabled,
  className,
  children,
  type = "button",
  ref,
  ...rest
}: Readonly<ButtonProps>) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "group inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap select-none",
        "transition-all duration-200 active:scale-[0.99]",
        "focus-visible:outline-none focus-visible:shadow-focus",
        "disabled:pointer-events-none disabled:opacity-60",
        buttonVariantClasses[variant],
        buttonSizeClasses[size],
        iconOnly && "aspect-square px-0!",
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Spinner size={size === "sm" ? "xs" : "md"} label="Procesando" />
      ) : (
        leftIcon && <Icon name={leftIcon} size={iconSize[size]} />
      )}
      {loading && loadingText ? <span>{loadingText}</span> : children && <span>{children}</span>}
      {!loading && rightIcon && (
        <Icon
          name={rightIcon}
          size={iconSize[size]}
          className="transition-transform group-hover:translate-x-1"
        />
      )}
    </button>
  );
}
