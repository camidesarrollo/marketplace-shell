import { useActionState, useEffect, useMemo, useState, type ChangeEvent, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui";
import { HOME_PATH } from "@/modules/sesion/domain/constants/sesion.constants";
import type { ILoginFormValues, LoginField, LoginRole } from "../../../domain/interfaces/i.login.form";
import { type ILoginState, initialLoginState } from "../../../domain/interfaces/i.login.state";
import { validateLogin } from "../../../domain/schemas/login.schema";
import { iniciarSesionAction } from "../../actions/iniciar.sesion.action";

export interface IProps {
  /** Valores iniciales (ej. rol preseleccionado desde la URL) */
  defaultValues?: Partial<ILoginFormValues>;
  /** Ruta a la que se redirige tras iniciar sesión */
  redirectTo?: string;
  /** Se invoca cuando la sesión se inicia correctamente */
  callBackFunction?: (data: { email: string; role: LoginRole }) => void;
}

const INITIAL_VALUES: ILoginFormValues = { role: "client", email: "", password: "", rememberMe: true };

/** Orden en que se enfoca el primer campo con error al enviar. */
const FIELD_ORDER: LoginField[] = ["email", "password"];

/** Tiempo que se muestra el aviso de éxito antes de redirigir. */
const REDIRECT_DELAY_MS = 2000;

const ROLE_OPTIONS: { value: LoginRole; label: string; icon: string }[] = [
  { value: "client", label: "Soy Cliente", icon: "person" },
  { value: "pro", label: "Soy Especialista", icon: "handyman" },
];

export const fieldId = (field: LoginField) => `login-${field}`;

const focusField = (field: LoginField) => document.getElementById(fieldId(field))?.focus();

/** Lógica del formulario de inicio de sesión: estado, validación, envío y handlers. */
export const useLoginForm = (props: IProps) => {
  const { defaultValues, redirectTo = HOME_PATH, callBackFunction } = props;
  const toast = useToast();
  const router = useRouter();

  const [state, formAction, isLoading] = useActionState(async (prev: ILoginState, formData: FormData) => {
    const result = await iniciarSesionAction(prev, formData);
    if (result.status === "success") callBackFunction?.({ email: result.email, role: result.role });
    return result;
  }, initialLoginState);

  const [values, setValues] = useState<ILoginFormValues>({ ...INITIAL_VALUES, ...defaultValues });
  const [touched, setTouched] = useState<Partial<Record<LoginField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  /** Oculta el aviso de credenciales incorrectas en cuanto el usuario corrige sus datos. */
  const [editedAfterSubmit, setEditedAfterSubmit] = useState(false);

  /* ---------------------------- Derivados ---------------------------- */

  const isClient = values.role === "client";
  const isSuccess = state.status === "success";
  const displayName = state.status === "success" ? state.displayName : "";
  const showInvalidCredentials = state.status === "invalid_credentials" && !isLoading && !editedAfterSubmit;
  const serverError = state.status === "error" && !isLoading ? state.message : undefined;

  /** Errores del esquema zod para los valores actuales (se recalcula sólo cuando cambian). */
  const errors = useMemo(() => validateLogin(values), [values]);

  /** El error aparece tras salir del campo o tras intentar enviar, y se recalcula en vivo. */
  const errorFor = (field: LoginField): string | undefined =>
    submitAttempted || touched[field] ? errors[field] : undefined;

  /* ------------------------ Redirección al éxito ---------------------- */

  useEffect(() => {
    if (!isSuccess) return;
    const timer = setTimeout(() => router.push(redirectTo), REDIRECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isSuccess, redirectTo, router]);

  /* ----------------------------- Handlers ---------------------------- */

  const setField = <K extends LoginField>(field: K, value: ILoginFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setEditedAfterSubmit(true);
  };

  /** onChange genérico para los inputs de texto. */
  const handleChange = (field: "email" | "password") => (event: ChangeEvent<HTMLInputElement>) =>
    setField(field, event.target.value);

  const handleBlur = (field: LoginField) => () => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleChangeRole = (role: LoginRole) => setValues((prev) => ({ ...prev, role }));

  const handleChangeRememberMe = (event: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, rememberMe: event.target.checked }));

  const handleClickTogglePassword = () => setShowPassword((v) => !v);

  const handleClickGoogle = () =>
    toast.info("Inicio con Google no disponible", {
      description: "Por ahora ingresa con tu correo y contraseña.",
    });

  /** Valida en el cliente; si hay errores cancela el envío y enfoca el primero. */
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    setSubmitAttempted(true);
    const first = FIELD_ORDER.find((f) => errors[f]);
    if (first) {
      event.preventDefault();
      focusField(first);
      return;
    }
    setEditedAfterSubmit(false);
  };

  return {
    // estado
    values,
    isLoading,
    isClient,
    isSuccess,
    displayName,
    showInvalidCredentials,
    serverError,
    showPassword,
    // opciones
    roleOptions: ROLE_OPTIONS,
    // helpers
    fieldId,
    errorFor,
    // handlers
    formAction,
    handleSubmit,
    handleChange,
    handleBlur,
    handleChangeRole,
    handleChangeRememberMe,
    handleClickTogglePassword,
    handleClickGoogle,
  };
};
