/** Respuesta del backend al registrar un usuario. */
export type IRegistrarUsuarioDtoOutput =
  | { ok: true; userId: string }
  | { ok: false; reason: "email_exists" | "invalid" | "unavailable"; message?: string };
