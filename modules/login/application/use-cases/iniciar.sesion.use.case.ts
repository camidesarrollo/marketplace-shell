import type { ILoginFormValues } from "../../domain/interfaces/i.login.form";
import type { ILoginRepository } from "../../domain/interfaces/i.login.repository";
import type { ILoginState } from "../../domain/interfaces/i.login.state";
import type { ISessionStore } from "@/modules/sesion/domain/interfaces/i.session.store";
import { loginSchema, toFieldErrors, toIniciarSesionDto } from "../../domain/schemas/login.schema";

const MSG_INVALIDO = "Revisa los datos ingresados e inténtalo nuevamente.";
const MSG_NO_DISPONIBLE = "No pudimos iniciar tu sesión en este momento. Inténtalo nuevamente en unos minutos.";

/**
 * Caso de uso: iniciar sesión.
 * 1. Valida y normaliza con el esquema zod (nunca confiar sólo en la validación del cliente).
 * 2. Autentica contra el repositorio.
 * 3. Persiste la sesión (el token nunca viaja a la vista).
 * 4. Traduce la respuesta a un estado que entiende la vista.
 *
 * No conoce Next.js ni fetch: recibe sus dependencias por parámetro para poder probarlo aislado.
 */
export async function iniciarSesionUseCase(
  values: ILoginFormValues,
  repository: ILoginRepository,
  sessionStore: ISessionStore,
): Promise<ILoginState> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", errors: toFieldErrors(parsed.error) };

  const data = parsed.data;
  const result = await repository.iniciarSesion(toIniciarSesionDto(data));

  if (result.ok) {
    await sessionStore.save(result.token, data.rememberMe);
    return { status: "success", email: data.email, role: data.role, displayName: result.displayName };
  }

  switch (result.reason) {
    case "invalid_credentials":
      return { status: "invalid_credentials" };
    case "invalid":
      return { status: "error", message: result.message ?? MSG_INVALIDO };
    default:
      return { status: "error", message: MSG_NO_DISPONIBLE };
  }
}
