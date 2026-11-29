import type { IRegistrarUsuarioDtoInput } from "../dto/input/i.registrar.usuario.dto.input";
import type { IRegistrarUsuarioDtoOutput } from "../dto/output/i.registrar.usuario.dto.output";

/** Contrato de acceso a datos del registro (lo implementa la capa de infraestructura). */
export interface IRegistroRepository {
  registrarUsuario(input: IRegistrarUsuarioDtoInput): Promise<IRegistrarUsuarioDtoOutput>;
}
