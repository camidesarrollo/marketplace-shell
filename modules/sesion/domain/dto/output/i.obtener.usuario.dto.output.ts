import type { IUsuarioSesion } from "../../interfaces/i.usuario.sesion";

/** Respuesta del backend al consultar el usuario dueño de un token. */
export type IObtenerUsuarioDtoOutput =
  | { ok: true; user: IUsuarioSesion }
  | { ok: false; reason: "unauthorized" | "unavailable" };
