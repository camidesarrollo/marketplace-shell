import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

/** Clases compartidas por TextField y SelectField (DESIGN.md › Campos de Entrada). */
export function fieldControlClasses(hasError: boolean, hasIcon: boolean) {
  return cn(
    "h-12 w-full rounded-full border-[1.5px] bg-surface-container-lowest text-body-md text-on-surface shadow-sm",
    "placeholder:text-outline transition-all",
    "focus:outline-none focus:border-secondary focus:shadow-focus",
    "disabled:cursor-not-allowed disabled:opacity-60",
    hasIcon ? "pl-11" : "pl-5",
    hasError ? "border-error/60 bg-error-container/40 text-error" : "border-transparent",
  );
}

export interface FieldShellProps {
  id: string;
  label: ReactNode;
  /** Texto a la derecha de la etiqueta (ej. "Fuerza: Segura") */
  labelAside?: ReactNode;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function FieldShell({ id, label, labelAside, hint, error, children, footer, className }: Readonly<FieldShellProps>) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-label-sm font-semibold text-on-surface">
          {label}
        </label>
        {labelAside}
      </div>
      {children}
      {footer}
      {error ? (
        <p id={`${id}-error`} className="pl-1 text-label-sm font-medium text-error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="pl-1 text-label-sm font-normal text-on-surface-variant">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: ReactNode;
  /** Material Symbol a la izquierda */
  icon?: string;
  error?: string;
  hint?: ReactNode;
  labelAside?: ReactNode;
  /** Elemento a la derecha dentro del campo (ej. botón ver contraseña) */
  trailing?: ReactNode;
  /** Contenido bajo el campo, antes del error (ej. medidor de fuerza) */
  footer?: ReactNode;
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function TextField({
  label,
  icon,
  error,
  hint,
  labelAside,
  trailing,
  footer,
  id: idProp,
  className,
  containerClassName,
  ref,
  ...rest
}: Readonly<TextFieldProps>) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <FieldShell
      id={id}
      label={label}
      labelAside={labelAside}
      hint={hint}
      error={error}
      footer={footer}
      className={containerClassName}
    >
      <div className="relative flex items-center">
        {icon && (
          <Icon
            name={icon}
            size="md"
            className={cn("pointer-events-none absolute left-4", error ? "text-error" : "text-on-surface-variant")}
          />
        )}
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(fieldControlClasses(Boolean(error), Boolean(icon)), trailing ? "pr-12" : "pr-5", className)}
          {...rest}
        />
        {trailing && <div className="absolute right-3 flex items-center">{trailing}</div>}
      </div>
    </FieldShell>
  );
}
