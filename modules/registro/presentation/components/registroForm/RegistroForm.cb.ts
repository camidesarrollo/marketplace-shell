import { useActionState, useMemo, useState, type ChangeEvent, type SubmitEvent } from "react";
import { useToast } from "@/components/ui";
import { CATEGORIES, COMMUNES, INITIAL_REGISTRO_VALUES } from "../../../domain/constants/registro.catalogos";
import type {
  IRegistroFormValues,
  RegistroField,
  RegistroRole,
} from "../../../domain/interfaces/i.registro.form";
import { type IRegistroState, initialRegistroState } from "../../../domain/interfaces/i.registro.state";
import { normalizeChileanMobile } from "../../../domain/rules/telefono.rules";
import { validateRegistro } from "../../../domain/schemas/registro.schema";
import { registrarUsuarioAction } from "../../actions/registrar.usuario.action";

export interface IProps {
  /** Valores iniciales (ej. rol preseleccionado desde la URL) */
  defaultValues?: Partial<IRegistroFormValues>;
  /** Se invoca cuando el registro se completa */
  callBackFunction?: (data: { email: string; role: RegistroRole }) => void;
}

/** Orden en que se enfoca el primer campo con error al enviar. */
const FIELD_ORDER: RegistroField[] = [
  "fullName",
  "phone",
  "email",
  "password",
  "commune",
  "address",
  "category",
  "license",
  "acceptTerms",
];

const ROLE_OPTIONS = [
  {
    value: "client" as const,
    label: "Soy Cliente",
    icon: "home",
    description: "Contrato técnicos con garantía oficial.",
  },
  {
    value: "pro" as const,
    label: "Soy Especialista",
    icon: "handyman",
    description: "Ofrezco mis servicios y aumento ingresos.",
  },
];

export const fieldId = (field: RegistroField) => `registro-${field}`;

const focusField = (field: RegistroField) => document.getElementById(fieldId(field))?.focus();

/** Lógica del formulario de registro: estado, validación, envío y handlers. */
export const useRegistroForm = (props: IProps) => {
  const { defaultValues, callBackFunction } = props;
  const toast = useToast();

  const [state, formAction, isLoading] = useActionState(async (prev: IRegistroState, formData: FormData) => {
    const result = await registrarUsuarioAction(prev, formData);
    if (result.status === "success") callBackFunction?.({ email: result.email, role: result.role });
    return result;
  }, initialRegistroState);

  const [values, setValues] = useState<IRegistroFormValues>({ ...INITIAL_REGISTRO_VALUES, ...defaultValues });
  const [touched, setTouched] = useState<Partial<Record<RegistroField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ---------------------------- Derivados ---------------------------- */

  const isClient = values.role === "client";
  const isSuccess = state.status === "success";
  const emailTaken = state.status === "email_exists" && values.email.trim().toLowerCase() === state.email;
  const serverError = state.status === "error" && !isLoading ? state.message : undefined;
  const hasInvalidResponse = state.status === "invalid" && !isLoading;
  const submitLabel = isClient ? "Crear mi cuenta gratuita" : "Postular como Especialista";

  /** Errores del esquema zod para los valores actuales (se recalcula sólo cuando cambian). */
  const errors = useMemo(() => validateRegistro(values), [values]);

  /** El error aparece tras salir del campo o tras intentar enviar, y se recalcula en vivo. */
  const errorFor = (field: RegistroField): string | undefined => {
    if (field === "email" && emailTaken) return "Este correo ya tiene una cuenta.";
    return submitAttempted || touched[field] ? errors[field] : undefined;
  };

  /* ----------------------------- Handlers ---------------------------- */

  const setField = <K extends RegistroField>(field: K, value: IRegistroFormValues[K]) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const touchField = (field: RegistroField) => setTouched((prev) => ({ ...prev, [field]: true }));

  /** onChange genérico para inputs de texto y selects. */
  const handleChange =
    (field: Exclude<RegistroField, "role" | "acceptTerms" | "acceptPromos">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setField(field, event.target.value);

  const handleBlur = (field: RegistroField) => () => touchField(field);

  /** Al salir del teléfono se normaliza a "+56 9 XXXX XXXX". */
  const handleBlurPhone = () => {
    const normalized = normalizeChileanMobile(values.phone);
    if (normalized) setField("phone", normalized);
    touchField("phone");
  };

  const handleChangeRole = (role: RegistroRole) => setField("role", role);

  const handleChangeAcceptTerms = (event: ChangeEvent<HTMLInputElement>) => {
    setField("acceptTerms", event.target.checked);
    touchField("acceptTerms");
  };

  const handleChangeAcceptPromos = (event: ChangeEvent<HTMLInputElement>) =>
    setField("acceptPromos", event.target.checked);

  const handleClickTogglePassword = () => setShowPassword((v) => !v);

  const handleClickGoogle = () =>
    toast.info("Registro con Google no disponible", {
      description: "Por ahora completa tus datos en el formulario.",
    });

  const handleClickOtroCorreo = () => {
    setField("email", "");
    focusField("email");
  };

  /** Valida en el cliente; si hay errores cancela el envío y enfoca el primero. */
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    setSubmitAttempted(true);
    const first = FIELD_ORDER.find((f) => errors[f]);
    if (first) {
      event.preventDefault();
      focusField(first);
    }
  };

  return {
    // estado
    state,
    values,
    isLoading,
    isClient,
    isSuccess,
    emailTaken,
    serverError,
    hasInvalidResponse,
    showPassword,
    submitLabel,
    // opciones
    roleOptions: ROLE_OPTIONS,
    communeOptions: [...COMMUNES],
    categoryOptions: [...CATEGORIES],
    // helpers
    fieldId,
    errorFor,
    // handlers
    formAction,
    handleSubmit,
    handleChange,
    handleBlur,
    handleBlurPhone,
    handleChangeRole,
    handleChangeAcceptTerms,
    handleChangeAcceptPromos,
    handleClickTogglePassword,
    handleClickGoogle,
    handleClickOtroCorreo,
  };
};
