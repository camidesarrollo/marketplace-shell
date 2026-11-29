import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { SectionHeader, type SectionHeaderProps } from "./SectionHeader";

export type SectionBackground = "surface" | "muted" | "white" | "brand";

const backgroundClasses: Record<SectionBackground, string> = {
  surface: "bg-surface",
  muted: "bg-surface-container-low",
  white: "bg-surface-container-lowest",
  brand: "bg-primary-container text-on-primary",
};

const spacingClasses = {
  none: "",
  sm: "py-8",
  md: "py-12 lg:py-16",
  lg: "py-16 lg:py-24",
};

const widthClasses = {
  narrow: "max-w-3xl",
  default: "max-w-7xl",
  wide: "max-w-[1440px]",
  full: "max-w-none",
};

export interface SectionMasterProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  background?: SectionBackground;
  spacing?: keyof typeof spacingClasses;
  width?: keyof typeof widthClasses;
  /** Encabezado opcional: se renderiza con <SectionHeader /> */
  header?: Omit<SectionHeaderProps, "inverse">;
  /** Destellos ambientales decorativos (sólo con background="brand") */
  glow?: boolean;
  children?: ReactNode;
}

/**
 * Sección maestra de página: aplica fondo, márgenes responsivos
 * (1rem mobile · 2rem tablet · 3rem desktop), ancho máximo 1280px y encabezado.
 */
export function SectionMaster({
  background = "surface",
  spacing = "md",
  width = "default",
  header,
  glow = false,
  className,
  children,
  ...rest
}: Readonly<SectionMasterProps>) {
  const brand = background === "brand";
  return (
    <section
      className={cn("relative w-full overflow-hidden", backgroundClasses[background], spacingClasses[spacing], className)}
      {...rest}
    >
      {brand && glow && (
        <>
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-secondary-container/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-10 right-0 h-96 w-96 rounded-full bg-on-tertiary-container/10 blur-3xl" />
        </>
      )}
      <div className={cn("relative z-10 mx-auto w-full px-margin-mobile sm:px-margin lg:px-margin-desktop", widthClasses[width])}>
        {header && <SectionHeader {...header} inverse={brand} className={cn("mb-8 lg:mb-12", header.className)} />}
        {children}
      </div>
    </section>
  );
}
