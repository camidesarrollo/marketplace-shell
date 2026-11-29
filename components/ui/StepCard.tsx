import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type StepStatus = "complete" | "current" | "upcoming";

export interface StepCardProps {
  step: number;
  title: ReactNode;
  description?: ReactNode;
  /** Material Symbol; si no se entrega se muestra el número del paso */
  icon?: string;
  status?: StepStatus;
  /** Contenido adicional (ej. botón "Continuar") */
  children?: ReactNode;
  /** Dibuja el conector vertical hacia el siguiente paso */
  connector?: boolean;
  className?: string;
}

const badgeClasses: Record<StepStatus, string> = {
  complete: "bg-secondary text-on-secondary",
  current: "bg-primary-container text-on-primary shadow-md",
  upcoming: "bg-surface-container text-on-surface-variant",
};

const statusLabel: Record<StepStatus, string> = {
  complete: "Completado",
  current: "En curso",
  upcoming: "Pendiente",
};

/** Tarjeta de paso para flujos de contratación / onboarding. */
export function StepCard({
  step,
  title,
  description,
  icon,
  status = "upcoming",
  children,
  connector = false,
  className,
}: Readonly<StepCardProps>) {
  return (
    <div className={cn("relative flex gap-4", connector && "pb-6", className)} aria-current={status === "current" ? "step" : undefined}>
      {connector && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-5 top-12 bottom-0 w-0.5 -translate-x-1/2 rounded-full",
            status === "complete" ? "bg-secondary" : "bg-surface-container-highest",
          )}
        />
      )}
      <span
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-label-md font-bold transition-colors",
          badgeClasses[status],
        )}
      >
        {status === "complete" ? (
          <Icon name="check" size="md" weight={700} />
        ) : icon ? (
          <Icon name={icon} size="md" />
        ) : (
          step
        )}
      </span>
      <div
        className={cn(
          "min-w-0 flex-1 rounded-2xl p-4 transition-all",
          status === "current"
            ? "bg-surface-container-lowest shadow-level-2"
            : "bg-surface-container-lowest shadow-level-1",
          status === "upcoming" && "opacity-75",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-label-sm font-bold uppercase tracking-wider text-outline">Paso {step}</span>
          <span
            className={cn(
              "text-label-sm",
              status === "complete" && "text-secondary",
              status === "current" && "text-primary-container",
              status === "upcoming" && "text-outline",
            )}
          >
            {statusLabel[status]}
          </span>
        </div>
        <h4 className="mt-1 text-title-md font-bold text-on-surface">{title}</h4>
        {description && <p className="mt-1 text-body-sm text-on-surface-variant">{description}</p>}
        {children && <div className="mt-3">{children}</div>}
      </div>
    </div>
  );
}
