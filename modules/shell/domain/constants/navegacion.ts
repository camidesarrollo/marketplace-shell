import type { RolUsuario } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";

export interface INavItem {
  id: string;
  label: string;
  /** Material Symbol */
  icon: string;
  href: string;
  /** Sección aún no construida: se muestra deshabilitada con la etiqueta "Pronto" */
  soon?: boolean;
}

/**
 * Menú lateral según el perfil.
 * Al construir una sección nueva: crea su página en app/(private)/... y quita `soon`.
 */
export const NAVEGACION: Record<RolUsuario, INavItem[]> = {
  client: [
    { id: "inicio", label: "Inicio", icon: "space_dashboard", href: "/dashboard" },
    { id: "buscar", label: "Buscar especialistas", icon: "search", href: "/especialistas", soon: true },
    { id: "solicitudes", label: "Mis solicitudes", icon: "assignment", href: "/solicitudes", soon: true },
    { id: "pagos", label: "Pagos en custodia", icon: "account_balance_wallet", href: "/pagos", soon: true },
    { id: "mensajes", label: "Mensajes", icon: "chat", href: "/mensajes", soon: true },
    { id: "perfil", label: "Mi perfil", icon: "person", href: "/perfil", soon: true },
  ],
  pro: [
    { id: "inicio", label: "Inicio", icon: "space_dashboard", href: "/dashboard" },
    { id: "solicitudes", label: "Solicitudes nuevas", icon: "inbox", href: "/solicitudes", soon: true },
    { id: "trabajos", label: "Mis trabajos", icon: "handyman", href: "/trabajos", soon: true },
    { id: "cotizaciones", label: "Cotizaciones", icon: "request_quote", href: "/cotizaciones", soon: true },
    { id: "balance", label: "Balance", icon: "payments", href: "/balance", soon: true },
    { id: "perfil", label: "Mi perfil profesional", icon: "badge", href: "/perfil", soon: true },
  ],
};

export const ROL_LABEL: Record<RolUsuario, string> = {
  client: "Cliente",
  pro: "Especialista",
};
