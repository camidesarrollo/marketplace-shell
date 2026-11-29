/** Contrato para persistir la sesión del usuario (cookie, storage, etc.). */
export interface ISessionStore {
  /**
   * Guarda el token de sesión.
   * @param persistent `true` = sobrevive al cierre del navegador ("Recordarme en este equipo").
   */
  save(token: string, persistent: boolean): Promise<void>;
  /** Devuelve el token guardado, o `undefined` si no hay sesión. */
  read(): Promise<string | undefined>;
  /** Elimina la sesión (cerrar sesión). */
  clear(): Promise<void>;
}
