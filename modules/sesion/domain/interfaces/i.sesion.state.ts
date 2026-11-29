import type { IUsuarioSesion } from "./i.usuario.sesion";

/** Resultado de "¿quién es el usuario actual?". */
export type ISesionState =
  | { status: "authenticated"; user: IUsuarioSesion }
  /** No hay cookie, o el backend rechazó el token (expirado / inválido). */
  | { status: "anonymous" }
  /** No se pudo consultar el backend: no sabemos si la sesión es válida. */
  | { status: "unavailable" };
