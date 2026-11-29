import type { ISessionStore } from "../../domain/interfaces/i.session.store";

/**
 * Caso de uso: cerrar sesión.
 * Hoy sólo borra la sesión local. Cuando exista la API, aquí también se avisará al backend
 * para invalidar el token (agregando un repositorio como dependencia).
 */
export async function cerrarSesionUseCase(sessionStore: ISessionStore): Promise<void> {
  await sessionStore.clear();
}
