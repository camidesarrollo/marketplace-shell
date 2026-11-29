import "server-only";

import { getCurrentUser } from "@/modules/sesion/presentation/data/sesion.dal";
import { NAVEGACION } from "../../../domain/constants/navegacion";

/**
 * Lógica (servidor) del menú lateral: elige los enlaces según el perfil del usuario.
 * Es una función async normal y no un hook, porque se usa desde un Server Component async.
 */
export async function getSidebarNav() {
  const user = await getCurrentUser();
  return { items: NAVEGACION[user.role] };
}
