import type { ReactNode } from "react";
import { Icon } from "@/components/ui";
import { SIDEBAR_ID } from "./Sidebar";

export interface HeaderProps {
  /** Abre la barra lateral (sólo visible en mobile/tablet) */
  onOpenNav: () => void;
  navOpen: boolean;
  /** Contenido a la izquierda (ej. buscador o título) */
  leading?: ReactNode;
  /** Botones a la derecha, antes del menú de usuario */
  actions?: ReactNode;
  /** Menú de usuario (avatar + opciones) */
  userMenu: ReactNode;
}

/** Barra superior fija de la zona privada. */
export function Header({ onOpenNav, navOpen, leading, actions, userMenu }: Readonly<HeaderProps>) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-surface-container-high bg-surface/85 px-4 backdrop-blur-md sm:px-8 lg:px-10">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label="Abrir menú"
        aria-expanded={navOpen}
        aria-controls={SIDEBAR_ID}
        className="-ml-1 rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface focus-visible:outline-none focus-visible:shadow-focus lg:hidden"
      >
        <Icon name="menu" size="lg" />
      </button>

      <div className="min-w-0 flex-1">{leading}</div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        {actions}
        {userMenu}
      </div>
    </header>
  );
}
