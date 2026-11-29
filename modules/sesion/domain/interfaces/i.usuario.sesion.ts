/** Perfil del usuario dentro de la plataforma. */
export type RolUsuario = "client" | "pro";

/**
 * Datos mínimos del usuario autenticado que necesita la interfaz.
 * Nunca incluye el token ni datos sensibles: esto puede llegar al navegador.
 */
export interface IUsuarioSesion {
  email: string;
  role: RolUsuario;
  displayName: string;
}
