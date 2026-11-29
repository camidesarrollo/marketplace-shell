/** Requisitos de contraseña: los usa el esquema zod y el medidor de fuerza de la UI. */
export const PASSWORD_RULES = [
  { id: "length", label: "8+ caracteres", test: (v: string) => v.length >= 8 },
  { id: "upper", label: "1 mayúscula", test: (v: string) => /[A-ZÁÉÍÓÚÑ]/.test(v) },
  { id: "number", label: "1 número o símbolo", test: (v: string) => /[0-9\W_]/.test(v) },
] as const;

export type PasswordStrength = { score: 0 | 1 | 2 | 3; label: string };

const STRENGTH_LABELS = ["Incompleta", "Débil", "Media", "Segura"];

export function getPasswordStrength(password: string): PasswordStrength {
  const score = PASSWORD_RULES.filter((r) => r.test(password)).length as 0 | 1 | 2 | 3;
  return { score, label: STRENGTH_LABELS[score] };
}

export function isPasswordValid(password: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(password));
}
