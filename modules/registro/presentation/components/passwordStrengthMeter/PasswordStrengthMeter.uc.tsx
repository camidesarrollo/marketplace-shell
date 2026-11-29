import type React from "react";
import { Icon, ProgressBar } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { type IProps, usePasswordStrengthMeter } from "./PasswordStrengthMeter.cb";

/** Medidor de 3 segmentos + checklist de requisitos. */
const PasswordStrengthMeter: React.FC<IProps> = (props): React.ReactElement => {
  const method = usePasswordStrengthMeter(props);

  return (
    <div className="space-y-1 pt-0.5" aria-live="polite">
      <ProgressBar value={method.score} max={method.maxScore} segments={method.maxScore} tone="auto" size="sm" />
      <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 pt-0.5 text-[11px] leading-4">
        {method.rules.map((rule) => (
          <li
            key={rule.id}
            className={cn("flex items-center gap-1", rule.ok ? "font-medium text-secondary" : "font-normal text-outline")}
          >
            <Icon name={rule.ok ? "check_circle" : "radio_button_unchecked"} size={14} />
            {rule.label}
            <span className="sr-only">{rule.ok ? "(cumplido)" : "(pendiente)"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Etiqueta "Fuerza: …" que acompaña al label del campo contraseña. */
export const PasswordStrengthLabel: React.FC<IProps> = (props): React.ReactElement => {
  const method = usePasswordStrengthMeter(props);
  return <span className={cn("text-label-sm font-semibold", method.strengthTone)}>{method.strengthLabel}</span>;
};

export default PasswordStrengthMeter;
