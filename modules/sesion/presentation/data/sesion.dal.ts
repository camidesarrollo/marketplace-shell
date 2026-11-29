import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { obtenerUsuarioActualUseCase } from "../../application/use-cases/obtener.usuario.actual.use.case";
import { LOGIN_PATH } from "../../domain/constants/sesion.constants";
import type { IUsuarioSesion } from "../../domain/interfaces/i.usuario.sesion";
import { SesionApiRepository } from "../../infrastructure/repositories/sesion.api.repository";
import { CookieSessionStore } from "../../infrastructure/session/cookie.session.store";

/**
 * Capa de Acceso a Datos (DAL) de la sesión: el ÚNICO lugar donde la zona privada
 * pregunta "¿quién es el usuario?".
 *
 * - `cache` (de React) hace que, en una misma petición, el sidebar, el header y la página
 *   compartan una sola consulta aunque los tres llamen a `getCurrentUser()`.
 * - Lee cookies, así que quien la use debe estar dentro de un `<Suspense>` (requisito de `cacheComponents`).
 * - Sin sesión válida redirige a /login; si el backend no responde lanza un error
 *   (lo muestra `app/(private)/error.tsx`).
 */
export const getCurrentUser = cache(async (): Promise<IUsuarioSesion> => {
  const state = await obtenerUsuarioActualUseCase(new CookieSessionStore(), new SesionApiRepository());

  if (state.status === "authenticated") return state.user;
  if (state.status === "anonymous") redirect(LOGIN_PATH);
  throw new Error("No pudimos verificar tu sesión. Inténtalo nuevamente en unos minutos.");
});

/**
 * Token de la sesión actual, para que otros repositorios llamen a la API en nombre del usuario.
 * Sólo en el servidor: el token nunca debe llegar al navegador.
 */
export const getSessionToken = cache(async (): Promise<string> => {
  await getCurrentUser(); // garantiza que la sesión sea válida
  const token = await new CookieSessionStore().read();
  if (!token) redirect(LOGIN_PATH);
  return token;
});
