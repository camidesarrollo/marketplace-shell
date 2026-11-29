import type { IResumenDashboard } from "./i.resumen.dashboard";

/** Resultado del caso de uso "obtener resumen del panel" que consume la vista. */
export type IDashboardState =
  | { status: "ok"; resumen: IResumenDashboard }
  | { status: "unauthorized" }
  | { status: "error"; message: string };
