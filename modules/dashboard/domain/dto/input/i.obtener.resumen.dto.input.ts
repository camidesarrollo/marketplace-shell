import type { RolUsuario } from "@/modules/sesion/domain/interfaces/i.usuario.sesion";

/** Parámetros para pedir el resumen del panel al backend. */
export interface IObtenerResumenDtoInput {
  role: RolUsuario;
}
