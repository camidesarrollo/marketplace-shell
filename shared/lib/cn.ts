export type ClassValue = string | number | bigint | boolean | null | undefined;

/** Une clases condicionales: cn("a", cond && "b") */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
