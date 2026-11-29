import type { IResumenDashboard } from "../../interfaces/i.resumen.dashboard";

/** Respuesta del backend al pedir el resumen del panel. */
export type IObtenerResumenDtoOutput =
  | { ok: true; resumen: IResumenDashboard }
  | { ok: false; reason: "unauthorized" | "unavailable" };
