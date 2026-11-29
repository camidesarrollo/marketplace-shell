import "server-only";

import type { RolUsuario } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";
import type { IObtenerResumenDtoOutput } from "../../domain/dto/output/i.obtener.resumen.dto.output";
import type { IResumenDashboard } from "../../domain/interfaces/i.resumen.dashboard";

/** Fecha ISO a `days` días de hoy, a la hora indicada. */
function diasDesdeHoy(days: number, hour = 10): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function resumenCliente(): IResumenDashboard {
  return {
    indicadores: [
      { id: "activos", label: "Servicios activos", value: 2, format: "numero", icon: "construction", helper: "1 visita esta semana" },
      { id: "custodia", label: "Fondos en custodia", value: 185000, format: "clp", icon: "account_balance_wallet", helper: "Se liberan al aprobar el trabajo" },
      { id: "completados", label: "Servicios completados", value: 7, format: "numero", icon: "task_alt", helper: "Desde que te uniste" },
      { id: "garantias", label: "Garantías vigentes", value: 3, format: "numero", icon: "verified_user", helper: "Cobertura de 6 meses" },
    ],
    actividades: [
      { id: "s-101", title: "Cambio de tablero eléctrico", counterpart: "Rodrigo Pérez · Técnico SEC", location: "Providencia", date: diasDesdeHoy(2, 9), status: "agendado", amount: 145000 },
      { id: "s-102", title: "Filtración bajo lavaplatos", counterpart: "Ana Muñoz · Gasfiter", location: "Providencia", date: diasDesdeHoy(0, 15), status: "en_curso", amount: 40000 },
      { id: "s-103", title: "Mantención aire acondicionado", counterpart: "3 especialistas cotizando", location: "Providencia", date: diasDesdeHoy(-1, 18), status: "cotizando" },
      { id: "s-098", title: "Instalación de lámparas LED", counterpart: "Rodrigo Pérez · Técnico SEC", location: "Providencia", date: diasDesdeHoy(-12, 11), status: "completado", amount: 60000 },
    ],
  };
}

function resumenEspecialista(): IResumenDashboard {
  return {
    indicadores: [
      { id: "nuevas", label: "Solicitudes nuevas", value: 5, format: "numero", icon: "inbox", helper: "En tu comuna y especialidad" },
      { id: "en-curso", label: "Trabajos en curso", value: 3, format: "numero", icon: "handyman", helper: "2 visitas agendadas" },
      { id: "balance", label: "Balance disponible", value: 412500, format: "clp", icon: "payments", helper: "Listo para transferir" },
      { id: "calificacion", label: "Calificación", value: 4.9, format: "calificacion", icon: "star", helper: "Basada en 38 reseñas" },
    ],
    actividades: [
      { id: "t-201", title: "Revisión de cortocircuito", counterpart: "Marcela R. · Cliente", location: "Ñuñoa", date: diasDesdeHoy(1, 10), status: "agendado", amount: 55000 },
      { id: "t-202", title: "Instalación de enchufes", counterpart: "Diego S. · Cliente", location: "Las Condes", date: diasDesdeHoy(0, 12), status: "en_curso", amount: 90000 },
      { id: "t-203", title: "Cambio de tablero eléctrico", counterpart: "Paula V. · Cliente", location: "Santiago Centro", date: diasDesdeHoy(-1, 17), status: "pendiente" },
      { id: "t-199", title: "Certificación TE1", counterpart: "Jorge L. · Cliente", location: "Vitacura", date: diasDesdeHoy(-6, 9), status: "completado", amount: 120000 },
    ],
  };
}

/** Datos de ejemplo para desarrollar sin backend. */
export async function simularResumen(role: RolUsuario): Promise<IObtenerResumenDtoOutput> {
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true, resumen: role === "pro" ? resumenEspecialista() : resumenCliente() };
}
