import type React from "react";
import { Badge, MediaList, Stat } from "@/components/ui";
import { type IProps, useRegistroBrandPanel } from "./RegistroBrandPanel.cb";

export const BrandMark: React.FC = (): React.ReactElement => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-container-lowest p-2 shadow-md">
        <svg className="h-7 w-7 fill-current text-primary-container" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3L3 13.5h3.5V27a2 2 0 002 2h6.5v-7h4v7h6.5a2 2 0 002-2V13.5H31L16 3z" />
          <circle className="fill-tertiary-fixed-dim" cx="16" cy="11" r="2.5" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-headline-sm font-bold tracking-tight text-white">
          Hogar<span className="text-secondary-fixed">Conecta</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-on-primary-container">
          Marketplace Certificado
        </span>
      </div>
    </div>
  );
};

/** Panel izquierdo (≈40%): marca, propuesta de valor y prueba social. */
const RegistroBrandPanel: React.FC<IProps> = (): React.ReactElement => {
  const method = useRegistroBrandPanel();

  return (
    <aside className="relative flex w-full flex-col overflow-hidden bg-primary-container p-6 text-on-primary sm:p-10 lg:h-full lg:w-[42%] lg:px-12 lg:py-8 xl:w-[38%] xl:px-14">
      {/* Destellos ambientales */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-secondary-container/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-96 w-96 rounded-full bg-on-tertiary-container/10 blur-3xl" />

      <header className="relative z-10 mb-6 flex shrink-0 items-center justify-between gap-3">
        <BrandMark />
        <Badge tone="secondary" variant="glass" icon="verified_user" className="hidden sm:inline-flex">
          Red 100% Verificada
        </Badge>
      </header>

      <div className="relative z-10 shrink-0 space-y-3">
        <Badge tone="neutral" variant="glass" className="text-on-primary-container">
          <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary-fixed-dim" aria-hidden="true" />
          Garantía Integral en Cada Servicio
        </Badge>
        <h1 className="text-headline-lg font-extrabold leading-tight text-white xl:text-display-sm">
          Únete a la mayor red de servicios del hogar.
        </h1>
        <p className="max-w-lg text-body-sm leading-relaxed text-on-primary-container xl:text-body-md">
          Conecta con técnicos auditados, asegura tus fondos en custodia inteligente y cuida tu vivienda con
          soporte legal y garantía escrita.
        </p>
      </div>

      {/*
        Ilustración elástica: ocupa el alto que sobre (flex-1) y desaparece en
        ventanas bajas, para que el panel nunca necesite scroll.
      */}
      <div className="group relative z-10 my-6 hidden min-h-0 w-full flex-1 overflow-hidden rounded-2xl bg-surface-container-highest/10 p-2 shadow-2xl backdrop-blur-md lg:block lg:max-h-72 [@media(max-height:859px)]:lg:hidden">
        <div className="relative h-full min-h-40 w-full overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={method.heroImage}
            alt={method.heroImageAlt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent" />
          <Stat
            variant="pill"
            icon="star"
            value={method.rating.value}
            label={method.rating.label}
            className="absolute bottom-3 left-3"
          />
        </div>
      </div>

      <MediaList
        theme="dark"
        items={method.pillars}
        className="relative z-10 hidden shrink-0 space-y-3! sm:block lg:mt-6 [@media(min-height:860px)]:lg:mt-0"
      />

      <footer className="relative z-10 mt-auto hidden shrink-0 pt-6 sm:block [@media(max-height:700px)]:lg:hidden">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={method.testimonialAvatar} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover shadow-md" />
          <figure className="flex min-w-0 flex-col">
            <blockquote className="truncate text-body-sm italic text-white">{method.testimonial.quote}</blockquote>
            <figcaption className="text-label-sm font-semibold text-secondary-fixed">{method.testimonial.author}</figcaption>
          </figure>
        </div>
      </footer>
    </aside>
  );
};

export default RegistroBrandPanel;
