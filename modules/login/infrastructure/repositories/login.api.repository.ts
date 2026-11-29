import "server-only";

import type { IIniciarSesionDtoInput } from "../../domain/dto/input/i.iniciar.sesion.dto.input";
import type { IIniciarSesionDtoOutput } from "../../domain/dto/output/i.iniciar.sesion.dto.output";
import type { ILoginRepository } from "../../domain/interfaces/i.login.repository";
import { crearTokenDev } from "@/modules/sesion/infrastructure/dev/dev.token";

/**
 * Implementación HTTP del repositorio de inicio de sesión.
 *
 * Requiere `MARKETPLACE_API_URL` (ej. https://api.hogarconecta.cl). Endpoint esperado:
 * `POST {MARKETPLACE_API_URL}/auth/login`
 *  - 200 `{ token, displayName }` → sesión iniciada
 *  - 401                          → credenciales incorrectas
 *  - 400/422 `{ message }`        → datos inválidos
 *
 * Sin `MARKETPLACE_API_URL`, en desarrollo se simula la respuesta
 * (la contraseña `incorrecta1` devuelve "credenciales incorrectas").
 */
export class LoginApiRepository implements ILoginRepository {
  constructor(private readonly baseUrl = process.env.MARKETPLACE_API_URL) {}

  async iniciarSesion(input: IIniciarSesionDtoInput): Promise<IIniciarSesionDtoOutput> {
    if (!this.baseUrl) {
      if (process.env.NODE_ENV !== "production") return simularInicioSesion(input);
      console.error("[LoginApiRepository] MARKETPLACE_API_URL no está configurada");
      return { ok: false, reason: "unavailable" };
    }

    try {
      const res = await fetch(new URL("/auth/login", this.baseUrl), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 401) return { ok: false, reason: "invalid_credentials" };
      if (res.status === 400 || res.status === 422) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        return { ok: false, reason: "invalid", message: body.message };
      }
      if (!res.ok) {
        console.error(`[LoginApiRepository] respuesta inesperada ${res.status}`);
        return { ok: false, reason: "unavailable" };
      }

      const body = (await res.json().catch(() => ({}))) as { token?: string; displayName?: string };
      if (!body.token) {
        console.error("[LoginApiRepository] respuesta sin token");
        return { ok: false, reason: "unavailable" };
      }
      return { ok: true, token: body.token, displayName: body.displayName ?? nombreDesdeCorreo(input.email) };
    } catch (error) {
      console.error("[LoginApiRepository] error de red", error);
      return { ok: false, reason: "unavailable" };
    }
  }
}

/** "carlos.mendoza@x.cl" → "Carlos". */
function nombreDesdeCorreo(email: string): string {
  const first = email.split("@")[0]?.split(/[._-]/)[0] ?? "";
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : "";
}

async function simularInicioSesion(input: IIniciarSesionDtoInput): Promise<IIniciarSesionDtoOutput> {
  await new Promise((r) => setTimeout(r, 900));
  if (input.password === "incorrecta1") return { ok: false, reason: "invalid_credentials" };
  const displayName = nombreDesdeCorreo(input.email);
  // El token falso lleva el usuario dentro para que la simulación de /auth/me lo reconozca.
  return { ok: true, token: crearTokenDev({ email: input.email, role: input.role, displayName }), displayName };
}
