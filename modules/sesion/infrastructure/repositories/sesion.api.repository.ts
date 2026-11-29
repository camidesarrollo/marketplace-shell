import "server-only";

import type { IObtenerUsuarioDtoOutput } from "../../domain/dto/output/i.obtener.usuario.dto.output";
import type { ISesionRepository } from "../../domain/interfaces/i.sesion.repository";
import { leerTokenDev } from "../dev/dev.token";

/**
 * Implementación HTTP del repositorio de sesión.
 *
 * Requiere `MARKETPLACE_API_URL`. Endpoint esperado:
 * `GET {MARKETPLACE_API_URL}/auth/me` con `Authorization: Bearer <token>`
 *  - 200 `{ email, role, displayName }` → token válido
 *  - 401                                → token inválido o vencido
 *
 * Sin `MARKETPLACE_API_URL`, en desarrollo se lee el usuario del token falso creado por el login simulado.
 */
export class SesionApiRepository implements ISesionRepository {
  constructor(private readonly baseUrl = process.env.MARKETPLACE_API_URL) {}

  async obtenerUsuario(token: string): Promise<IObtenerUsuarioDtoOutput> {
    if (!this.baseUrl) {
      if (process.env.NODE_ENV !== "production") {
        const user = leerTokenDev(token);
        return user ? { ok: true, user } : { ok: false, reason: "unauthorized" };
      }
      console.error("[SesionApiRepository] MARKETPLACE_API_URL no está configurada");
      return { ok: false, reason: "unavailable" };
    }

    try {
      const res = await fetch(new URL("/auth/me", this.baseUrl), {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 401 || res.status === 403) return { ok: false, reason: "unauthorized" };
      if (!res.ok) {
        console.error(`[SesionApiRepository] respuesta inesperada ${res.status}`);
        return { ok: false, reason: "unavailable" };
      }

      const body = (await res.json().catch(() => ({}))) as { email?: string; role?: string; displayName?: string };
      if (!body.email || (body.role !== "client" && body.role !== "pro")) {
        console.error("[SesionApiRepository] respuesta con formato inválido");
        return { ok: false, reason: "unavailable" };
      }
      return { ok: true, user: { email: body.email, role: body.role, displayName: body.displayName ?? "" } };
    } catch (error) {
      console.error("[SesionApiRepository] error de red", error);
      return { ok: false, reason: "unavailable" };
    }
  }
}
