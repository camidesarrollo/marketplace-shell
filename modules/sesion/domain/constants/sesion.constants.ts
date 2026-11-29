/** Nombre de la cookie httpOnly que guarda el token de sesión. La leen el login, el proxy y la zona privada. */
export const SESSION_COOKIE = "hc_session";

/** Duración de la sesión con "Recordarme en este equipo" (segundos). */
export const REMEMBER_ME_MAX_AGE = 60 * 60 * 24 * 30;

/** Ruta pública a la que se envía a quien no tiene sesión. */
export const LOGIN_PATH = "/login";

/** Ruta de inicio de la zona privada. */
export const HOME_PATH = "/dashboard";
