import "server-only";

import type { IRegistrarUsuarioDtoInput } from "../../domain/dto/input/i.registrar.usuario.dto.input";
import type { IRegistrarUsuarioDtoOutput } from "../../domain/dto/output/i.registrar.usuario.dto.output";
import type { IRegistroRepository } from "../../domain/interfaces/i.registro.repository";

/**
 * Implementación HTTP del repositorio de registro.
 *
 * Requiere `MARKETPLACE_API_URL` (ej. https://api.hogarconecta.cl). Endpoint esperado:
 * `POST {MARKETPLACE_API_URL}/auth/register`
 *  - 201 `{ id }`             → registro creado
 *  - 409                      → el correo ya existe
 *  - 400/422 `{ message }`    → datos inválidos
 *
 * Sin `MARKETPLACE_API_URL`, en desarrollo se simula la respuesta
 * (el correo `existe@hogarconecta.cl` devuelve "correo ya registrado").
 */
export class RegistroApiRepository implements IRegistroRepository {
  constructor(private readonly baseUrl = process.env.MARKETPLACE_API_URL) {}

  async registrarUsuario(input: IRegistrarUsuarioDtoInput): Promise<IRegistrarUsuarioDtoOutput> {
    if (!this.baseUrl) {
      if (process.env.NODE_ENV !== "production") return simularRegistro(input);
      console.error("[RegistroApiRepository] MARKETPLACE_API_URL no está configurada");
      return { ok: false, reason: "unavailable" };
    }

    try {
      const res = await fetch(new URL("/auth/register", this.baseUrl), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 409) return { ok: false, reason: "email_exists" };
      if (res.status === 400 || res.status === 422) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        return { ok: false, reason: "invalid", message: body.message };
      }
      if (!res.ok) {
        console.error(`[RegistroApiRepository] respuesta inesperada ${res.status}`);
        return { ok: false, reason: "unavailable" };
      }

      const body = (await res.json().catch(() => ({}))) as { id?: string };
      return { ok: true, userId: body.id ?? "" };
    } catch (error) {
      console.error("[RegistroApiRepository] error de red", error);
      return { ok: false, reason: "unavailable" };
    }
  }
}

async function simularRegistro(input: IRegistrarUsuarioDtoInput): Promise<IRegistrarUsuarioDtoOutput> {
  await new Promise((r) => setTimeout(r, 900));
  if (input.email === "existe@hogarconecta.cl") return { ok: false, reason: "email_exists" };
  return { ok: true, userId: `dev-${Date.now()}` };
}
