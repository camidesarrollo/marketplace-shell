import { cn } from "@/shared/lib/cn";

export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SpinnerTone = "current" | "primary" | "secondary" | "accent" | "white";

const sizeClasses: Record<SpinnerSize, string> = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-8 w-8",
  xl: "h-12 w-12",
};

const toneClasses: Record<SpinnerTone, string> = {
  current: "text-current",
  primary: "text-primary-container",
  secondary: "text-secondary",
  accent: "text-accent",
  white: "text-white",
};

export interface SpinnerProps {
  size?: SpinnerSize;
  tone?: SpinnerTone;
  /** Texto para lectores de pantalla */
  label?: string;
  className?: string;
}

export function Spinner({ size = "md", tone = "current", label = "Cargando", className }: Readonly<SpinnerProps>) {
  return (
    <span role="status" className={cn("inline-flex items-center justify-center", className)}>
      <svg
        className={cn("animate-spin", sizeClasses[size], toneClasses[tone])}
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" fill="currentColor" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
