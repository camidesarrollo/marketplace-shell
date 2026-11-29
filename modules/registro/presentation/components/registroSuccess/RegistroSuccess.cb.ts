import type { RegistroRole } from "../../../domain/interfaces/i.registro.form";

export interface IProps {
  email: string;
  role: RegistroRole;
}

const CHECKLIST: Record<RegistroRole, string[]> = {
  client: ["Perfil verificado listo para configurar", "Protección de fondos activada para primer encargo"],
  pro: ["Perfil de especialista en revisión", "Recibirás solicitudes al aprobar tu certificación"],
};

/** Lógica de la tarjeta de registro exitoso: textos según el perfil. */
export const useRegistroSuccess = (props: IProps) => {
  const { email, role } = props;
  return {
    email,
    checklist: CHECKLIST[role],
    loginHref: "/login",
  };
};
