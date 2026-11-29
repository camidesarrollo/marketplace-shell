"use server";

import { iniciarSesionUseCase } from "../../application/use-cases/iniciar.sesion.use.case";
import type { ILoginFormValues } from "../../domain/interfaces/i.login.form";
import type { ILoginState } from "../../domain/interfaces/i.login.state";
import { LoginApiRepository } from "../../infrastructure/repositories/login.api.repository";
import { CookieSessionStore } from "@/modules/sesion/infrastructure/session/cookie.session.store";

/** Extrae los valores crudos del FormData enviado por el formulario. */
function readLoginFormData(formData: FormData): ILoginFormValues {
  const str = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    role: str("role") === "pro" ? "pro" : "client",
    email: str("email"),
    password: str("password"),
    rememberMe: formData.get("rememberMe") === "on",
  };
}

/**
 * Server Action (adaptador de Next.js): recibe el FormData del formulario,
 * conecta el repositorio y el almacén de sesión reales y delega en el caso de uso.
 */
export async function iniciarSesionAction(_prev: ILoginState, formData: FormData): Promise<ILoginState> {
  return iniciarSesionUseCase(readLoginFormData(formData), new LoginApiRepository(), new CookieSessionStore());
}
