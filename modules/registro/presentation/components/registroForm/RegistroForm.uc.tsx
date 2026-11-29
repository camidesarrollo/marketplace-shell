"use client";

import type React from "react";
import Link from "next/link";
import {
  Alert,
  Badge,
  Button,
  Checkbox,
  DataToggle,
  Icon,
  SectionHeader,
  SelectField,
  TextField,
} from "@/components/ui";
import type { RegistroRole } from "../../../domain/interfaces/i.registro.form";
import PasswordStrengthMeter, { PasswordStrengthLabel } from "../passwordStrengthMeter/PasswordStrengthMeter.uc";
import RegistroSuccess from "../registroSuccess/RegistroSuccess.uc";
import { type IProps, useRegistroForm } from "./RegistroForm.cb";

const RegistroForm: React.FC<IProps> = (props): React.ReactElement => {
  const method = useRegistroForm(props);

  if (method.state.status === "success") {
    return <RegistroSuccess email={method.state.email} role={method.state.role} />;
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Badge tone="secondary" uppercase size="sm">
          Crea tu cuenta gratis
        </Badge>
        <p className="text-body-sm text-on-surface-variant">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-label-md font-bold text-primary-container hover:underline">
            Iniciar sesión
          </Link>
        </p>
      </div>
      <SectionHeader
        as="h1"
        title="Comienza hoy en HogarConecta"
        description="Elige tu modalidad para personalizar las herramientas y gestionar servicios de inmediato."
        size="md"
        className="mb-4"
      />

      {method.emailTaken && (
        <Alert
          tone="error"
          title="Este correo electrónico ya está registrado"
          className="mb-4"
          actions={
            <>
              <Link
                href="/login"
                className="inline-block rounded-full bg-error px-3.5 py-1.5 text-label-sm text-white shadow-sm hover:opacity-90"
              >
                Iniciar sesión
              </Link>
              <button
                type="button"
                onClick={method.handleClickOtroCorreo}
                className="inline-block rounded-full bg-white/70 px-3.5 py-1.5 text-label-sm text-on-surface hover:bg-white"
              >
                Intentar con otro correo
              </button>
            </>
          }
        >
          Ya existe un perfil asociado a esta casilla. Puedes recuperar tu acceso o iniciar sesión directamente.
        </Alert>
      )}

      {method.serverError && (
        <Alert tone="error" title="No pudimos completar el registro" className="mb-4">
          {method.serverError}
        </Alert>
      )}

      {method.hasInvalidResponse && (
        <Alert tone="warning" title="Revisa los datos marcados" className="mb-4">
          Algunos campos no cumplen los requisitos. Corrígelos e inténtalo nuevamente.
        </Alert>
      )}

      <form action={method.formAction} onSubmit={method.handleSubmit} noValidate className="space-y-3.5">
        <input type="hidden" name="role" value={method.values.role} />

        {/* Selector de perfil */}
        <fieldset>
          <legend className="mb-2 flex w-full items-center justify-between gap-2">
            <span className="text-label-md font-bold text-on-surface">Selecciona tu perfil en la plataforma:</span>
            <span className="text-xs font-normal text-on-surface-variant">Puedes alternar roles después</span>
          </legend>
          <DataToggle<RegistroRole>
            variant="card"
            size="sm"
            tone={method.isClient ? "primary" : "secondary"}
            options={method.roleOptions}
            value={method.values.role}
            onValueChange={method.handleChangeRole}
            aria-label="Tipo de perfil"
          />
        </fieldset>

        {/* Registro social */}
        <div className="space-y-3">
          <Button variant="surface" size="md" fullWidth onClick={method.handleClickGoogle}>
            <span className="flex items-center gap-3">
              <GoogleLogo />
              Registrarse rápidamente con Google
            </span>
          </Button>
          <div className="relative flex items-center justify-center">
            <div className="h-px w-full bg-surface-container-highest" />
            <span className="absolute bg-surface px-4 text-label-sm uppercase tracking-wider text-on-surface-variant">
              o completa tus datos
            </span>
          </div>
        </div>

        {/* Datos personales */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
            <TextField
              id={method.fieldId("fullName")}
              name="fullName"
              label="Nombre y Apellido"
              icon="person"
              placeholder="Ej. Carolina Herrera"
              autoComplete="name"
              value={method.values.fullName}
              onChange={method.handleChange("fullName")}
              onBlur={method.handleBlur("fullName")}
              error={method.errorFor("fullName")}
              required
            />
            <TextField
              id={method.fieldId("phone")}
              name="phone"
              type="tel"
              label="Teléfono Móvil (WhatsApp)"
              icon="call"
              placeholder="+56 9 8765 4321"
              autoComplete="tel"
              inputMode="tel"
              value={method.values.phone}
              onChange={method.handleChange("phone")}
              onBlur={method.handleBlurPhone}
              error={method.errorFor("phone")}
              required
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-x-4 gap-y-3 sm:grid-cols-2">
            <TextField
              id={method.fieldId("email")}
              name="email"
              type="email"
              label="Correo Electrónico"
              icon="mail"
              placeholder="tu.correo@ejemplo.cl"
              autoComplete="email"
              inputMode="email"
              value={method.values.email}
              onChange={method.handleChange("email")}
              onBlur={method.handleBlur("email")}
              error={method.errorFor("email")}
              required
            />
            <TextField
              id={method.fieldId("password")}
              name="password"
              type={method.showPassword ? "text" : "password"}
              label="Contraseña"
              labelAside={<PasswordStrengthLabel password={method.values.password} />}
              icon="lock"
              placeholder="Crea una contraseña segura"
              autoComplete="new-password"
              value={method.values.password}
              onChange={method.handleChange("password")}
              onBlur={method.handleBlur("password")}
              error={method.errorFor("password")}
              required
              trailing={
                <button
                  type="button"
                  onClick={method.handleClickTogglePassword}
                  aria-label={method.showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  aria-pressed={method.showPassword}
                  className="rounded-full p-1.5 text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:shadow-focus"
                >
                  <Icon name={method.showPassword ? "visibility_off" : "visibility"} size="md" />
                </button>
              }
              footer={<PasswordStrengthMeter password={method.values.password} />}
            />
          </div>

          {/* Campos según perfil */}
          {method.isClient ? (
            <div key="client" className="grid grid-cols-1 gap-x-4 gap-y-3 animate-fade-in sm:grid-cols-2">
              <SelectField
                id={method.fieldId("commune")}
                name="commune"
                label="Comuna de residencia"
                icon="location_city"
                options={method.communeOptions}
                value={method.values.commune}
                onChange={method.handleChange("commune")}
                error={method.errorFor("commune")}
              />
              <TextField
                id={method.fieldId("address")}
                name="address"
                label="Dirección de referencia (Opcional)"
                icon="home_pin"
                placeholder="Ej. Av. Tobalaba 1230, Dpto 42"
                autoComplete="street-address"
                value={method.values.address}
                onChange={method.handleChange("address")}
                onBlur={method.handleBlur("address")}
                error={method.errorFor("address")}
              />
            </div>
          ) : (
            <div key="pro" className="grid grid-cols-1 gap-x-4 gap-y-3 animate-fade-in sm:grid-cols-2">
              <SelectField
                id={method.fieldId("category")}
                name="category"
                label="Especialidad Principal"
                icon="construction"
                options={method.categoryOptions}
                value={method.values.category}
                onChange={method.handleChange("category")}
                error={method.errorFor("category")}
              />
              <TextField
                id={method.fieldId("license")}
                name="license"
                label="N° Licencia SEC / Certificación (Opcional)"
                icon="badge"
                placeholder="Ej. SEC Cl. B 98421"
                value={method.values.license}
                onChange={method.handleChange("license")}
                onBlur={method.handleBlur("license")}
                error={method.errorFor("license")}
              />
            </div>
          )}

          {/* Consentimientos */}
          <div className="space-y-2">
            <Checkbox
              id={method.fieldId("acceptTerms")}
              name="acceptTerms"
              checked={method.values.acceptTerms}
              onChange={method.handleChangeAcceptTerms}
              error={method.errorFor("acceptTerms")}
              label={
                <>
                  Acepto los{" "}
                  <Link href="/terminos" className="font-semibold text-primary-container underline underline-offset-2">
                    Términos de Servicio
                  </Link>{" "}
                  y la{" "}
                  <Link href="/privacidad" className="font-semibold text-primary-container underline underline-offset-2">
                    Política de Privacidad y Custodia de Fondos
                  </Link>
                  .
                </>
              }
            />
            <Checkbox
              id={method.fieldId("acceptPromos")}
              name="acceptPromos"
              checked={method.values.acceptPromos}
              onChange={method.handleChangeAcceptPromos}
              label="Quiero recibir recordatorios de mantención y ofertas preferentes en mi comuna."
            />
          </div>
        </div>

        <div className="pt-1">
          <Button
            type="submit"
            size="lg"
            fullWidth
            rightIcon="arrow_forward"
            loading={method.isLoading}
            loadingText="Verificando y creando cuenta..."
            className="shadow-lg hover:shadow-xl"
          >
            {method.submitLabel}
          </Button>
        </div>
      </form>
    </>
  );
};

const GoogleLogo: React.FC = (): React.ReactElement => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

export default RegistroForm;
