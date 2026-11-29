/** Respuesta del backend al iniciar sesión. */
export type IIniciarSesionDtoOutput =
  | { ok: true; token: string; displayName: string }
  | { ok: false; reason: "invalid_credentials" | "invalid" | "unavailable"; message?: string };
