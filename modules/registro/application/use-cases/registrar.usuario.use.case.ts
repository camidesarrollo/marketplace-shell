import type { IRegistroFormValues } from "../../domain/interfaces/i.registro.form";
import type { IRegistroRepository } from "../../domain/interfaces/i.registro.repository";
import type { IRegistroState } from "../../domain/interfaces/i.registro.state";
import { registroSchema, toFieldErrors, toRegistrarUsuarioDto } from "../../domain/schemas/registro.schema";

const MSG_INVALIDO = "Revisa los datos ingresados e inténtalo nuevamente.";
const MSG_NO_DISPONIBLE = "No pudimos crear tu cuenta en este momento. Inténtalo nuevamente en unos minutos.";

/**
 * Caso de uso: registrar un usuario.
 * 1. Valida y normaliza con el esquema zod (nunca confiar sólo en la validación del cliente).
 * 2. Llama al repositorio.
 * 3. Traduce la respuesta a un estado que entiende la vista.
 *
 * No conoce Next.js ni fetch: recibe el repositorio por parámetro para poder probarlo aislado.
 */
export async function registrarUsuarioUseCase(
  values: IRegistroFormValues,
  repository: IRegistroRepository,
): Promise<IRegistroState> {
  const parsed = registroSchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", errors: toFieldErrors(parsed.error) };

  const data = parsed.data;
  const result = await repository.registrarUsuario(toRegistrarUsuarioDto(data));

  if (result.ok) return { status: "success", email: data.email, role: data.role };

  switch (result.reason) {
    case "email_exists":
      return { status: "email_exists", email: data.email };
    case "invalid":
      return { status: "error", message: result.message ?? MSG_INVALIDO };
    default:
      return { status: "error", message: MSG_NO_DISPONIBLE };
  }
}
