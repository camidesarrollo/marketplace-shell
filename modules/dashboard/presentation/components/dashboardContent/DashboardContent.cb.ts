import "server-only";

import { redirect } from "next/navigation";
import type { BadgeTone } from "@/components/ui";
import { LOGIN_PATH } from "@/modules/sesion/domain/constants/sesion.constants";
import type { RolUsuario } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";
import { getCurrentUser, getSessionToken } from "@/modules/sesion/presentation/data/sesion.dal";
import { obtenerResumenDashboardUseCase } from "../../../application/use-cases/obtener.resumen.dashboard.use.case";
import type { EstadoActividad, FormatoIndicador, IActividad } from "../../../domain/interfaces/i.resumen.dashboard";
import { DashboardApiRepository } from "../../../infrastructure/repositories/dashboard.api.repository";

/* ------------------------------ Textos fijos ------------------------------ */

const ENCABEZADO: Record<RolUsuario, { eyebrow: string; description: string }> = {
  client: {
    eyebrow: "Tu hogar",
    description: "Revisa tus servicios, visitas agendadas y pagos protegidos en un solo lugar.",
  },
  pro: {
    eyebrow: "Tu negocio",
    description: "Gestiona tus solicitudes, trabajos en curso y balance disponible.",
  },
};

/** Accesos directos. `soon` = la sección aún no existe. */
const ACCIONES: Record<RolUsuario, { id: string; label: string; description: string; icon: string; href: string; soon?: boolean }[]> = {
  client: [
    { id: "nuevo", label: "Solicitar un servicio", description: "Describe el problema y recibe cotizaciones.", icon: "add_circle", href: "/solicitudes/nueva", soon: true },
    { id: "buscar", label: "Buscar especialistas", description: "Técnicos verificados en tu comuna.", icon: "search", href: "/especialistas", soon: true },
    { id: "soporte", label: "Hablar con soporte", description: "Ayuda con un servicio o un pago.", icon: "support_agent", href: "/soporte" },
  ],
  pro: [
    { id: "solicitudes", label: "Ver solicitudes nuevas", description: "Postula a trabajos en tu especialidad.", icon: "inbox", href: "/solicitudes", soon: true },
    { id: "cotizar", label: "Enviar una cotización", description: "Presupuesto desglosado y formal.", icon: "request_quote", href: "/cotizaciones/nueva", soon: true },
    { id: "soporte", label: "Hablar con soporte", description: "Ayuda con un trabajo o un pago.", icon: "support_agent", href: "/soporte" },
  ],
};

const ESTADO: Record<EstadoActividad, { label: string; tone: BadgeTone; icon: string }> = {
  pendiente: { label: "Por responder", tone: "accent", icon: "schedule" },
  cotizando: { label: "Cotizando", tone: "neutral", icon: "request_quote" },
  agendado: { label: "Agendado", tone: "primary", icon: "event" },
  en_curso: { label: "En curso", tone: "secondary", icon: "construction" },
  completado: { label: "Completado", tone: "secondary", icon: "task_alt" },
};

/* ------------------------------- Formatos -------------------------------- */

const TIME_ZONE = "America/Santiago";
const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
const numero = new Intl.NumberFormat("es-CL");
const fecha = new Intl.DateTimeFormat("es-CL", { weekday: "short", day: "numeric", month: "short", timeZone: TIME_ZONE });
const hora = new Intl.DateTimeFormat("es-CL", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE });

function formatearValor(value: number, format: FormatoIndicador): string {
  if (format === "clp") return clp.format(value);
  if (format === "calificacion") return `${value.toFixed(1)} / 5`;
  return numero.format(value);
}

function formatearFecha(iso: string): string {
  const d = new Date(iso);
  return `${fecha.format(d)} · ${hora.format(d)}`;
}

function toActividadView(a: IActividad) {
  return {
    id: a.id,
    title: a.title,
    counterpart: a.counterpart,
    location: a.location,
    date: formatearFecha(a.date),
    dateTime: a.date,
    amount: a.amount === undefined ? undefined : clp.format(a.amount),
    status: ESTADO[a.status],
  };
}

/* -------------------------------- Lógica --------------------------------- */

/**
 * Lógica (servidor) del panel de inicio: usuario + resumen ya formateado para la vista.
 * Es una función async normal y no un hook, porque se usa desde un Server Component async.
 */
export async function getDashboardContent() {
  const user = await getCurrentUser();
  const token = await getSessionToken();
  const state = await obtenerResumenDashboardUseCase(user.role, new DashboardApiRepository(token));

  if (state.status === "unauthorized") redirect(LOGIN_PATH);

  const firstName = (user.displayName || user.email).split(/\s+/)[0];

  return {
    greeting: `Hola, ${firstName}`,
    ...ENCABEZADO[user.role],
    acciones: ACCIONES[user.role],
    errorMessage: state.status === "error" ? state.message : undefined,
    indicadores:
      state.status === "ok"
        ? state.resumen.indicadores.map((i) => ({ ...i, display: formatearValor(i.value, i.format) }))
        : [],
    actividades: state.status === "ok" ? state.resumen.actividades.map(toActividadView) : [],
    actividadesTitle: user.role === "pro" ? "Tus trabajos" : "Tus servicios",
  };
}
