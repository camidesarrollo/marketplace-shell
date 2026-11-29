"use server";

import { redirect } from "next/navigation";
import { cerrarSesionUseCase } from "../../application/use-cases/cerrar.sesion.use.case";
import { LOGIN_PATH } from "../../domain/constants/sesion.constants";
import { CookieSessionStore } from "../../infrastructure/session/cookie.session.store";

/** Server Action: cierra la sesión y vuelve al login. */
export async function cerrarSesionAction(): Promise<void> {
  await cerrarSesionUseCase(new CookieSessionStore());
  redirect(LOGIN_PATH);
}
