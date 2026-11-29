import type React from "react";
import Link from "next/link";
import { Icon } from "@/components/ui";
import { HOME_PATH } from "@/modules/sesion/domain/constants/sesion.constants";

/** Marca HogarConecta para la barra lateral (fondo oscuro). */
const ShellBrand: React.FC = (): React.ReactElement => {
  return (
    <Link
      href={HOME_PATH}
      className="flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:shadow-focus"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary-container shadow-md">
        <Icon name="roofing" size="lg" filled weight={700} className="text-on-secondary-container" />
      </span>
      <span className="flex flex-col">
        <span className="flex items-center gap-1.5">
          <span className="text-title-md font-bold tracking-tight text-on-primary">HogarConecta</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-on-tertiary-container" aria-hidden="true" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-on-primary-container">
          Panel de gestión
        </span>
      </span>
    </Link>
  );
};

export default ShellBrand;
