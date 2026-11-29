import Link from "next/link";
import { Icon } from "@/components/ui";
import RegistroBrandPanel from "@/modules/registro/presentation/components/registroBrandPanel/RegistroBrandPanel.uc";
import RegistroForm from "@/modules/registro/presentation/components/registroForm/RegistroForm.uc";
import { LEGAL_LINKS } from "./page.cb";

/**
 * En escritorio (lg+) la página ocupa exactamente el alto de la ventana: sin scroll.
 * Sólo si la ventana es muy baja, la columna del formulario hace scroll interno.
 * En mobile/tablet el contenido fluye normalmente.
 */
export default function RegistroPage() {
  return (
    <div className="flex min-h-dvh w-full flex-col lg:h-dvh lg:flex-row lg:overflow-hidden">
      <RegistroBrandPanel />

      <main className="flex w-full flex-col bg-surface px-6 py-6 sm:px-10 lg:h-full lg:w-[58%] lg:overflow-y-auto lg:px-14 lg:py-6 xl:w-[62%] xl:px-16">
        <div className="mx-auto my-auto w-full max-w-2xl">
          <RegistroForm />
        </div>

        <footer className="mx-auto mt-5 flex w-full max-w-2xl flex-col items-center justify-between gap-2 text-xs text-outline sm:flex-row">
          <span className="flex items-center gap-1.5">
            <Icon name="lock" size={14} className="text-secondary" />
            © HogarConecta SpA · Cifrado TLS 256 bits
          </span>
          <nav aria-label="Enlaces legales" className="flex flex-wrap items-center justify-center gap-4">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-on-surface">
                {l.label}
              </Link>
            ))}
            <Link href="/soporte" className="flex items-center gap-1 font-semibold text-primary-container">
              <Icon name="headset_mic" size={14} />
              Soporte 24/7
            </Link>
          </nav>
        </footer>
      </main>
    </div>
  );
}
