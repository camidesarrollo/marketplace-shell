import type React from "react";
import Link from "next/link";
import { Alert, Badge, Card, CardHeader, Icon, SectionHeader, Stat } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { getDashboardContent } from "./DashboardContent.cb";

/**
 * Panel de inicio de la zona privada (Server Component).
 * Lee la sesión y llama a la API, por eso la página lo envuelve en <Suspense>.
 */
const DashboardContent = async (): Promise<React.ReactElement> => {
  const method = await getDashboardContent();

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionHeader as="h1" eyebrow={method.eyebrow} title={method.greeting} description={method.description} size="md" />

      {method.errorMessage && (
        <Alert tone="error" title="No pudimos cargar tu resumen">
          {method.errorMessage}
        </Alert>
      )}

      {/* Indicadores */}
      {method.indicadores.length > 0 && (
        <section aria-label="Indicadores">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {method.indicadores.map((ind) => (
              <li key={ind.id}>
                <Stat label={ind.label} value={ind.display} icon={ind.icon} helper={ind.helper} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Actividad */}
        <Card as="section" elevation="raised" padding="none" className="lg:col-span-2" aria-labelledby="actividad-titulo">
          <CardHeader
            className="px-6 pt-6"
            title={<span id="actividad-titulo">{method.actividadesTitle}</span>}
            description="Próximas visitas y movimientos recientes."
          />
          {method.actividades.length === 0 ? (
            <p className="px-6 pb-6 pt-2 text-body-sm text-on-surface-variant">Aún no tienes actividad.</p>
          ) : (
            <ul className="divide-y divide-surface-container-high px-2 pb-2">
              {method.actividades.map((a) => (
                <li key={a.id} className="flex flex-col gap-3 rounded-xl px-4 py-4 sm:flex-row sm:items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary-container">
                    <Icon name={a.status.icon} size="md" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-label-md font-bold text-on-surface">{a.title}</p>
                    <p className="truncate text-body-sm text-on-surface-variant">
                      {a.counterpart} · {a.location}
                    </p>
                    <time dateTime={a.dateTime} className="text-label-sm font-normal capitalize text-outline">
                      {a.date}
                    </time>
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                    <Badge tone={a.status.tone} size="sm">
                      {a.status.label}
                    </Badge>
                    {a.amount && <span className="text-label-md font-semibold text-on-surface">{a.amount}</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Accesos directos */}
        <section aria-labelledby="acciones-titulo" className="space-y-3">
          <h2 id="acciones-titulo" className="text-title-md text-on-surface">
            Accesos directos
          </h2>
          <ul className="space-y-3">
            {method.acciones.map((acc) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-container/50 text-secondary">
                    <Icon name={acc.icon} size="md" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-label-md font-bold text-on-surface">{acc.label}</span>
                      {acc.soon && (
                        <Badge tone="neutral" size="sm">
                          Pronto
                        </Badge>
                      )}
                    </span>
                    <span className="block text-body-sm text-on-surface-variant">{acc.description}</span>
                  </span>
                </>
              );
              const base = "flex items-center gap-3 rounded-2xl bg-surface-container-lowest p-4 shadow-level-1";
              return (
                <li key={acc.id}>
                  {acc.soon ? (
                    <div aria-disabled="true" className={cn(base, "opacity-70")}>
                      {content}
                    </div>
                  ) : (
                    <Link
                      href={acc.href}
                      className={cn(
                        base,
                        "transition-shadow hover:shadow-level-2 focus-visible:outline-none focus-visible:shadow-focus",
                      )}
                    >
                      {content}
                      <Icon name="arrow_forward" size="sm" className="text-on-surface-variant" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default DashboardContent;
