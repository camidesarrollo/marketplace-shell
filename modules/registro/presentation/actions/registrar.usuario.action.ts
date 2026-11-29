"use server";

import { registrarUsuarioUseCase } from "../../application/use-cases/registrar.usuario.use.case";
import type { IRegistroFormValues } from "../../domain/interfaces/i.registro.form";
import type { IRegistroState } from "../../domain/interfaces/i.registro.state";
import { RegistroApiRepository } from "../../infrastructure/repositories/registro.api.repository";

/** Extrae los valores crudos del FormData enviado por el formulario. */
function readRegistroFormData(formData: FormData): IRegistroFormValues {
  const str = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    role: str("role") === "pro" ? "pro" : "client",
    fullName: str("fullName"),
    phone: str("phone"),
    email: str("email"),
    password: str("password"),
    commune: str("commune"),
    address: str("address"),
    category: str("category"),
    license: str("license"),
    acceptTerms: formData.get("acceptTerms") === "on",
    acceptPromos: formData.get("acceptPromos") === "on",
  };
}

/**
 * Server Action (adaptador de Next.js): recibe el FormData del formulario,
 * conecta el repositorio real y delega en el caso de uso.
 */
export async function registrarUsuarioAction(_prev: IRegistroState, formData: FormData): Promise<IRegistroState> {
  return registrarUsuarioUseCase(readRegistroFormData(formData), new RegistroApiRepository());
}
