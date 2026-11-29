/** Formato en que se debe mostrar un indicador. */
export type FormatoIndicador = "numero" | "clp" | "calificacion";

/** Una métrica de la fila superior del panel (ej. "Fondos en custodia: $185.000"). */
export interface IIndicador {
  id: string;
  label: string;
  value: number;
  format: FormatoIndicador;
  /** Material Symbol */
  icon: string;
  /** Texto de apoyo bajo el valor */
  helper?: string;
}

export type EstadoActividad = "pendiente" | "cotizando" | "agendado" | "en_curso" | "completado";

/** Un servicio / trabajo reciente o próximo. */
export interface IActividad {
  id: string;
  title: string;
  /** Contraparte: especialista (para clientes) o cliente (para especialistas) */
  counterpart: string;
  /** Comuna o dirección resumida */
  location: string;
  /** Fecha ISO 8601 de la visita o del último movimiento */
  date: string;
  status: EstadoActividad;
  /** Monto en CLP, si ya está cotizado */
  amount?: number;
}

/** Todo lo que necesita el panel de inicio. */
export interface IResumenDashboard {
  indicadores: IIndicador[];
  actividades: IActividad[];
}
