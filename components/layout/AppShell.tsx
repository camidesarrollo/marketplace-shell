"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export interface AppShellProps {
  /** Marca en la barra lateral */
  brand: ReactNode;
  /** Navegación de la barra lateral */
  nav: ReactNode;
  /** Pie de la barra lateral */
  navFooter?: ReactNode;
  /** Contenido a la izquierda del Header */
  headerLeading?: ReactNode;
  /** Botones a la derecha del Header */
  headerActions?: ReactNode;
  /** Menú de usuario del Header */
  userMenu: ReactNode;
  children: ReactNode;
}

/**
 * Estructura de la zona privada: Sidebar + Header + contenido.
 *
 * Es Client Component sólo para manejar el panel lateral en mobile. Todo lo que recibe por
 * props (nav, userMenu, children) puede ser Server Component: React los renderiza en el
 * servidor y aquí sólo se "colocan".
 */
export function AppShell({
  brand,
  nav,
  navFooter,
  headerLeading,
  headerActions,
  userMenu,
  children,
}: Readonly<AppShellProps>) {
  const [navOpen, setNavOpen] = useState(false);

  // Cerrar el panel al navegar a otra ruta (ajuste de estado durante el render, sin efecto).
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setNavOpen(false);
  }

  // Cerrar con la tecla Escape mientras está abierto.
  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  return (
    <div className="flex min-h-dvh w-full bg-surface">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-primary-container px-4 py-2 text-label-md text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>

      <Sidebar brand={brand} nav={nav} footer={navFooter} open={navOpen} onClose={() => setNavOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenNav={() => setNavOpen(true)}
          navOpen={navOpen}
          leading={headerLeading}
          actions={headerActions}
          userMenu={userMenu}
        />
        <main id="contenido" tabIndex={-1} className="flex-1 px-4 py-6 focus:outline-none sm:px-8 lg:px-10 lg:py-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
