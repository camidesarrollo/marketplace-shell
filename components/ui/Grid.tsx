import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

type Cols = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 12;
export type ResponsiveCols = Cols | { base?: Cols; sm?: Cols; md?: Cols; lg?: Cols; xl?: Cols };

// Clases estáticas para que Tailwind las detecte en el build.
const base: Record<Cols, string> = {
  1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4",
  5: "grid-cols-5", 6: "grid-cols-6", 8: "grid-cols-8", 12: "grid-cols-12",
};
const sm: Record<Cols, string> = {
  1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4",
  5: "sm:grid-cols-5", 6: "sm:grid-cols-6", 8: "sm:grid-cols-8", 12: "sm:grid-cols-12",
};
const md: Record<Cols, string> = {
  1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4",
  5: "md:grid-cols-5", 6: "md:grid-cols-6", 8: "md:grid-cols-8", 12: "md:grid-cols-12",
};
const lg: Record<Cols, string> = {
  1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4",
  5: "lg:grid-cols-5", 6: "lg:grid-cols-6", 8: "lg:grid-cols-8", 12: "lg:grid-cols-12",
};
const xl: Record<Cols, string> = {
  1: "xl:grid-cols-1", 2: "xl:grid-cols-2", 3: "xl:grid-cols-3", 4: "xl:grid-cols-4",
  5: "xl:grid-cols-5", 6: "xl:grid-cols-6", 8: "xl:grid-cols-8", 12: "xl:grid-cols-12",
};

const gapClasses = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-gutter",
  xl: "gap-8",
} as const;

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /** Columnas: número fijo u objeto responsive { base, sm, md, lg, xl } */
  cols?: ResponsiveCols;
  gap?: keyof typeof gapClasses;
  /** Columnas fluidas con ancho mínimo (auto-fill), ignora `cols` */
  minItemWidth?: string;
  as?: "div" | "ul" | "ol" | "section";
}

/** Retícula: 4 col mobile · 8 tablet · 12 desktop; gutter 1.5rem. */
export function Grid({
  cols = { base: 1, sm: 2, lg: 3 },
  gap = "lg",
  minItemWidth,
  as: Component = "div",
  className,
  style,
  ...rest
}: Readonly<GridProps>) {
  const Tag = Component as "div";
  const c = typeof cols === "number" ? { base: cols } : cols;
  return (
    <Tag
      className={cn(
        "grid",
        !minItemWidth && c.base && base[c.base],
        !minItemWidth && c.sm && sm[c.sm],
        !minItemWidth && c.md && md[c.md],
        !minItemWidth && c.lg && lg[c.lg],
        !minItemWidth && c.xl && xl[c.xl],
        gapClasses[gap],
        className,
      )}
      style={
        minItemWidth
          ? { gridTemplateColumns: `repeat(auto-fill, minmax(min(${minItemWidth}, 100%), 1fr))`, ...style }
          : style
      }
      {...rest}
    />
  );
}

const spanClasses: Record<number, string> = {
  1: "col-span-1", 2: "col-span-2", 3: "col-span-3", 4: "col-span-4", 5: "col-span-5", 6: "col-span-6",
  7: "col-span-7", 8: "col-span-8", 9: "col-span-9", 10: "col-span-10", 11: "col-span-11", 12: "col-span-12",
};
const lgSpanClasses: Record<number, string> = {
  1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4", 5: "lg:col-span-5",
  6: "lg:col-span-6", 7: "lg:col-span-7", 8: "lg:col-span-8", 9: "lg:col-span-9", 10: "lg:col-span-10",
  11: "lg:col-span-11", 12: "lg:col-span-12",
};

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  span?: number | "full";
  lgSpan?: number | "full";
}

export function GridItem({ span, lgSpan, className, ...rest }: Readonly<GridItemProps>) {
  return (
    <div
      className={cn(
        span === "full" ? "col-span-full" : span && spanClasses[span],
        lgSpan === "full" ? "lg:col-span-full" : lgSpan && lgSpanClasses[lgSpan],
        className,
      )}
      {...rest}
    />
  );
}
