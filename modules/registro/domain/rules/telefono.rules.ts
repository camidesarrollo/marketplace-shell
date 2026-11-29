/** Normaliza un móvil chileno a "+56 9 XXXX XXXX"; devuelve null si no es válido. */
export function normalizeChileanMobile(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("56")) digits = digits.slice(2);
  if (digits.length !== 9 || !digits.startsWith("9")) return null;
  return `+56 9 ${digits.slice(1, 5)} ${digits.slice(5)}`;
}
