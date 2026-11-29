import { z } from "zod";
import { CATEGORIES, COMMUNES } from "../constants/registro.catalogos";
import type { IRegistrarUsuarioDtoInput } from "../dto/input/i.registrar.usuario.dto.input";
import type { IRegistroFormValues, RegistroErrors, RegistroField } from "../interfaces/i.registro.form";
import { isPasswordValid } from "../rules/password.rules";
import { normalizeChileanMobile } from "../rules/telefono.rules";

/**
 * Esquema zod del registro. El mismo esquema valida en el cliente
 * (feedback inmediato) y en el servidor (fuente de verdad).
 */

const COMMUNE_VALUES = COMMUNES.map((c) => c.value) as [string, ...string[]];
const CATEGORY_VALUES = CATEGORIES.map((c) => c.value) as [string, ...string[]];

const MESSAGES = {
  fullNameRequired: "Por favor ingresa tu nombre completo.",
  fullNameTwoWords: "Ingresa tu nombre y apellido.",
  fullNameMax: "El nombre es demasiado largo.",
  phone: "Ingresa un número telefónico válido.",
  email: "Ingresa un formato de correo electrónico válido.",
  password: "La contraseña debe cumplir con los requisitos mínimos.",
  commune: "Selecciona tu comuna.",
  category: "Selecciona tu especialidad.",
  addressMax: "La dirección es demasiado larga.",
  licenseMax: "El número de licencia es demasiado largo.",
  terms: "Debes aceptar los términos y condiciones para continuar.",
} as const;

const fullNameSchema = z
  .string()
  .trim()
  .min(1, { error: MESSAGES.fullNameRequired, abort: true })
  .max(80, MESSAGES.fullNameMax)
  .refine((v) => v.split(/\s+/).length >= 2, MESSAGES.fullNameTwoWords)
  .transform((v) => v.replace(/\s+/g, " "));

/** Valida y deja el teléfono normalizado como "+56 9 XXXX XXXX". */
const phoneSchema = z.string().transform((value, ctx) => {
  const normalized = normalizeChileanMobile(value);
  if (!normalized) {
    ctx.addIssue({ code: "custom", message: MESSAGES.phone });
    return z.NEVER;
  }
  return normalized;
});

const emailSchema = z.string().trim().toLowerCase().pipe(z.email(MESSAGES.email));

const passwordSchema = z.string().refine(isPasswordValid, MESSAGES.password);

const baseSchema = z.object({
  fullName: fullNameSchema,
  phone: phoneSchema,
  email: emailSchema,
  password: passwordSchema,
  acceptTerms: z.literal(true, MESSAGES.terms),
  acceptPromos: z.boolean(),
});

const clientSchema = baseSchema.extend({
  role: z.literal("client"),
  commune: z.enum(COMMUNE_VALUES, MESSAGES.commune),
  address: z.string().trim().max(120, MESSAGES.addressMax),
});

const proSchema = baseSchema.extend({
  role: z.literal("pro"),
  category: z.enum(CATEGORY_VALUES, MESSAGES.category),
  license: z.string().trim().max(40, MESSAGES.licenseMax),
});

/** Esquema completo: los campos exigidos dependen del perfil elegido. */
export const registroSchema = z.discriminatedUnion("role", [clientSchema, proSchema]);

/** Datos ya validados y normalizados (salida de zod). */
export type RegistroData = z.output<typeof registroSchema>;

/** Convierte un error de zod en { campo: primer mensaje }. */
export function toFieldErrors(error: z.ZodError): RegistroErrors {
  const { fieldErrors } = z.flattenError(error);
  const errors: RegistroErrors = {};
  for (const [field, messages] of Object.entries(fieldErrors) as [RegistroField, string[] | undefined][]) {
    if (messages?.[0]) errors[field] = messages[0];
  }
  return errors;
}

/** Valida los valores del formulario y devuelve los errores por campo (vacío si es válido). */
export function validateRegistro(values: IRegistroFormValues): RegistroErrors {
  const result = registroSchema.safeParse(values);
  return result.success ? {} : toFieldErrors(result.error);
}

/** Mapea los datos validados al DTO que espera el backend. */
export function toRegistrarUsuarioDto(data: RegistroData): IRegistrarUsuarioDtoInput {
  const base = {
    role: data.role,
    fullName: data.fullName,
    phone: data.phone,
    email: data.email,
    password: data.password,
    acceptPromos: data.acceptPromos,
  };
  return data.role === "client"
    ? { ...base, commune: data.commune, address: data.address || undefined }
    : { ...base, category: data.category, license: data.license || undefined };
}
