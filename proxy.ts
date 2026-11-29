import { NextResponse, type NextRequest } from "next/server";
import { LOGIN_PATH, SESSION_COOKIE } from "@/modules/sesion/domain/constants/sesion.constants";

/**
 * Proxy (antes "middleware"): corre ANTES de renderizar cada ruta privada.
 *
 * Es sólo un filtro rápido ("optimista"): si no hay cookie de sesión, ni siquiera intenta
 * renderizar y manda a /login. NO valida el token (eso lo hace `getCurrentUser()` contra la
 * API), porque el proxy se ejecuta en cada petición y prefetch y debe ser instantáneo.
 */
export function proxy(request: NextRequest) {
  if (!request.cookies.get(SESSION_COOKIE)?.value) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Rutas privadas. Al crear una sección nueva en app/(private), agrégala aquí.
  matcher: ["/dashboard/:path*"],
};
