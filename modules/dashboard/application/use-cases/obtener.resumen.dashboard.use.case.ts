import type { RolUsuario } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";
import type { IDashboardRepository } from "../../domain/interfaces/i.dashboard.repository";
import type { IDashboardState } from "../../domain/interfaces/i.dashboard.state";

const MSG_NO_DISPONIBLE = "No pudimos cargar tu resumen en este momento. Inténtalo nuevamente en unos minutos.";

/**
 * Caso de uso: obtener el resumen del panel de inicio según el perfil.
 * Ordena las actividades de la más próxima / reciente a la más antigua.
 */
export async function obtenerResumenDashboardUseCase(
  role: RolUsuario,
  repository: IDashboardRepository,
): Promise<IDashboardState> {
  const result = await repository.obtenerResumen({ role });

  if (!result.ok) {
    return result.reason === "unauthorized" ? { status: "unauthorized" } : { status: "error", message: MSG_NO_DISPONIBLE };
  }

  const actividades = [...result.resumen.actividades].sort((a, b) => b.date.localeCompare(a.date));
  return { status: "ok", resumen: { ...result.resumen, actividades } };
}
