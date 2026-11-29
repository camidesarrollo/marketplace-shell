import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import ShellBrand from "@/modules/shell/presentation/components/shellBrand/ShellBrand.uc";
import SidebarNav, { SidebarNavSkeleton } from "@/modules/shell/presentation/components/sidebarNav/SidebarNav.uc";
import SidebarSupport from "@/modules/shell/presentation/components/sidebarSupport/SidebarSupport.uc";
import UserMenu, { UserMenuSkeleton } from "@/modules/shell/presentation/components/userMenu/UserMenu.uc";

/**
 * Layout de toda la zona privada (/dashboard y futuras secciones).
 *
 * El layout NO espera la sesión: sólo las piezas que la necesitan (menú lateral y menú de
 * usuario) van dentro de <Suspense>. Así la estructura aparece al instante y esas piezas
 * llegan apenas se valida la sesión (requisito de `cacheComponents`).
 */
export default function PrivateLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <AppShell
      brand={<ShellBrand />}
      nav={
        <Suspense fallback={<SidebarNavSkeleton />}>
          <SidebarNav />
        </Suspense>
      }
      navFooter={<SidebarSupport />}
      userMenu={
        <Suspense fallback={<UserMenuSkeleton />}>
          <UserMenu />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}
