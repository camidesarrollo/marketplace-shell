import { Fragment } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui";
import LoginBrandPanel from "@/modules/login/presentation/components/loginBrandPanel/LoginBrandPanel.uc";
import LoginForm from "@/modules/login/presentation/components/loginForm/LoginForm.uc";
import { LEGAL_LINKS } from "./page.cb";

/** Inicio de sesión: panel de marca (≈40%) + formulario (≈60%) en escritorio; apilados en mobile. */
export default function LoginPage() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-surface lg:flex-row">
      <LoginBrandPanel />

      <main className="flex w-full flex-col justify-between bg-surface-bright p-6 sm:p-10 lg:w-7/12 lg:p-16">
        <div className="mx-auto my-auto w-full max-w-md">
          <LoginForm />
        </div>

        <footer className="mx-auto mt-auto flex w-full max-w-xl flex-col items-center justify-between gap-3 pt-8 text-on-surface-variant sm:flex-row">
          <nav aria-label="Enlaces legales" className="flex flex-wrap items-center justify-center gap-4 text-xs">
            {LEGAL_LINKS.map((l, i) => (
              <Fragment key={l.href}>
                {i > 0 && <span aria-hidden="true">•</span>}
                <Link href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </Fragment>
            ))}
          </nav>
          <Link href="/soporte" className="flex items-center gap-1.5 text-xs font-medium text-secondary">
            <Icon name="support_agent" size="sm" />
            Soporte 24/7 disponible
          </Link>
        </footer>
      </main>
    </div>
  );
}
