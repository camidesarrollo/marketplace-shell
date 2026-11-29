import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type TypographyVariant =
  | "display-lg"
  | "display-sm"
  | "headline-lg"
  | "headline-md"
  | "headline-sm"
  | "title-md"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "label-md"
  | "label-sm"
  | "overline";

export type TypographyTone =
  | "default"
  | "muted"
  | "subtle"
  | "primary"
  | "secondary"
  | "accent"
  | "error"
  | "inverse"
  | "inherit";

const variantClasses: Record<TypographyVariant, string> = {
  "display-lg": "text-headline-lg sm:text-display-sm lg:text-display-lg font-extrabold",
  "display-sm": "text-headline-lg sm:text-display-sm font-extrabold",
  "headline-lg": "text-headline-lg-mobile sm:text-headline-lg font-bold",
  "headline-md": "text-headline-md",
  "headline-sm": "text-headline-sm",
  "title-md": "text-title-md font-bold",
  "body-lg": "text-body-lg",
  "body-md": "text-body-md",
  "body-sm": "text-body-sm",
  "label-md": "text-label-md",
  "label-sm": "text-label-sm",
  overline: "text-label-sm font-bold uppercase tracking-widest",
};

const defaultElement: Record<TypographyVariant, ElementType> = {
  "display-lg": "h1",
  "display-sm": "h1",
  "headline-lg": "h2",
  "headline-md": "h3",
  "headline-sm": "h4",
  "title-md": "h5",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  "label-md": "span",
  "label-sm": "span",
  overline: "span",
};

const toneClasses: Record<TypographyTone, string> = {
  default: "text-on-surface",
  muted: "text-on-surface-variant",
  subtle: "text-outline",
  primary: "text-primary-container",
  secondary: "text-secondary",
  accent: "text-on-tertiary-container",
  error: "text-error",
  inverse: "text-white",
  inherit: "",
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  tone?: TypographyTone;
  as?: ElementType;
  align?: "left" | "center" | "right";
  truncate?: boolean;
  children?: ReactNode;
}

export function Typography({
  variant = "body-md",
  tone = "default",
  as,
  align,
  truncate,
  className,
  children,
  ...rest
}: Readonly<TypographyProps>) {
  const Component = as ?? defaultElement[variant];
  return (
    <Component
      className={cn(
        variantClasses[variant],
        toneClasses[tone],
        align === "center" && "text-center",
        align === "right" && "text-right",
        truncate && "truncate",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

/** Atajos */
export function Heading({ level = 2, ...props }: Omit<TypographyProps, "variant"> & { level?: 1 | 2 | 3 | 4 | 5 }) {
  const map: Record<number, TypographyVariant> = {
    1: "display-sm",
    2: "headline-lg",
    3: "headline-md",
    4: "headline-sm",
    5: "title-md",
  };
  return <Typography variant={map[level]} as={`h${level}` as ElementType} {...props} />;
}

export function Text(props: TypographyProps) {
  return <Typography variant="body-md" {...props} />;
}
