import type { ISesionRepository } from "../../domain/interfaces/i.sesion.repository";
import type { ISesionState } from "../../domain/interfaces/i.sesion.state";
import type { ISessionStore } from "../../domain/interfaces/i.session.store";

/**
 * Caso de uso: obtener el usuario autenticado.
 * 1. Lee el token guardado.
 * 2. Lo valida contra el backend (la cookie por sí sola no prueba nada: podría estar vencida o ser falsa).
 * 3. Traduce la respuesta a un estado.
 */
export async function obtenerUsuarioActualUseCase(
  sessionStore: ISessionStore,
  repository: ISesionRepository,
): Promise<ISesionState> {
  const token = await sessionStore.read();
  if (!token) return { status: "anonymous" };

  const result = await repository.obtenerUsuario(token);
  if (result.ok) return { status: "authenticated", user: result.user };
  return result.reason === "unauthorized" ? { status: "anonymous" } : { status: "unavailable" };
}
