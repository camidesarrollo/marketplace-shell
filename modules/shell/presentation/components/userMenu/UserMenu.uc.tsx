import type React from "react";
import { getCurrentUser } from "@/modules/sesion/presentation/data/sesion.dal";
import UserMenuDropdown from "../userMenuDropdown/UserMenuDropdown.uc";

/**
 * Server Component: lee la sesión y entrega al menú (Client Component) sólo los datos
 * mínimos del usuario. Debe ir dentro de un <Suspense>.
 */
const UserMenu = async (): Promise<React.ReactElement> => {
  const user = await getCurrentUser();
  return <UserMenuDropdown user={user} />;
};

/** Esqueleto mientras se resuelve la sesión. */
export const UserMenuSkeleton: React.FC = (): React.ReactElement => (
  <div aria-hidden="true" className="flex items-center gap-3 px-1">
    <span className="hidden h-3 w-24 animate-pulse rounded-full bg-surface-container-high sm:block" />
    <span className="h-9 w-9 animate-pulse rounded-full bg-surface-container-high" />
  </div>
);

export default UserMenu;
