/** Perfil con el que se registra el usuario. */
export type RegistroRole = "client" | "pro";

/** Valores del formulario tal como los edita el usuario (antes de validar). */
export interface IRegistroFormValues {
  role: RegistroRole;
  fullName: string;
  phone: string;
  email: string;
  password: string;
  commune: string;
  address: string;
  category: string;
  license: string;
  acceptTerms: boolean;
  acceptPromos: boolean;
}

export type RegistroField = keyof IRegistroFormValues;

/** Errores por campo: { campo: mensaje }. */
export type RegistroErrors = Partial<Record<RegistroField, string>>;
