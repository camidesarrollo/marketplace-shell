import { z } from "zod";
import type { IIniciarSesionDtoInput } from "../dto/input/i.iniciar.sesion.dto.input";
import type { ILoginFormValues, LoginErrors, LoginField } from "../interfaces/i.login.form";

/**
 * Esquema zod del inicio de sesión. El mismo esquema valida en el cliente
 * (feedback inmediato) y en el servidor (fuente de verdad).
 */

const PASSWORD_MIN = 8;

const MESSAGES = {
  emailRequired: "Ingresa tu correo electrónico.",
  email: "Ingresa un formato de correo válido (ej: usuario@dominio.com).",
  passwordRequired: "Ingresa tu contraseña.",
  passwordMin: `La contraseña debe tener al menos ${PASSWORD_MIN} caracteres.`,
} as const;

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: MESSAGES.emailRequired, abort: true })
  .pipe(z.email(MESSAGES.email));

const passwordSchema = z
  .string()
  .min(1, { error: MESSAGES.passwordRequired, abort: true })
  .min(PASSWORD_MIN, MESSAGES.passwordMin);

export const loginSchema = z.object({
  role: z.enum(["client", "pro"]),
  email: emailSchema,
  password: passwordSchema,
  rememberMe: z.boolean(),
});

/** Datos ya validados y normalizados (salida de zod). */
export type LoginData = z.output<typeof loginSchema>;

/** Convierte un error de zod en { campo: primer mensaje }. */
export function toFieldErrors(error: z.ZodError): LoginErrors {
  const { fieldErrors } = z.flattenError(error);
  const errors: LoginErrors = {};
  for (const [field, messages] of Object.entries(fieldErrors) as [LoginField, string[] | undefined][]) {
    if (messages?.[0]) errors[field] = messages[0];
  }
  return errors;
}

/** Valida los valores del formulario y devuelve los errores por campo (vacío si es válido). */
export function validateLogin(values: ILoginFormValues): LoginErrors {
  const result = loginSchema.safeParse(values);
  return result.success ? {} : toFieldErrors(result.error);
}

/** Mapea los datos validados al DTO que espera el backend. */
export function toIniciarSesionDto(data: LoginData): IIniciarSesionDtoInput {
  return { role: data.role, email: data.email, password: data.password, rememberMe: data.rememberMe };
}
