import type React from "react";
import Link from "next/link";
import { Icon } from "@/components/ui";

/** Tarjeta fija al pie de la barra lateral: acceso a soporte. */
const SidebarSupport: React.FC = (): React.ReactElement => {
  return (
    <div className="rounded-2xl bg-primary/40 p-4 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Icon name="support_agent" size="md" className="text-secondary-fixed" />
        <span className="text-label-md font-bold text-on-primary">Soporte 24/7</span>
      </div>
      <p className="mt-1 text-label-sm font-normal leading-snug text-on-primary-container">
        ¿Problemas con un servicio o un pago? Te ayudamos en minutos.
      </p>
      <Link
        href="/soporte"
        className="mt-3 inline-flex items-center gap-1 text-label-sm font-semibold text-secondary-fixed hover:underline"
      >
        Contactar soporte
        <Icon name="arrow_forward" size="xs" />
      </Link>
    </div>
  );
};

export default SidebarSupport;
