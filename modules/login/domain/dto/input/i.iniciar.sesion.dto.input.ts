import type { LoginRole } from "../../interfaces/i.login.form";

/** Payload que se envía al backend para iniciar sesión (datos ya validados y normalizados). */
export interface IIniciarSesionDtoInput {
  role: LoginRole;
  email: string;
  password: string;
  rememberMe: boolean;
}
