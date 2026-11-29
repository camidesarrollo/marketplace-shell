import type { RegistroErrors, RegistroRole } from "./i.registro.form";

/** Resultado del caso de uso "registrar usuario" que consume la vista. */
export type IRegistroState =
  | { status: "idle" }
  | { status: "invalid"; errors: RegistroErrors }
  | { status: "email_exists"; email: string }
  | { status: "error"; message: string }
  | { status: "success"; email: string; role: RegistroRole };

export const initialRegistroState: IRegistroState = { status: "idle" };
