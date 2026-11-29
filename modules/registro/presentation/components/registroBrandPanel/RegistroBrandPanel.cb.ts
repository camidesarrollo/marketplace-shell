// Imágenes del diseño (diseño/registro/code.html). Reemplazar por assets propios en /public.
const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC3xqjSTOdqlKI9dJqEuImyUxc2MBF-gnPvcl0gQHMAAQAXv0jOhmF8zL-Tn5AAMSwc4W8VS6BLx-16ir3pU-9Sx9dBzfyTuGuNJf-lgLEsUoSCCkqi-OjCAPUEoFe_45B-n1FTVzshYMI7m2Y20T5WKVNwEJvBVWypOvdmHYFA-CJUsbOyunJ4Qp7RErP8ATpt3IZjUg_q4wF-cPpHUAHEVSAeNP05k80M43OBLP0";
const TESTIMONIAL_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDa2EvdcmxOcHsHOXkTSqBLgFbb0izpXntBuPMak_leP8LNgifuMZkWghvGbJdKL3PKTPk8Srskx0pXbsj9iRZ44ucp-HpXnEsHo82Eq1ocTLOssoH8DJuoU2xGAazS45oMUaIohwKUkT4CkyyD_jBH1g7QPXXy81gSQqdg8j-ZTUFAaVGOeza9yGGJdehP3oehtAs0VTxcFokC3hDF2CF3JSSEz-Ml1qEdbaSmCm0";

const PILLARS = [
  {
    id: "costos",
    icon: "payments",
    title: "Sin costos sorpresa",
    description: "Presupuestos desglosados y formalizados antes de cualquier visita técnica.",
  },
  {
    id: "escrow",
    icon: "gavel",
    title: "Pago en custodia segura (Escrow)",
    description: "El especialista cobra únicamente cuando confirmas tu total conformidad del trabajo.",
  },
  {
    id: "garantia",
    icon: "verified",
    title: "Garantía técnica de 6 meses",
    description: "Póliza y cobertura directa de plataforma ante cualquier desperfecto posterior.",
  },
];

export type IProps = Record<string, never>;

/** Datos del panel de marca (textos, imágenes y pilares de valor). */
export const useRegistroBrandPanel = () => {
  return {
    heroImage: HERO_IMAGE,
    heroImageAlt: "Ilustración isométrica de una casa con técnicos de electricidad, gasfitería e instalación solar",
    testimonialAvatar: TESTIMONIAL_AVATAR,
    testimonial: {
      quote: "“La tranquilidad de saber que el pago queda protegido no tiene precio.”",
      author: "Camila Valenzuela • Providencia",
    },
    rating: { value: "4.9/5", label: "+18.000 hogares protegidos" },
    pillars: PILLARS,
  };
};
