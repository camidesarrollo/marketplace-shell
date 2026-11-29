import { PASSWORD_RULES, getPasswordStrength } from "../../../domain/rules/password.rules";

export interface IProps {
  password: string;
}

const SCORE_TONES = ["text-outline", "text-error", "text-on-tertiary-container", "text-secondary"] as const;

/** Lógica del medidor de fuerza: puntaje, etiqueta y estado de cada requisito. */
export const usePasswordStrengthMeter = (props: IProps) => {
  const { password } = props;
  const { score, label } = getPasswordStrength(password);

  const rules = PASSWORD_RULES.map((rule) => ({
    id: rule.id,
    label: rule.label,
    ok: rule.test(password),
  }));

  return {
    score,
    maxScore: PASSWORD_RULES.length,
    strengthLabel: `Fuerza: ${label}`,
    strengthTone: SCORE_TONES[score],
    rules,
  };
};
