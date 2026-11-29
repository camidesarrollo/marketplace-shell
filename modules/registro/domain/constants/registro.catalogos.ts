import type { IRegistroFormValues } from "../interfaces/i.registro.form";

export const COMMUNES = [
  { value: "providencia", label: "Providencia, RM" },
  { value: "las-condes", label: "Las Condes, RM" },
  { value: "santiago", label: "Santiago Centro, RM" },
  { value: "vitacura", label: "Vitacura, RM" },
  { value: "lo-barnechea", label: "Lo Barnechea, RM" },
  { value: "nunoa", label: "Ñuñoa, RM" },
  { value: "vina", label: "Viña del Mar, V Región" },
] as const;

export const CATEGORIES = [
  { value: "electricidad", label: "Electricidad Domiciliaria (SEC)" },
  { value: "gasfiteria", label: "Gasfitería & Fontanería" },
  { value: "climatizacion", label: "Climatización & Aire Acondicionado" },
  { value: "remodelacion", label: "Pintura & Remodelación Menor" },
  { value: "carpinteria", label: "Cerrajería & Carpintería" },
  { value: "solar", label: "Instalación Solar & Eficiencia" },
] as const;

export const INITIAL_REGISTRO_VALUES: IRegistroFormValues = {
  role: "client",
  fullName: "",
  phone: "",
  email: "",
  password: "",
  commune: COMMUNES[0].value,
  address: "",
  category: CATEGORIES[0].value,
  license: "",
  acceptTerms: false,
  acceptPromos: false,
};
