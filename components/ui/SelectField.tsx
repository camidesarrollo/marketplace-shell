import { useId, type ReactNode, type Ref, type SelectHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";
import { FieldShell, fieldControlClasses } from "./TextField";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label: ReactNode;
  options: SelectOption[];
  /** Opción vacía inicial (ej. "Selecciona una comuna") */
  placeholder?: string;
  icon?: string;
  error?: string;
  hint?: ReactNode;
  containerClassName?: string;
  ref?: Ref<HTMLSelectElement>;
}

export function SelectField({
  label,
  options,
  placeholder,
  icon,
  error,
  hint,
  id: idProp,
  className,
  containerClassName,
  ref,
  ...rest
}: Readonly<SelectFieldProps>) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <FieldShell id={id} label={label} hint={hint} error={error} className={containerClassName}>
      <div className="relative flex items-center">
        {icon && (
          <Icon
            name={icon}
            size="md"
            className={cn("pointer-events-none absolute left-4", error ? "text-error" : "text-on-surface-variant")}
          />
        )}
        <select
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(fieldControlClasses(Boolean(error), Boolean(icon)), "cursor-pointer appearance-none pr-11", className)}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="expand_more" size="md" className="pointer-events-none absolute right-4 text-on-surface-variant" />
      </div>
    </FieldShell>
  );
}
