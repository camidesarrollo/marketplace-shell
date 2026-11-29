import type { IIniciarSesionDtoInput } from "../dto/input/i.iniciar.sesion.dto.input";
import type { IIniciarSesionDtoOutput } from "../dto/output/i.iniciar.sesion.dto.output";

/** Contrato de acceso a datos del inicio de sesión (lo implementa la capa de infraestructura). */
export interface ILoginRepository {
  iniciarSesion(input: IIniciarSesionDtoInput): Promise<IIniciarSesionDtoOutput>;
}
