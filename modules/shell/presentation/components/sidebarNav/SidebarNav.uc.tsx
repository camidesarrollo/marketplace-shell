import type React from "react";
import SidebarNavList from "../sidebarNavList/SidebarNavList.uc";
import { getSidebarNav } from "./SidebarNav.cb";

/**
 * Server Component: lee la sesión y entrega los enlaces a la lista (Client Component),
 * que es quien sabe cuál está activo. Debe ir dentro de un <Suspense>.
 */
const SidebarNav = async (): Promise<React.ReactElement> => {
  const method = await getSidebarNav();
  return <SidebarNavList items={method.items} />;
};

/** Esqueleto mientras se resuelve la sesión. */
export const SidebarNavSkeleton: React.FC = (): React.ReactElement => (
  <ul aria-hidden="true" className="space-y-1.5">
    {Array.from({ length: 6 }, (_, i) => (
      <li key={i} className="flex h-11 items-center gap-3 rounded-xl px-3">
        <span className="h-5 w-5 animate-pulse rounded-md bg-white/10" />
        <span className="h-3 flex-1 animate-pulse rounded-full bg-white/10" style={{ maxWidth: `${60 + ((i * 17) % 35)}%` }} />
      </li>
    ))}
  </ul>
);

export default SidebarNav;
