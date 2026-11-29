import type { LoginErrors, LoginRole } from "./i.login.form";

/** Resultado del caso de uso "iniciar sesión" que consume la vista. */
export type ILoginState =
  | { status: "idle" }
  | { status: "invalid"; errors: LoginErrors }
  | { status: "invalid_credentials" }
  | { status: "error"; message: string }
  | { status: "success"; email: string; role: LoginRole; displayName: string };

export const initialLoginState: ILoginState = { status: "idle" };
