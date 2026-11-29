"use client";

import type React from "react";
import Link from "next/link";
import { Alert, Button, Checkbox, Icon, TextField } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { type IProps, useLoginForm } from "./LoginForm.cb";

/** Formulario de inicio de sesión (diseño/login/code.html, panel derecho). */
const LoginForm: React.FC<IProps> = (props): React.ReactElement => {
  const method = useLoginForm(props);

  return (
    <div className="flex flex-col gap-6">
      {/* Encabezado */}
      <div className="space-y-1.5">
        <div className="mb-1 inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
          <span className="text-label-sm font-bold uppercase tracking-wider text-secondary">
            Portal Seguro HogarConecta
          </span>
        </div>
        <h1 className="text-headline-lg-mobile font-extrabold tracking-tight text-on-surface sm:text-headline-lg">
          ¡Bienvenido de nuevo!
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Ingresa a tu cuenta para gestionar tus servicios, cotizaciones y visitas técnicas.
        </p>
      </div>

      {/* Selector de rol (control segmentado) */}
      <div
        role="radiogroup"
        aria-label="Tipo de perfil"
        className="flex items-center gap-1 rounded-2xl bg-surface-container p-1.5 shadow-inner"
      >
        {method.roleOptions.map((opt) => {
          const checked = method.values.role === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => method.handleChangeRole(opt.value)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-label-md transition-all duration-200",
                "focus-visible:outline-none focus-visible:shadow-focus",
                checked
                  ? cn("bg-surface-container-lowest font-bold shadow-sm", opt.value === "client" ? "text-primary" : "text-secondary")
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              <Icon name={opt.icon} size="md" filled={checked} />
              {opt.label}
            </button>
          );
        })}
      </div>

      {!method.isClient && (
        <div className="flex items-start gap-2.5 rounded-xl bg-surface-container-low p-3 text-on-surface-variant animate-fade-in">
          <Icon name="badge" size="md" className="mt-0.5 text-secondary" />
          <p className="text-body-sm">
            Acceso a tu panel de solicitudes activas, cotizaciones enviadas y balance disponible.
          </p>
        </div>
      )}

      {/* Avisos de estado */}
      {method.showInvalidCredentials && (
        <Alert tone="error" title="Credenciales incorrectas">
          El correo electrónico o la contraseña ingresada no coinciden con nuestros registros. Intenta nuevamente.
        </Alert>
      )}

      {method.serverError && (
        <Alert tone="error" title="No pudimos iniciar tu sesión">
          {method.serverError}
        </Alert>
      )}

      {method.isSuccess && (
        <Alert tone="success" title="¡Sesión iniciada con éxito!">
          Bienvenido de vuelta{method.displayName ? `, ${method.displayName}` : ""}. Redirigiendo a tu panel de control...
        </Alert>
      )}

      {/* Acceso social */}
      <Button variant="surface" size="lg" fullWidth onClick={method.handleClickGoogle}>
        <span className="flex items-center gap-3">
          <GoogleLogo />
          Continuar con Google
        </span>
      </Button>

      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-surface-container-highest" />
        <span className="absolute bg-surface px-3 text-label-sm text-outline">o continúa con tu correo</span>
      </div>

      {/* Formulario principal */}
      <form action={method.formAction} onSubmit={method.handleSubmit} noValidate className="space-y-4">
        <input type="hidden" name="role" value={method.values.role} />

        <TextField
          id={method.fieldId("email")}
          name="email"
          type="email"
          label="Correo electrónico"
          icon="mail"
          placeholder="nombre@correo.com"
          autoComplete="email"
          inputMode="email"
          value={method.values.email}
          onChange={method.handleChange("email")}
          onBlur={method.handleBlur("email")}
          error={method.errorFor("email")}
          disabled={method.isSuccess}
          required
        />

        <TextField
          id={method.fieldId("password")}
          name="password"
          type={method.showPassword ? "text" : "password"}
          label="Contraseña"
          icon="lock"
          placeholder="Ingresa tu contraseña"
          autoComplete="current-password"
          value={method.values.password}
          onChange={method.handleChange("password")}
          onBlur={method.handleBlur("password")}
          error={method.errorFor("password")}
          disabled={method.isSuccess}
          required
          trailing={
            <button
              type="button"
              onClick={method.handleClickTogglePassword}
              aria-label={method.showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              aria-pressed={method.showPassword}
              className="rounded-full p-1.5 text-outline transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:shadow-focus"
            >
              <Icon name={method.showPassword ? "visibility_off" : "visibility"} size="md" />
            </button>
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Checkbox
            id={method.fieldId("rememberMe")}
            name="rememberMe"
            checked={method.values.rememberMe}
            onChange={method.handleChangeRememberMe}
            label="Recordarme en este equipo"
          />
          <Link
            href="/recuperar-contrasena"
            className="text-label-md text-secondary transition-all hover:text-on-secondary-container hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <div className="pt-2">
          {method.isSuccess ? (
            <Button type="button" variant="secondary" size="lg" fullWidth leftIcon="done_all" disabled>
              Redirigiendo...
            </Button>
          ) : (
            <Button
              type="submit"
              size="lg"
              fullWidth
              leftIcon="login"
              loading={method.isLoading}
              loadingText="Iniciando sesión..."
            >
              Iniciar sesión
            </Button>
          )}
        </div>
      </form>

      {/* Registro y sello de seguridad */}
      <div className="space-y-4 pt-2 text-center">
        <p className="text-body-md text-on-surface-variant">
          ¿Todavía no tienes una cuenta?
          <Link href="/registro" className="ml-1 text-label-md font-bold text-secondary hover:underline">
            Regístrate gratis
          </Link>
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-surface-container px-3 py-1.5 text-label-sm text-on-surface-variant">
          <Icon name="lock_person" size="sm" filled className="text-secondary" />
          Conexión cifrada SSL de 256 bits y protección de identidad
        </div>
      </div>
    </div>
  );
};

const GoogleLogo: React.FC = (): React.ReactElement => (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z" fill="#4285F4" />
    <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.76-2.1-6.7-4.94H1.32v3.15C3.31 21.36 7.37 24 12 24z" fill="#34A853" />
    <path d="M5.3 14.26a7.2 7.2 0 0 1 0-4.52V6.59H1.32a11.98 11.98 0 0 0 0 10.82l3.98-3.15z" fill="#FBBC05" />
    <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.31 2.64 1.32 6.59l3.98 3.15c.94-2.84 3.58-4.99 6.7-4.99z" fill="#EA4335" />
  </svg>
);

export default LoginForm;
