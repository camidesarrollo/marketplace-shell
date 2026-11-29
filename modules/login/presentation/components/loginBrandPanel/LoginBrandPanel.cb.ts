// Imágenes del diseño (diseño/login/code.html). Reemplazar por assets propios en /public.
const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBTrbYjTo6CLKQMzBMIIyJN-nDa9uLy3_yQRTGensgCla7zwaVBhzdbQGvIEJZE71lKGb3ts4o4uLQWmWMc251qqbtTprrubnDauikMbB4aiVXlC2C5r-1CYcF_focEI-x5ga-KeUcdu1Z46nYfqi2QgAg3YiHPlU0vv67CnWBJR3_cptjbacBLZoTBP2HC95KLRCEa0dU9B4RsEK1SOov7seavURuqkF8CyBNwVk4";
const TESTIMONIAL_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA8VXDTINmH3lAzK-XZfM38uDj74DBq0JcZpYf9Br1fBnyxepP-UtV5scoJZmB0XTHwwn4oYMr3xX2NEUE-ZPv9bVBdiRYQ0lZLHUsI89cVwb01NR079BSZtjM0rOdgsRvhldsMFfotIIR4jR08ArNG1wqrZxg8yJSUXOJS2iN2sa523EuswoLmVqS0PfovQCODmkObHr6aSVc8UaQjfCY3qd1p9Ytst3SIP2LVTww";

/** Píldoras de valor y confianza bajo la ilustración. */
const TRUST_PILLS = [
  { id: "sec", icon: "electric_meter", iconClassName: "text-secondary-fixed", title: "Técnicos SEC", caption: "100% Verificados" },
  { id: "garantia", icon: "verified", iconClassName: "text-on-tertiary-container", title: "6 Meses", caption: "Garantía total" },
  { id: "custodia", icon: "lock", iconClassName: "text-secondary-container", title: "En Custodia", caption: "Pago contra entrega" },
];

export type IProps = Record<string, never>;

/** Datos del panel de marca del login (textos, imágenes, píldoras y testimonio). */
export const useLoginBrandPanel = () => {
  return {
    heroImage: HERO_IMAGE,
    heroImageAlt:
      "Corte arquitectónico de una casa de dos pisos con técnicos certificados reparando el tablero eléctrico, revisando la gasfitería e instalando paneles solares",
    rating: { value: "4.9/5", label: "+15.000 obras completadas" },
    trustPills: TRUST_PILLS,
    testimonialAvatar: TESTIMONIAL_AVATAR,
    testimonial: {
      quote: "“Resolvieron el cortocircuito en 2 horas con total seriedad.”",
      author: "Marcela R. — Propietaria en Providencia",
    },
  };
};
