import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/components/ui";

export const SIDEBAR_ID = "navegacion-principal";

export interface SidebarProps {
  /** Logo / marca en la parte superior */
  brand: ReactNode;
  /** Enlaces de navegación */
  nav: ReactNode;
  /** Contenido fijo al fondo (ej. tarjeta de soporte) */
  footer?: ReactNode;
  /** Sólo en mobile: el panel está desplegado */
  open: boolean;
  onClose: () => void;
}

/**
 * Barra lateral de la zona privada.
 * - Escritorio (lg+): fija a la izquierda, siempre visible.
 * - Mobile/tablet: panel deslizable ("drawer") que se abre desde el Header.
 */
export function Sidebar({ brand, nav, footer, open, onClose }: Readonly<SidebarProps>) {
  return (
    <>
      {/* Fondo oscuro detrás del panel en mobile; clic = cerrar */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-inverse-surface/40 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        id={SIDEBAR_ID}
        aria-label="Navegación principal"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-hidden bg-primary-container text-on-primary shadow-xl",
          "transition-[translate,visibility] duration-200 ease-out",
          "lg:sticky lg:top-0 lg:visible lg:h-dvh lg:translate-x-0 lg:shadow-none",
          // `invisible` saca el panel cerrado del orden de tabulación en mobile.
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        {/* Destellos ambientales (mismo lenguaje visual que el login) */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-secondary opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-tertiary-container opacity-25 blur-3xl" />

        <div className="relative z-10 flex items-center justify-between gap-2 px-6 pb-4 pt-6">
          {brand}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="rounded-full p-2 text-on-primary-container transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:shadow-focus lg:hidden"
          >
            <Icon name="close" size="md" />
          </button>
        </div>

        <nav aria-label="Secciones" className="relative z-10 flex-1 overflow-y-auto px-4 py-2">
          {nav}
        </nav>

        {footer && <div className="relative z-10 px-4 pb-6 pt-2">{footer}</div>}
      </aside>
    </>
  );
}
