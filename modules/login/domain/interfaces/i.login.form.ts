/** Perfil con el que el usuario ingresa a la plataforma. */
export type LoginRole = "client" | "pro";

/** Valores del formulario de inicio de sesión tal como los edita el usuario (antes de validar). */
export interface ILoginFormValues {
  role: LoginRole;
  email: string;
  password: string;
  rememberMe: boolean;
}

export type LoginField = keyof ILoginFormValues;

/** Errores por campo: { campo: mensaje }. */
export type LoginErrors = Partial<Record<LoginField, string>>;
