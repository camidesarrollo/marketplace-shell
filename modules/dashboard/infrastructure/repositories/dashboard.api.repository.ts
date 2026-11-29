import "server-only";

import type { IObtenerResumenDtoInput } from "../../domain/dto/input/i.obtener.resumen.dto.input";
import type { IObtenerResumenDtoOutput } from "../../domain/dto/output/i.obtener.resumen.dto.output";
import type { IDashboardRepository } from "../../domain/interfaces/i.dashboard.repository";
import type { IResumenDashboard } from "../../domain/interfaces/i.resumen.dashboard";
import { simularResumen } from "./dashboard.simulacion";

/**
 * Implementación HTTP del repositorio del panel.
 *
 * Requiere `MARKETPLACE_API_URL`. Endpoint esperado:
 * `GET {MARKETPLACE_API_URL}/dashboard/resumen?role=client|pro` con `Authorization: Bearer <token>`
 *  - 200 `IResumenDashboard` → `{ indicadores: [...], actividades: [...] }`
 *  - 401                     → token inválido o vencido
 *
 * Sin `MARKETPLACE_API_URL`, en desarrollo devuelve datos de ejemplo.
 */
export class DashboardApiRepository implements IDashboardRepository {
  constructor(
    private readonly token: string,
    private readonly baseUrl = process.env.MARKETPLACE_API_URL,
  ) {}

  async obtenerResumen(input: IObtenerResumenDtoInput): Promise<IObtenerResumenDtoOutput> {
    if (!this.baseUrl) {
      if (process.env.NODE_ENV !== "production") return simularResumen(input.role);
      console.error("[DashboardApiRepository] MARKETPLACE_API_URL no está configurada");
      return { ok: false, reason: "unavailable" };
    }

    try {
      const url = new URL("/dashboard/resumen", this.baseUrl);
      url.searchParams.set("role", input.role);

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${this.token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 401 || res.status === 403) return { ok: false, reason: "unauthorized" };
      if (!res.ok) {
        console.error(`[DashboardApiRepository] respuesta inesperada ${res.status}`);
        return { ok: false, reason: "unavailable" };
      }

      const body = (await res.json().catch(() => null)) as Partial<IResumenDashboard> | null;
      if (!body || !Array.isArray(body.indicadores) || !Array.isArray(body.actividades)) {
        console.error("[DashboardApiRepository] respuesta con formato inválido");
        return { ok: false, reason: "unavailable" };
      }
      return { ok: true, resumen: { indicadores: body.indicadores, actividades: body.actividades } };
    } catch (error) {
      console.error("[DashboardApiRepository] error de red", error);
      return { ok: false, reason: "unavailable" };
    }
  }
}
