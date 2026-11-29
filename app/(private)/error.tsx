"use client"; // Los error boundaries deben ser Client Components

import { useEffect } from "react";
import Link from "next/link";
import { Button, Icon } from "@/components/ui";

/**
 * Se muestra si algo falla al renderizar una página privada
 * (ej. el backend no responde al validar la sesión).
 */
export default function PrivateError({ error, retry }: Readonly<{ error: unknown; retry: () => void }>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-error-container text-error">
        <Icon name="cloud_off" size="lg" />
      </span>
      <h1 className="text-headline-md text-on-surface">Algo no salió como esperábamos</h1>
      <p className="mt-2 text-body-md text-on-surface-variant">
        No pudimos cargar esta sección. Revisa tu conexión e inténtalo nuevamente.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button leftIcon="refresh" size="md" onClick={() => retry()}>
          Reintentar
        </Button>
        <Link
          href="/soporte"
          className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-label-md font-semibold text-primary-container hover:bg-surface-container"
        >
          Contactar soporte
        </Link>
      </div>
    </div>
  );
}
