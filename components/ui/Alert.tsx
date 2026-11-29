import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type AlertTone = "info" | "success" | "warning" | "error";

const toneClasses: Record<AlertTone, { box: string; icon: string; iconName: string }> = {
  info: {
    box: "bg-primary-fixed/50 text-on-primary-fixed-variant",
    icon: "text-primary-container",
    iconName: "info",
  },
  success: {
    box: "bg-secondary-container/40 text-on-secondary-fixed-variant",
    icon: "text-secondary",
    iconName: "check_circle",
  },
  warning: {
    box: "bg-tertiary-fixed/70 text-on-tertiary-fixed-variant",
    icon: "text-tertiary-container",
    iconName: "warning",
  },
  error: {
    box: "bg-error-container text-on-error-container",
    icon: "text-error",
    iconName: "error",
  },
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title?: ReactNode;
  /** Material Symbol; `false` oculta el ícono */
  icon?: string | false;
  /** Botones o enlaces de acción bajo el mensaje */
  actions?: ReactNode;
  /** Si se entrega, muestra un botón de cierre */
  onClose?: () => void;
}

/** Banner de mensaje contextual (ej. "Este correo electrónico ya está registrado"). */
export function Alert({
  tone = "info",
  title,
  icon,
  actions,
  onClose,
  className,
  children,
  ...rest
}: Readonly<AlertProps>) {
  const t = toneClasses[tone];
  return (
    <div
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      className={cn("flex items-start gap-3 rounded-2xl p-4 shadow-sm", t.box, className)}
      {...rest}
    >
      {icon !== false && <Icon name={icon ?? t.iconName} size="lg" className={cn("mt-0.5", t.icon)} />}
      <div className="min-w-0 flex-1 text-body-sm">
        {title && <p className="text-title-md font-bold">{title}</p>}
        {children && <div className={cn(title && "mt-0.5")}>{children}</div>}
        {actions && <div className="mt-3 flex flex-wrap gap-3">{actions}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar aviso"
          className="-mr-1 -mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-black/5"
        >
          <Icon name="close" size="md" />
        </button>
      )}
    </div>
  );
}
