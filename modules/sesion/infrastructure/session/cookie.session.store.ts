import "server-only";

import { cookies } from "next/headers";
import { REMEMBER_ME_MAX_AGE, SESSION_COOKIE } from "../../domain/constants/sesion.constants";
import type { ISessionStore } from "../../domain/interfaces/i.session.store";

/**
 * Guarda el token en una cookie httpOnly (no accesible desde JavaScript del navegador).
 * `save` y `clear` sólo funcionan dentro de una Server Action o Route Handler.
 */
export class CookieSessionStore implements ISessionStore {
  async save(token: string, persistent: boolean): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      // Sin maxAge la cookie muere al cerrar el navegador.
      ...(persistent ? { maxAge: REMEMBER_ME_MAX_AGE } : {}),
    });
  }

  async read(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(SESSION_COOKIE)?.value || undefined;
  }

  async clear(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
  }
}
