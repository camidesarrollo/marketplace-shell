import { useTransition } from "react";
import type { DropdownItem } from "@/components/ui";
import type { IUsuarioSesion } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";
import { cerrarSesionAction } from "@/modules/sesion/presentation/actions/cerrar.sesion.action";
import { ROL_LABEL } from "../../../domain/constants/navegacion";

export interface IProps {
  user: IUsuarioSesion;
}

/** "Carlos Mendoza" → "CM"; "carlos" → "C". */
function iniciales(nombre: string, email: string): string {
  const base = nombre.trim() || email;
  const partes = base.split(/\s+/).filter(Boolean);
  const letras = partes.length > 1 ? partes[0][0] + partes[partes.length - 1][0] : base[0];
  return (letras ?? "?").toUpperCase();
}

/** Lógica del menú de usuario: datos a mostrar y acción de cerrar sesión. */
export const useUserMenuDropdown = (props: IProps) => {
  const { user } = props;
  const [isLoggingOut, startTransition] = useTransition();

  const displayName = user.displayName || user.email;

  /** La Server Action borra la cookie y redirige a /login. */
  const handleSelectLogout = () => startTransition(() => cerrarSesionAction());

  const items: DropdownItem[] = [
    { type: "label", id: "cuenta", label: user.email },
    { id: "perfil", label: "Mi perfil", icon: "person", disabled: true, description: "Pronto" },
    { id: "soporte", label: "Centro de ayuda", icon: "help", href: "/soporte" },
    { type: "divider", id: "div" },
    { id: "logout", label: "Cerrar sesión", icon: "logout", danger: true, onSelect: handleSelectLogout },
  ];

  return {
    displayName,
    initials: iniciales(user.displayName, user.email),
    roleLabel: ROL_LABEL[user.role],
    isPro: user.role === "pro",
    isLoggingOut,
    items,
  };
};
