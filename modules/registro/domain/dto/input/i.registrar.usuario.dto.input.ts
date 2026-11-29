import type { RegistroRole } from "../../interfaces/i.registro.form";

/** Payload que se envía al backend para registrar un usuario (datos ya validados y normalizados). */
export interface IRegistrarUsuarioDtoInput {
  role: RegistroRole;
  fullName: string;
  /** Formato "+56 9 XXXX XXXX" */
  phone: string;
  email: string;
  password: string;
  /** Sólo clientes */
  commune?: string;
  address?: string;
  /** Sólo especialistas */
  category?: string;
  license?: string;
  acceptPromos: boolean;
}
