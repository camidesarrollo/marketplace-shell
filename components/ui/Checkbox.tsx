import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { cn } from "@/shared/lib/cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  description?: ReactNode;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * Checkbox (DESIGN.md › Checkboxes): radio 6px, borde 2px; activo en verde turquesa
 * con check blanco centrado.
 */
export function Checkbox({ label, description, error, id: idProp, className, ref, ...rest }: Readonly<CheckboxProps>) {
  const autoId = useId();
  const id = idProp ?? autoId;
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-3">
        <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(
              "peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border-2 bg-surface-container-lowest transition-colors",
              "checked:border-secondary checked:bg-secondary",
              "focus-visible:outline-none focus-visible:shadow-focus",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error ? "border-error" : "border-outline-variant group-hover:border-outline",
            )}
            {...rest}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 scale-50 text-white opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="text-body-sm leading-snug text-on-surface-variant">
          {label}
          {description && <span className="mt-0.5 block text-outline">{description}</span>}
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1 pl-8 text-label-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
