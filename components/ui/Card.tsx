import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type CardElevation = "flat" | "raised" | "floating";
export type CardPadding = "none" | "sm" | "md" | "lg";

const elevationClasses: Record<CardElevation, string> = {
  flat: "bg-surface-container-low",
  raised: "bg-surface-container-lowest border border-[rgba(226,232,240,0.8)] shadow-level-1",
  floating: "bg-surface-container-lowest shadow-level-3",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  padding?: CardPadding;
  /** Eleva la tarjeta en hover (translateY -2px + sombra nivel 2) */
  interactive?: boolean;
  /** Estado seleccionado (anillo en color primario) */
  selected?: boolean;
  as?: "div" | "article" | "section" | "li";
}

/** Tarjeta contenedora: superficie blanca, radio 2rem, elevación sutil. */
export function Card({
  elevation = "raised",
  padding = "md",
  interactive = false,
  selected = false,
  as: Component = "div",
  className,
  children,
  ...rest
}: Readonly<CardProps>) {
  const Tag = Component as "div";
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-card",
        elevationClasses[elevation],
        paddingClasses[padding],
        interactive &&
          "cursor-pointer transition-[transform,box-shadow] duration-200 ease-emphasized hover:-translate-y-0.5 hover:shadow-level-2",
        selected && "ring-2 ring-primary-container",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  /** Relación de aspecto de la imagen */
  ratio?: "4/3" | "16/9" | "1/1" | "3/2";
  /** Contenido superpuesto (badges, botones) en la esquina superior */
  overlay?: ReactNode;
  /** Degradado inferior en color primario */
  gradient?: boolean;
}

const ratioClasses = { "4/3": "aspect-[4/3]", "16/9": "aspect-video", "1/1": "aspect-square", "3/2": "aspect-[3/2]" };

export function CardMedia({ src, alt, ratio = "4/3", overlay, gradient, className, children, ...rest }: Readonly<CardMediaProps>) {
  return (
    <div className={cn("group/media relative w-full overflow-hidden", ratioClasses[ratio], className)} {...rest}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover/media:scale-105"
      />
      {gradient && (
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent" />
      )}
      {overlay && <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">{overlay}</div>}
      {children}
    </div>
  );
}

export interface CardSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function CardHeader({ title, description, action, className, children, ...rest }: Readonly<CardSectionProps>) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)} {...rest}>
      <div className="min-w-0 flex-1">
        {title && <h3 className="text-title-md font-bold text-on-surface">{title}</h3>}
        {description && <p className="mt-1 text-body-sm text-on-surface-variant">{description}</p>}
        {children}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 text-body-md text-on-surface-variant", className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-6 flex flex-wrap items-center gap-3", className)} {...rest} />;
}
