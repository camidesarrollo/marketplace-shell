import type { IObtenerResumenDtoInput } from "../dto/input/i.obtener.resumen.dto.input";
import type { IObtenerResumenDtoOutput } from "../dto/output/i.obtener.resumen.dto.output";

/** Contrato de acceso a datos del panel (lo implementa la capa de infraestructura). */
export interface IDashboardRepository {
  obtenerResumen(input: IObtenerResumenDtoInput): Promise<IObtenerResumenDtoOutput>;
}
