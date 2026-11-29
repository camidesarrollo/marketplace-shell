import type { IObtenerUsuarioDtoOutput } from "../dto/output/i.obtener.usuario.dto.output";

/** Contrato de acceso a datos de la sesión (lo implementa la capa de infraestructura). */
export interface ISesionRepository {
  /** Valida el token contra el backend y devuelve el usuario dueño. */
  obtenerUsuario(token: string): Promise<IObtenerUsuarioDtoOutput>;
}
