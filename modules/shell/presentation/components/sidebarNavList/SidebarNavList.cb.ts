import { usePathname } from "next/navigation";
import type { INavItem } from "../../../domain/constants/navegacion";

export interface IProps {
  items: INavItem[];
}

/** Lógica de la lista de navegación: marca el enlace de la ruta actual. */
export const useSidebarNavList = (props: IProps) => {
  const { items } = props;
  const pathname = usePathname();

  /** Activo si es la ruta exacta o una subruta (ej. /solicitudes/123 activa "/solicitudes"). */
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return { items, isActive };
};
