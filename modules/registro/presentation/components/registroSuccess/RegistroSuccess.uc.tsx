import type React from "react";
import Link from "next/link";
import { Icon, List, ListItem, buttonSizeClasses, buttonVariantClasses } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { type IProps, useRegistroSuccess } from "./RegistroSuccess.cb";

/** Estado "Registro Exitoso" del diseño. */
const RegistroSuccess: React.FC<IProps> = (props): React.ReactElement => {
  const method = useRegistroSuccess(props);

  return (
    <section
      aria-labelledby="registro-exito-titulo"
      className="flex flex-col items-center rounded-2xl bg-surface-container-lowest p-8 text-center shadow-xl animate-pop-in"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary-container text-secondary">
        <Icon name="check_circle" size="xl" weight={600} />
      </div>
      <span className="text-label-sm font-bold uppercase tracking-wider text-secondary">¡Registro Completado!</span>
      <h2 id="registro-exito-titulo" className="mt-1 text-headline-md font-bold text-on-surface">
        Te damos la bienvenida a HogarConecta
      </h2>
      <p className="mx-auto mt-2 max-w-md text-body-md text-on-surface-variant">
        Hemos enviado un enlace de confirmación seguro a <strong className="text-on-surface">{method.email}</strong>.
        Revisa tu bandeja para activar tu póliza de garantía.
      </p>

      <List variant="boxed" className="mt-6 w-full max-w-sm text-left">
        {method.checklist.map((item) => (
          <ListItem key={item}>{item}</ListItem>
        ))}
      </List>

      <Link
        href={method.loginHref}
        className={cn(
          "group mt-6 inline-flex items-center justify-center rounded-full font-semibold transition-all",
          buttonVariantClasses.primary,
          buttonSizeClasses.md,
        )}
      >
        Ir a iniciar sesión
        <Icon name="arrow_forward" size="md" className="transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
};

export default RegistroSuccess;
