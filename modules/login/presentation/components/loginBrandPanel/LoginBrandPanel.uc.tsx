import type React from "react";
import { Icon } from "@/components/ui";
import { type IProps, useLoginBrandPanel } from "./LoginBrandPanel.cb";

/** Logo de HogarConecta sobre fondo oscuro. */
export const BrandMark: React.FC = (): React.ReactElement => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary-container shadow-md">
        <Icon name="roofing" size="lg" filled weight={700} className="text-on-secondary-container" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="text-headline-sm font-bold tracking-tight text-on-primary">HogarConecta</span>
          <span className="inline-block h-2 w-2 rounded-full bg-on-tertiary-container" aria-hidden="true" />
        </div>
        <span className="text-label-sm uppercase tracking-wider text-on-primary-container">
          Servicios Técnicos Verificados
        </span>
      </div>
    </div>
  );
};

/** Panel izquierdo (≈40%): marca, mensaje principal, ilustración, píldoras de confianza y testimonio. */
const LoginBrandPanel: React.FC<IProps> = (): React.ReactElement => {
  const method = useLoginBrandPanel();

  return (
    <aside className="relative flex w-full flex-col justify-between overflow-hidden bg-primary-container p-6 text-on-primary shadow-xl sm:p-10 lg:w-5/12 lg:p-12">
      {/* Decoración ambiental */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-secondary opacity-25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-tertiary-container opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-primary opacity-40 blur-2xl" />

      <header className="relative z-10">
        <BrandMark />
      </header>

      <div className="relative z-10 my-8 flex flex-col gap-6 lg:my-auto">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/30 px-3.5 py-1.5 backdrop-blur-md">
            <Icon name="verified_user" size="sm" filled className="text-secondary-fixed" />
            <span className="text-label-sm text-secondary-fixed">Tranquilidad para tu espacio</span>
          </div>
          <h2 className="text-headline-lg leading-tight tracking-tight text-on-primary sm:text-display-sm">
            Tu hogar en <br className="hidden sm:inline" />
            <span className="text-on-tertiary-container">buenas manos.</span>
          </h2>
          <p className="max-w-md text-body-md leading-relaxed text-on-primary-container">
            Encuentra profesionales certificados para todo lo que tu hogar necesita con pago protegido, contratos
            transparentes y respaldo total en cada labor.
          </p>
        </div>

        {/* Ilustración con sello de reputación */}
        <div className="group relative hidden w-full overflow-hidden rounded-2xl bg-primary/40 shadow-xl sm:block">
          <div className="relative aspect-4/3 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={method.heroImage}
              alt={method.heroImageAlt}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-container-lowest/90 p-3 text-on-surface shadow-md backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center text-on-tertiary-container">
                  <Icon name="star" size="sm" filled />
                  <span className="ml-1 text-label-md font-bold text-on-surface">{method.rating.value}</span>
                </div>
                <span className="text-outline-variant" aria-hidden="true">•</span>
                <span className="text-label-sm text-on-surface-variant">{method.rating.label}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-label-sm font-semibold text-secondary">
                <Icon name="shield" size="xs" /> Garantizado
              </span>
            </div>
          </div>
        </div>

        {/* Píldoras de valor y confianza */}
        <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
          {method.trustPills.map((pill) => (
            <li key={pill.id} className="flex items-center gap-2 rounded-xl bg-primary/40 p-2.5 backdrop-blur-sm">
              <Icon name={pill.icon} size={18} className={pill.iconClassName} />
              <div className="flex flex-col">
                <span className="text-label-sm font-semibold text-on-primary">{pill.title}</span>
                <span className="text-[11px] leading-tight text-on-primary-container">{pill.caption}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Testimonio */}
      <footer className="relative z-10 mt-auto pt-4">
        <figure className="flex items-center gap-3 rounded-xl bg-primary/30 p-3.5 backdrop-blur-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={method.testimonialAvatar}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full bg-surface-container-high object-cover"
          />
          <div className="min-w-0 flex-1">
            <blockquote className="truncate text-body-sm text-on-primary">{method.testimonial.quote}</blockquote>
            <figcaption className="text-label-sm text-on-primary-container">{method.testimonial.author}</figcaption>
          </div>
        </figure>
      </footer>
    </aside>
  );
};

export default LoginBrandPanel;
