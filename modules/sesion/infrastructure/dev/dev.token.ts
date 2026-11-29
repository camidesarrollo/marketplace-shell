import "server-only";

import type { IUsuarioSesion } from "../../domain/interfaces/i.usuario.sesion";

/**
 * Tokens falsos SÓLO para desarrollo sin backend (`MARKETPLACE_API_URL` vacío).
 * El token lleva el usuario codificado en base64url para que la simulación de
 * `/auth/me` pueda "recordarlo". No está firmado: jamás usar en producción.
 */
const PREFIX = "dev.";

export function crearTokenDev(user: IUsuarioSesion): string {
  return PREFIX + Buffer.from(JSON.stringify(user)).toString("base64url");
}

export function leerTokenDev(token: string): IUsuarioSesion | null {
  if (!token.startsWith(PREFIX)) return null;
  try {
    const data = JSON.parse(Buffer.from(token.slice(PREFIX.length), "base64url").toString("utf8")) as Partial<IUsuarioSesion>;
    if (typeof data.email !== "string" || typeof data.displayName !== "string") return null;
    if (data.role !== "client" && data.role !== "pro") return null;
    return { email: data.email, role: data.role, displayName: data.displayName };
  } catch {
    return null;
  }
}
