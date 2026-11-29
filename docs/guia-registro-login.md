# Guía: cómo se construyeron el Registro y el Login

> Guía para aprender desde cero. No supone conocimientos previos de Next.js, React ni arquitectura.
> Léela en orden: cada sección se apoya en la anterior.
> Todos los archivos se nombran desde la carpeta `marketplace-shell/`.

---

## Índice

1. [La idea general en 1 minuto](#1-la-idea-general-en-1-minuto)
2. [Las herramientas que usamos](#2-las-herramientas-que-usamos)
3. [Cómo Next.js convierte carpetas en páginas](#3-cómo-nextjs-convierte-carpetas-en-páginas)
4. [El patrón `cb` + `uc`: separar lógica y vista](#4-el-patrón-cb--uc-separar-lógica-y-vista)
5. [La arquitectura por capas del módulo](#5-la-arquitectura-por-capas-del-módulo)
6. [Conceptos de React que necesitas](#6-conceptos-de-react-que-necesitas)
7. [Validación con zod](#7-validación-con-zod)
8. [El viaje completo de un clic: Registro paso a paso](#8-el-viaje-completo-de-un-clic-registro-paso-a-paso)
9. [El Login: qué cambia respecto al Registro](#9-el-login-qué-cambia-respecto-al-registro)
10. [Los estilos: Tailwind y el design system](#10-los-estilos-tailwind-y-el-design-system)
11. [Los errores que corregimos (y qué enseñan)](#11-los-errores-que-corregimos-y-qué-enseñan)
12. [Cómo probarlo paso a paso](#12-cómo-probarlo-paso-a-paso)
13. [Cómo crear un módulo nuevo siguiendo la receta](#13-cómo-crear-un-módulo-nuevo-siguiendo-la-receta)
14. [Glosario](#14-glosario)
15. [Ejercicios para practicar](#15-ejercicios-para-practicar)
16. [La zona privada: shell y dashboard](#16-la-zona-privada-shell-y-dashboard)

---

## 1. La idea general en 1 minuto

Cuando alguien abre `http://localhost:3000/login`, escribe su correo y contraseña y aprieta **Iniciar sesión**, pasan estas cosas:

```
 NAVEGADOR (cliente)                                SERVIDOR (Next.js)                         BACKEND (API real)
 ───────────────────                                ──────────────────                         ──────────────────
 1. La persona escribe en el formulario
 2. Se valida en vivo (¿correo válido?)
 3. Clic en "Iniciar sesión"
 4. Si hay errores → se muestran y NO se envía
 5. Si está todo bien → se envían los datos ───────► 6. La "Server Action" recibe los datos
                                                    7. Vuelve a validar (nunca confiar en el cliente)
                                                    8. Le pregunta al backend ─────────────────► 9. ¿Existe este usuario?
                                                                                                    ¿La clave es correcta?
                                                    10. Recibe la respuesta ◄──────────────────
                                                    11. Guarda la sesión en una cookie
 13. Muestra éxito o error  ◄────────────────────── 12. Devuelve un "estado" (éxito / error)
 14. Redirige al panel
```

Todo el código está organizado para que **cada paso de ese dibujo viva en un archivo distinto**. Así, si mañana cambia el backend, sólo tocas un archivo; si cambia el diseño, tocas otro.

---

## 2. Las herramientas que usamos

| Herramienta | Qué es | Para qué la usamos |
|---|---|---|
| **TypeScript** | JavaScript con *tipos*. Le dices al editor "esta variable es un texto" y te avisa si te equivocas. | Todo el código (`.ts` y `.tsx`). |
| **React** (v19) | Librería para construir interfaces con *componentes*: funciones que devuelven HTML. | Los formularios, botones, paneles. |
| **Next.js** (v16) | Framework sobre React. Agrega rutas (URLs), servidor, Server Actions, optimizaciones. | Que `/login` y `/registro` existan y que el formulario hable con el servidor. |
| **Tailwind CSS** (v4) | CSS escrito como clases cortas: `p-6` = padding, `rounded-full` = bordes redondos. | Todo el estilo visual. |
| **zod** | Librería de validación: describes cómo deben ser los datos y te dice si cumplen. | Validar correo, contraseña, teléfono, etc. |

**Extensiones de archivo:**
- `.ts` → TypeScript puro (lógica, sin HTML).
- `.tsx` → TypeScript **con JSX** (el "HTML dentro de JavaScript" de React).

**El alias `@/`**: en `tsconfig.json` está `"paths": { "@/*": ["./*"] }`. Significa que `@/components/ui` es lo mismo que `marketplace-shell/components/ui`. Evita escribir `../../../../components/ui`.

---

## 3. Cómo Next.js convierte carpetas en páginas

Next.js usa el **App Router**: la estructura de carpetas dentro de `app/` *es* la estructura de URLs.

```
app/
├── layout.tsx              ← envoltorio de TODAS las páginas (<html>, fuentes, ToastProvider)
├── globals.css             ← estilos globales y colores del design system
├── (public)/               ← "grupo de rutas": los paréntesis NO aparecen en la URL
│   ├── login/
│   │   ├── page.tsx        ← ESTE archivo crea la URL /login
│   │   ├── page.uc.tsx     ← la vista (nuestro patrón)
│   │   └── page.cb.ts      ← metadata y datos (nuestro patrón)
│   └── registro/
│       ├── page.tsx        ← crea la URL /registro
│       ├── page.uc.tsx
│       └── page.cb.ts
└── (private)/              ← páginas que requieren sesión (aún vacías)
    ├── layout.tsx
    └── dashboard/page.tsx  ← sería /dashboard
```

### Reglas clave

1. **Sólo un archivo llamado exactamente `page.tsx`** (o `page.ts`, `page.js`, `page.jsx`) crea una ruta. Next.js ignora `page.uc.tsx` y `page.cb.ts` como rutas: para él son archivos normales.
2. **Debe haber uno solo.** Si hay `page.ts` y `page.tsx` en la misma carpeta, Next.js se confunde (esto nos pasó, ver sección 11).
3. **`page.tsx` debe tener un `export default`** que sea un componente de React.
4. **`(public)` y `(private)`** son *route groups*: sirven para ordenar y para darle un `layout.tsx` distinto a cada grupo, pero no cambian la URL. `app/(public)/login/page.tsx` → `/login`.

### Cómo quedó `page.tsx`

```tsx
// app/(public)/login/page.tsx
export { default } from "./page.uc";
export { metadata } from "./page.cb";
```

Es un archivo "puente": sólo *re-exporta*. Next.js encuentra `page.tsx`, y éste le pasa:
- el componente de `page.uc.tsx` (lo que se ve),
- la `metadata` de `page.cb.ts` (título de la pestaña del navegador y descripción para Google).

### `metadata`

```ts
// app/(public)/login/page.cb.ts
export const metadata: Metadata = {
  title: "Inicia sesión | HogarConecta",
  description: "Ingresa a tu cuenta de HogarConecta...",
};
```

Next.js lee esta constante y la pone en el `<head>` del HTML. **Sólo funciona si se exporta desde `page.tsx`** (por eso el re-export).

### Redirección de la raíz

En `next.config.ts`:

```ts
async redirects() {
  return [{ source: "/", destination: "/login", permanent: false }];
}
```

Si alguien entra a `http://localhost:3000/`, lo manda a `/login`.

---

## 4. El patrón `cb` + `uc`: separar lógica y vista

Este proyecto tiene una convención propia: **cada componente se parte en dos archivos**.

| Archivo | Significado | Contiene | No contiene |
|---|---|---|---|
| `X.cb.ts` | *code-behind* (lógica) | Un *hook* `useX(props)` con estado, cálculos y handlers. Los tipos `IProps`. Constantes. | HTML / JSX |
| `X.uc.tsx` | *user control* (vista) | El JSX: qué se dibuja y con qué clases. | Lógica de negocio |

### Ejemplo real (simplificado)

```ts
// LoginForm.cb.ts — LA LÓGICA
export const useLoginForm = (props: IProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickTogglePassword = () => setShowPassword((v) => !v);

  return { showPassword, handleClickTogglePassword };
};
```

```tsx
// LoginForm.uc.tsx — LA VISTA
const LoginForm: React.FC<IProps> = (props) => {
  const method = useLoginForm(props);       // ← siempre se llama "method"

  return (
    <button onClick={method.handleClickTogglePassword}>
      {method.showPassword ? "Ocultar" : "Mostrar"}
    </button>
  );
};
```

### ¿Por qué hacerlo así?

- **Lees la vista sin distraerte**: en el `.uc.tsx` ves la forma de la pantalla; todo lo que dice `method.algo` viene de la lógica.
- **Cambias el diseño sin romper la lógica** y viceversa.
- **Nombres predecibles**: `handleClickX`, `handleChangeX`, `handleBlurX` son funciones que responden a eventos.

### Convenciones de nombres

- `IProps` → las propiedades que recibe el componente (la `I` es de *Interface*).
- `useX` → todo hook empieza con `use` (regla de React).
- `method` → el objeto que devuelve el hook, siempre con ese nombre en la vista.
- `callBackFunction` → prop opcional para avisarle al componente padre que algo pasó.

---

## 5. La arquitectura por capas del módulo

La lógica de negocio no vive en `app/`, sino en `modules/<nombre>/`. Cada módulo tiene **4 capas**:

```
modules/login/
├── domain/               ← 1. EL QUÉ: reglas, tipos y contratos. No depende de nada.
│   ├── interfaces/       ←    tipos y "contratos" (interfaces)
│   ├── dto/input|output/ ←    forma exacta de los datos que van/vienen del backend
│   ├── schemas/          ←    validaciones zod
│   ├── rules/            ←    reglas puras (ej. normalizar teléfono)    [registro]
│   └── constants/        ←    catálogos (comunas, especialidades)       [registro]
├── application/          ← 2. EL CÓMO: los casos de uso (los pasos del proceso)
│   └── use-cases/
├── infrastructure/       ← 3. EL CON QUÉ: hablar con el mundo exterior (API, cookies)
│   ├── repositories/
│   └── session/          ←    [sólo login]
└── presentation/         ← 4. LO QUE SE VE: componentes React y Server Actions
    ├── actions/
    └── components/
```

### Una analogía: un restaurante

| Capa | En el restaurante | En el código |
|---|---|---|
| **domain** | La carta y las reglas de la casa ("el plato X lleva estos ingredientes") | Tipos, validaciones, reglas |
| **application** | La receta: los pasos para preparar el plato | `iniciarSesionUseCase`: validar → autenticar → guardar sesión → responder |
| **infrastructure** | El proveedor de ingredientes y la caja registradora | El `fetch` al backend, la cookie |
| **presentation** | El mesero y la mesa | El formulario y la Server Action |

**La regla de oro: las dependencias apuntan hacia adentro.**

```
presentation ──► application ──► domain ◄── infrastructure
```

- `domain` no importa nada de las otras capas.
- `application` sólo conoce `domain`. **No sabe** que existe Next.js, ni `fetch`, ni cookies.
- `infrastructure` *implementa* los contratos que define `domain`.
- `presentation` arma todo: conecta la infraestructura real con el caso de uso.

¿Por qué? Porque si mañana el backend cambia de REST a otra cosa, sólo reescribes `infrastructure/`. El caso de uso y el formulario siguen igual.

### Convención de nombres de archivos

| Tipo | Patrón | Ejemplo |
|---|---|---|
| Interface | `i.<nombre>.ts` | `i.login.form.ts` |
| DTO de entrada | `i.<accion>.dto.input.ts` | `i.iniciar.sesion.dto.input.ts` |
| DTO de salida | `i.<accion>.dto.output.ts` | `i.iniciar.sesion.dto.output.ts` |
| Esquema zod | `<modulo>.schema.ts` | `login.schema.ts` |
| Caso de uso | `<accion>.use.case.ts` | `iniciar.sesion.use.case.ts` |
| Repositorio | `<modulo>.api.repository.ts` | `login.api.repository.ts` |
| Server Action | `<accion>.action.ts` | `iniciar.sesion.action.ts` |

---

## 6. Conceptos de React que necesitas

### 6.1 Componente

Una función que devuelve JSX:

```tsx
function Saludo() {
  return <h1>Hola</h1>;
}
```

JSX parece HTML pero tiene diferencias: se usa `className` en vez de `class`, `htmlFor` en vez de `for`, y las expresiones van entre `{ }`:

```tsx
<p>Bienvenido, {nombre}</p>
{hayError && <Alert>...</Alert>}          {/* se muestra sólo si hayError es true */}
{esCliente ? <A /> : <B />}               {/* uno u otro */}
{lista.map((x) => <li key={x.id}>{x.label}</li>)}   {/* repetir; "key" es obligatorio */}
```

### 6.2 Props

Los "parámetros" de un componente:

```tsx
<TextField label="Correo" icon="mail" error={method.errorFor("email")} />
```

### 6.3 Estado: `useState`

Datos que, cuando cambian, hacen que el componente se vuelva a dibujar.

```ts
const [showPassword, setShowPassword] = useState(false);
//     ▲ valor actual   ▲ función para cambiarlo     ▲ valor inicial

setShowPassword((v) => !v);   // invierte el valor
```

En el formulario guardamos **todos los campos en un solo objeto**:

```ts
const [values, setValues] = useState<ILoginFormValues>({
  role: "client", email: "", password: "", rememberMe: true,
});

// Cambiar un campo sin perder los demás:
setValues((prev) => ({ ...prev, email: "nuevo@correo.cl" }));
//                      ▲ "spread": copia todo lo anterior y pisa sólo email
```

### 6.4 Valores derivados y `useMemo`

Si algo se puede **calcular** a partir del estado, no se guarda como estado: se calcula.

```ts
const isClient = values.role === "client";                    // derivado simple
const errors = useMemo(() => validateLogin(values), [values]);  // derivado "caro"
```

`useMemo(fn, [deps])` recuerda el resultado y sólo lo recalcula cuando cambian las dependencias (`values`).

### 6.5 Efectos: `useEffect`

Para hacer algo **como consecuencia** de un cambio (temporizadores, redirecciones):

```ts
useEffect(() => {
  if (!isSuccess) return;
  const timer = setTimeout(() => router.push("/dashboard"), 2000);
  return () => clearTimeout(timer);   // "limpieza": si el componente desaparece, cancela el timer
}, [isSuccess, redirectTo, router]);
```

### 6.6 `useActionState`: el puente con el servidor

Es el hook central de los dos formularios:

```ts
const [state, formAction, isLoading] = useActionState(miAccion, estadoInicial);
```

- `state` → lo último que respondió el servidor (`{ status: "idle" }`, `{ status: "success", ... }`, etc.).
- `formAction` → se pone en `<form action={formAction}>`. Al enviar, React llama a `miAccion` con los datos del formulario.
- `isLoading` → `true` mientras se espera la respuesta (para mostrar el spinner).

### 6.7 Componentes de servidor vs. de cliente

En Next.js, **por defecto los componentes se ejecutan en el servidor** (generan HTML y lo envían). No pueden usar `useState`, `onClick`, etc.

- `"use client"` al inicio del archivo → el componente también corre en el navegador y puede ser interactivo. Lo tienen `LoginForm.uc.tsx` y `RegistroForm.uc.tsx`.
- `"use server"` al inicio de un archivo → sus funciones son **Server Actions**: se ejecutan *sólo* en el servidor, pero se pueden llamar desde el cliente. Lo tienen los archivos `*.action.ts`.
- `import "server-only"` → si alguien intenta importar ese archivo desde el cliente, la compilación falla. Lo tienen los repositorios y la cookie, para que **jamás** se filtren claves o URLs internas al navegador.

Los `.cb.ts` no llevan `"use client"` porque sólo los importa un `.uc.tsx` que ya lo tiene.

---

## 7. Validación con zod

### 7.1 La idea

Describes la **forma** que deben tener los datos y zod comprueba:

```ts
import { z } from "zod";

const schema = z.object({
  email: z.email("Correo inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres"),
});

const result = schema.safeParse({ email: "hola", password: "123" });
result.success   // false
result.error     // los errores con sus mensajes
```

- `safeParse` **no lanza error**: devuelve `{ success: true, data }` o `{ success: false, error }`.
- `data` viene **limpia y transformada** (ver `.trim()`, `.toLowerCase()`).

### 7.2 Herramientas que usamos

| Pieza | Qué hace | Dónde |
|---|---|---|
| `.trim()` / `.toLowerCase()` | Limpia el texto antes de validar | correo |
| `.min(1, { error, abort: true })` | Si está vacío, muestra "Ingresa tu correo" y **no sigue** validando (evita mostrar dos errores) | correo, contraseña, nombre |
| `.pipe(z.email(...))` | "Después de limpiar, comprueba que sea email" | correo |
| `.refine(fn, msg)` | Regla personalizada (ej. "nombre y apellido = 2 palabras") | nombre, contraseña del registro |
| `.transform(fn)` | Cambia el valor (ej. teléfono → `+56 9 XXXX XXXX`) | teléfono, nombre |
| `z.literal(true, msg)` | Exige exactamente `true` | aceptar términos |
| `z.enum([...])` | Uno de una lista | comuna, especialidad, rol |
| `z.discriminatedUnion("role", [...])` | "Si `role` es client, valida estos campos; si es pro, estos otros" | registro |
| `z.flattenError(error)` | Convierte el error en `{ fieldErrors: { email: ["msg"] } }` | ambos |

### 7.3 El mismo esquema en cliente y servidor

Este es un punto clave del diseño:

- **En el navegador**, `validateLogin(values)` se ejecuta en cada tecla → feedback inmediato.
- **En el servidor**, el caso de uso vuelve a llamar `loginSchema.safeParse(...)`.

¿Por qué dos veces? Porque **el cliente no es confiable**: cualquiera puede saltarse el JavaScript del navegador y enviar datos directo al servidor. La validación del cliente es para la *comodidad*; la del servidor es para la *seguridad*. Usar el mismo esquema garantiza que ambas digan lo mismo.

### 7.4 Registro: un esquema que cambia según el rol

```ts
const clientSchema = baseSchema.extend({
  role: z.literal("client"),
  commune: z.enum(COMMUNE_VALUES, "Selecciona tu comuna."),
  address: z.string().trim().max(120, "..."),
});

const proSchema = baseSchema.extend({
  role: z.literal("pro"),
  category: z.enum(CATEGORY_VALUES, "Selecciona tu especialidad."),
  license: z.string().trim().max(40, "..."),
});

export const registroSchema = z.discriminatedUnion("role", [clientSchema, proSchema]);
```

`baseSchema` tiene lo común (nombre, teléfono, correo, contraseña, términos). Cada rol le agrega lo suyo con `.extend`. zod mira `role` y elige cuál aplicar.

### 7.5 Reglas puras (`domain/rules/`)

Algunas reglas se usan en más de un lugar, así que viven aparte como funciones simples:

```ts
// password.rules.ts
export const PASSWORD_RULES = [
  { id: "length", label: "8+ caracteres",       test: (v) => v.length >= 8 },
  { id: "upper",  label: "1 mayúscula",          test: (v) => /[A-ZÁÉÍÓÚÑ]/.test(v) },
  { id: "number", label: "1 número o símbolo",   test: (v) => /[0-9\W_]/.test(v) },
];
```

La usan **dos** consumidores: el esquema zod (`isPasswordValid`) y el medidor visual de fuerza (`PasswordStrengthMeter`). Una sola fuente de verdad: si cambias una regla, cambian los dos.

```ts
// telefono.rules.ts
normalizeChileanMobile("987654321")      // "+56 9 8765 4321"
normalizeChileanMobile("+56 9 8765 4321") // "+56 9 8765 4321"
normalizeChileanMobile("12345")           // null (inválido)
```

Quita todo lo que no sea dígito, quita el `56` inicial si está, exige 9 dígitos empezando en 9 y lo formatea.

---

## 8. El viaje completo de un clic: Registro paso a paso

Seguiremos los datos desde la pantalla hasta el backend y de vuelta.

### Mapa de archivos del registro

```
app/(public)/registro/
├── page.tsx                  re-exporta default + metadata
├── page.uc.tsx               layout: panel de marca + formulario + pie legal
└── page.cb.ts                metadata, LEGAL_LINKS

modules/registro/
├── domain/
│   ├── constants/registro.catalogos.ts      COMMUNES, CATEGORIES, INITIAL_REGISTRO_VALUES
│   ├── interfaces/i.registro.form.ts        RegistroRole, IRegistroFormValues, RegistroField, RegistroErrors
│   ├── interfaces/i.registro.state.ts       IRegistroState (respuesta a la vista)
│   ├── interfaces/i.registro.repository.ts  contrato IRegistroRepository
│   ├── dto/input/i.registrar.usuario.dto.input.ts
│   ├── dto/output/i.registrar.usuario.dto.output.ts
│   ├── rules/password.rules.ts
│   ├── rules/telefono.rules.ts
│   └── schemas/registro.schema.ts
├── application/use-cases/registrar.usuario.use.case.ts
├── infrastructure/repositories/registro.api.repository.ts
└── presentation/
    ├── actions/registrar.usuario.action.ts
    └── components/
        ├── registroBrandPanel/      panel izquierdo (marca, imagen, pilares)
        ├── registroForm/            el formulario
        ├── passwordStrengthMeter/   barra "Fuerza: Segura" + checklist
        └── registroSuccess/         tarjeta "¡Registro completado!"
```

### Paso 0 — Definir los tipos (domain/interfaces)

Antes de escribir lógica, se define **qué datos existen**:

```ts
// i.registro.form.ts
export type RegistroRole = "client" | "pro";          // sólo puede ser uno de estos dos textos

export interface IRegistroFormValues {                // lo que el usuario edita
  role: RegistroRole;
  fullName: string;
  phone: string;
  email: string;
  password: string;
  commune: string;
  address: string;
  category: string;
  license: string;
  acceptTerms: boolean;
  acceptPromos: boolean;
}

export type RegistroField = keyof IRegistroFormValues;   // "role" | "fullName" | "phone" | ...
export type RegistroErrors = Partial<Record<RegistroField, string>>;  // { email?: "msg", phone?: "msg", ... }
```

`keyof`, `Partial` y `Record` son utilidades de TypeScript:
- `keyof X` → la unión de los nombres de propiedades de X.
- `Record<K, V>` → objeto con claves K y valores V.
- `Partial<X>` → lo mismo que X pero todo opcional.

Y la respuesta que el servidor le devuelve a la vista:

```ts
// i.registro.state.ts
export type IRegistroState =
  | { status: "idle" }                                   // aún no se envía nada
  | { status: "invalid"; errors: RegistroErrors }        // el servidor encontró datos inválidos
  | { status: "email_exists"; email: string }            // correo ya registrado
  | { status: "error"; message: string }                 // otro error
  | { status: "success"; email: string; role: RegistroRole };
```

Esto se llama **unión discriminada**: según el valor de `status`, TypeScript sabe qué otros campos existen. Si escribes `if (state.status === "success")`, dentro del `if` TypeScript sabe que `state.email` existe.

### Paso 1 — La persona ve el formulario

`page.uc.tsx` arma la pantalla:

```tsx
<div className="flex min-h-dvh ... lg:flex-row">
  <RegistroBrandPanel />          {/* izquierda: marca */}
  <main>
    <RegistroForm />              {/* derecha: formulario */}
    <footer>...LEGAL_LINKS...</footer>
  </main>
</div>
```

`RegistroForm.uc.tsx` llama a su hook: `const method = useRegistroForm(props);`

El hook arranca con:

```ts
const [values, setValues] = useState({ ...INITIAL_REGISTRO_VALUES, ...defaultValues });
const [touched, setTouched] = useState({});            // qué campos ya "visitó" la persona
const [submitAttempted, setSubmitAttempted] = useState(false);
const [showPassword, setShowPassword] = useState(false);
```

### Paso 2 — La persona escribe

Cada `TextField` está **controlado**: su valor viene del estado y cada tecla lo actualiza.

```tsx
<TextField
  id={method.fieldId("email")}                 // "registro-email"
  name="email"                                 // nombre con el que viaja en FormData
  value={method.values.email}                  // el valor sale del estado
  onChange={method.handleChange("email")}      // cada tecla actualiza el estado
  onBlur={method.handleBlur("email")}          // al salir del campo, se marca "touched"
  error={method.errorFor("email")}             // mensaje de error (o undefined)
/>
```

`handleChange("email")` es una **función que devuelve otra función** (se llama *currying*). Así un solo handler sirve para todos los campos:

```ts
const handleChange = (field) => (event) => setField(field, event.target.value);
```

### Paso 3 — Validación en vivo y "cuándo mostrar el error"

```ts
const errors = useMemo(() => validateRegistro(values), [values]);

const errorFor = (field) => {
  if (field === "email" && emailTaken) return "Este correo ya tiene una cuenta.";
  return submitAttempted || touched[field] ? errors[field] : undefined;
};
```

Los errores se calculan **siempre**, pero sólo se **muestran** si:
- la persona ya salió de ese campo (`touched`), o
- ya intentó enviar (`submitAttempted`).

Así no aparece "correo inválido" cuando apenas escribió la primera letra. Esto es una decisión de experiencia de usuario (UX).

**Detalle del teléfono:** al salir del campo, se normaliza:

```ts
const handleBlurPhone = () => {
  const normalized = normalizeChileanMobile(values.phone);
  if (normalized) setField("phone", normalized);   // "987654321" → "+56 9 8765 4321"
  touchField("phone");
};
```

**Detalle del rol:** el selector "Soy Cliente / Soy Especialista" (`DataToggle`) cambia `values.role`, y la vista muestra campos distintos:

```tsx
{method.isClient ? ( <>comuna + dirección</> ) : ( <>especialidad + licencia</> )}
```

### Paso 4 — Clic en "Crear mi cuenta"

```tsx
<form action={method.formAction} onSubmit={method.handleSubmit} noValidate>
  <input type="hidden" name="role" value={method.values.role} />
  ...
</form>
```

Tres cosas a la vez:

1. `noValidate` → desactiva los globos de error nativos del navegador (usamos los nuestros).
2. `onSubmit` se ejecuta **primero**:
   ```ts
   const handleSubmit = (event) => {
     setSubmitAttempted(true);                             // desde ahora se ven todos los errores
     const first = FIELD_ORDER.find((f) => errors[f]);     // primer campo con error, en orden visual
     if (first) {
       event.preventDefault();                             // ¡CANCELA el envío!
       focusField(first);                                  // pone el cursor en ese campo
     }
   };
   ```
3. Si no se canceló, React ejecuta `action={formAction}`: junta todos los `<input name="...">` en un **`FormData`** y llama a la acción.

> **¿Por qué el `<input type="hidden" name="role">`?** El rol no es un input de texto, es un botón con estado. Para que viaje en el `FormData`, lo ponemos en un input oculto.

### Paso 5 — `useActionState` envía al servidor

```ts
const [state, formAction, isLoading] = useActionState(async (prev, formData) => {
  const result = await registrarUsuarioAction(prev, formData);
  if (result.status === "success") callBackFunction?.({ email: result.email, role: result.role });
  return result;
}, initialRegistroState);
```

- Mientras espera, `isLoading = true` → el botón muestra spinner y "Verificando y creando cuenta...".
- `callBackFunction?.(...)` → el `?.` significa "llámala sólo si existe" (es opcional).

### Paso 6 — La Server Action (presentation/actions)

```ts
"use server";

function readRegistroFormData(formData: FormData): IRegistroFormValues {
  const str = (key) => { const v = formData.get(key); return typeof v === "string" ? v : ""; };
  return {
    role: str("role") === "pro" ? "pro" : "client",
    fullName: str("fullName"),
    ...
    acceptTerms: formData.get("acceptTerms") === "on",   // un checkbox marcado envía "on"
  };
}

export async function registrarUsuarioAction(_prev, formData) {
  return registrarUsuarioUseCase(readRegistroFormData(formData), new RegistroApiRepository());
}
```

Su trabajo es **sólo traducir y conectar**:
- traduce `FormData` (cosa de la web) a `IRegistroFormValues` (cosa de nuestro dominio);
- crea el repositorio real y se lo entrega al caso de uso.

> El parámetro `_prev` empieza con guion bajo para indicar "lo recibo porque es obligatorio, pero no lo uso".

### Paso 7 — El caso de uso (application/use-cases)

```ts
export async function registrarUsuarioUseCase(values, repository): Promise<IRegistroState> {
  const parsed = registroSchema.safeParse(values);                         // 1. validar de nuevo
  if (!parsed.success) return { status: "invalid", errors: toFieldErrors(parsed.error) };

  const data = parsed.data;                                                // ya limpio y normalizado
  const result = await repository.registrarUsuario(toRegistrarUsuarioDto(data));   // 2. llamar al backend

  if (result.ok) return { status: "success", email: data.email, role: data.role }; // 3. traducir

  switch (result.reason) {
    case "email_exists": return { status: "email_exists", email: data.email };
    case "invalid":      return { status: "error", message: result.message ?? MSG_INVALIDO };
    default:             return { status: "error", message: MSG_NO_DISPONIBLE };
  }
}
```

Fíjate que **recibe el repositorio por parámetro** en vez de crearlo. Eso se llama **inyección de dependencias**. Ventaja: en una prueba automática le puedes pasar un repositorio falso:

```ts
const repoFalso = { registrarUsuario: async () => ({ ok: false, reason: "email_exists" }) };
await registrarUsuarioUseCase(valores, repoFalso);   // → { status: "email_exists", ... }
```

`??` es el operador *nullish*: "usa lo de la izquierda; si es `null`/`undefined`, usa lo de la derecha".

### Paso 8 — El DTO y el repositorio (infrastructure)

**DTO** = *Data Transfer Object*: la forma exacta en que los datos viajan al backend. No es igual al formulario: por ejemplo, un cliente no envía `category`, y los opcionales vacíos se envían como `undefined`.

```ts
export function toRegistrarUsuarioDto(data) {
  const base = { role, fullName, phone, email, password, acceptPromos };
  return data.role === "client"
    ? { ...base, commune: data.commune, address: data.address || undefined }
    : { ...base, category: data.category, license: data.license || undefined };
}
```

El **repositorio** implementa el contrato `IRegistroRepository`:

```ts
export class RegistroApiRepository implements IRegistroRepository {
  constructor(private readonly baseUrl = process.env.MARKETPLACE_API_URL) {}

  async registrarUsuario(input) {
    if (!this.baseUrl) {
      if (process.env.NODE_ENV !== "production") return simularRegistro(input);   // modo desarrollo
      return { ok: false, reason: "unavailable" };
    }
    try {
      const res = await fetch(new URL("/auth/register", this.baseUrl), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),     // si tarda más de 10 s, se corta
      });
      if (res.status === 409) return { ok: false, reason: "email_exists" };
      if (res.status === 400 || res.status === 422) { ... return { ok: false, reason: "invalid", message } }
      if (!res.ok) return { ok: false, reason: "unavailable" };
      return { ok: true, userId: body.id ?? "" };
    } catch (error) {
      return { ok: false, reason: "unavailable" };   // sin red, timeout, etc.
    }
  }
}
```

Puntos importantes:

- **Códigos HTTP**: `201` creado, `409` conflicto (ya existe), `400/422` datos inválidos, otros = falla.
- **Nunca lanza errores hacia arriba**: todo termina en un `{ ok: false, reason }`. Así el caso de uso siempre sabe qué responder.
- **Modo simulado**: si no hay `MARKETPLACE_API_URL` y no estamos en producción, `simularRegistro` espera 900 ms y responde éxito (o "correo ya existe" si el correo es `existe@hogarconecta.cl`). Esto permite trabajar en la pantalla sin tener el backend.
- `process.env.X` lee **variables de entorno** (configuración que vive fuera del código, por ejemplo en un archivo `.env.local`).

### Paso 9 — De vuelta en la pantalla

`state` cambia y React vuelve a dibujar. La vista reacciona:

```tsx
if (method.state.status === "success") {
  return <RegistroSuccess email={...} role={...} />;     // reemplaza TODO el formulario
}

{method.emailTaken && <Alert tone="error" title="Este correo electrónico ya está registrado" ... />}
{method.serverError && <Alert tone="error" title="No pudimos completar el registro">...}
{method.hasInvalidResponse && <Alert tone="warning" title="Revisa los datos marcados">...}
```

`emailTaken` es inteligente: sólo es `true` si el correo **que está escrito ahora** es el que el servidor rechazó. Si la persona lo cambia, el aviso desaparece solo:

```ts
const emailTaken = state.status === "email_exists" && values.email.trim().toLowerCase() === state.email;
```

### Componentes auxiliares del registro

- **`PasswordStrengthMeter`**: usa `getPasswordStrength` y `PASSWORD_RULES` para pintar una barra de 3 segmentos y el checklist ("8+ caracteres ✓"). También exporta `PasswordStrengthLabel` ("Fuerza: Segura") que se pone a la derecha de la etiqueta del campo.
- **`RegistroSuccess`**: tarjeta final con un checklist distinto según el rol (`CHECKLIST[role]`) y un botón a `/login`.
- **`RegistroBrandPanel`**: panel izquierdo; su `.cb.ts` sólo devuelve textos e imágenes (no hay estado).

---

## 9. El Login: qué cambia respecto al Registro

El login se construyó **copiando la receta del registro** a partir del diseño `diseño/login/code.html`. Aquí sólo explicamos lo nuevo o distinto.

### Mapa de archivos del login

```
app/(public)/login/
├── page.tsx                  re-exporta default + metadata
├── page.uc.tsx               layout: LoginBrandPanel (5/12) + LoginForm (7/12) + pie
└── page.cb.ts                metadata, LEGAL_LINKS

modules/login/
├── domain/
│   ├── interfaces/i.login.form.ts         LoginRole, ILoginFormValues, LoginField, LoginErrors
│   ├── interfaces/i.login.state.ts        ILoginState
│   ├── interfaces/i.login.repository.ts   contrato ILoginRepository
│   ├── dto/input/i.iniciar.sesion.dto.input.ts
│   ├── dto/output/i.iniciar.sesion.dto.output.ts
│   └── schemas/login.schema.ts
├── application/use-cases/iniciar.sesion.use.case.ts
├── infrastructure/repositories/login.api.repository.ts
└── presentation/
    ├── actions/iniciar.sesion.action.ts
    └── components/
        ├── loginBrandPanel/
        └── loginForm/
```

### 9.1 De diseño HTML a componentes

El archivo `code.html` es un prototipo estático: HTML + Tailwind por CDN + un `<script>` que cambia clases con `document.getElementById(...)`. Para pasarlo a React:

| En el HTML del diseño | En React |
|---|---|
| `class="..."` | `className="..."` |
| `<span class="material-symbols-outlined">mail</span>` | `<Icon name="mail" />` |
| `style="font-variation-settings: 'FILL' 1"` | `<Icon filled />` |
| `<input ... class="...">` con icono | `<TextField icon="mail" ... />` |
| `<button class="... bg-primary-container ...">` | `<Button>` |
| Bloques "ocultos" con `class="hidden"` que el script muestra | `{condicion && <Alert ... />}` |
| `function setRole(role) { ... className = ... }` | `useState` + `cn(...)` según el valor |
| `function togglePasswordVisibility()` | `showPassword` + `type={showPassword ? "text" : "password"}` |
| `<a href="#registro">` | `<Link href="/registro">` (navegación sin recargar la página) |
| Datos repetidos (3 píldoras) | Un arreglo en el `.cb.ts` + `.map()` en el `.uc.tsx` |

**Lo que NO se pasó:** la barra "Modo Demo UI" (Normal / Cargando / Error / Validación / Éxito). En el diseño sirve para *mostrar* los estados; en la app real esos estados ocurren de verdad según lo que hace la persona.

### 9.2 Los estados del diseño, ahora reales

| Estado del diseño | Cuándo ocurre en la app | Cómo se ve |
|---|---|---|
| Normal | Al cargar | Formulario vacío |
| Validación | Correo mal escrito o contraseña < 8, tras salir del campo o enviar | Campo en rojo + mensaje |
| Cargando | Mientras `isLoading` | Spinner + "Iniciando sesión..." |
| Error Clave | El backend responde 401 | `Alert` "Credenciales incorrectas" |
| Éxito | El backend responde 200 | `Alert` verde + botón "Redirigiendo..." + redirección en 2 s |

### 9.3 Esquema más simple

El login **no** exige mayúscula/número (eso es al crear la clave). Sólo:

```ts
export const loginSchema = z.object({
  role: z.enum(["client", "pro"]),
  email: z.string().trim().toLowerCase()
          .min(1, { error: "Ingresa tu correo electrónico.", abort: true })
          .pipe(z.email("Ingresa un formato de correo válido...")),
  password: z.string()
          .min(1, { error: "Ingresa tu contraseña.", abort: true })
          .min(8, "La contraseña debe tener al menos 8 caracteres."),
  rememberMe: z.boolean(),
});
```

### 9.4 Lo nuevo: guardar la sesión

Registrarse crea una cuenta. **Iniciar sesión** además tiene que *recordar* que la persona entró. Para eso el backend devuelve un **token** (una "llave" temporal), y lo guardamos en una **cookie**.

La sesión no es sólo del login: también la usan el proxy, el menú lateral, el dashboard y "Cerrar sesión". Por eso vive en su propio módulo, **`modules/sesion/`** (ver sección 16), y el login lo importa.

Siguiendo la arquitectura, primero se define el **contrato** en `domain`:

```ts
// modules/sesion/domain/interfaces/i.session.store.ts
export interface ISessionStore {
  save(token: string, persistent: boolean): Promise<void>;   // lo usa el login
  read(): Promise<string | undefined>;                       // lo usa la zona privada
  clear(): Promise<void>;                                    // lo usa "Cerrar sesión"
}
```

Y la **implementación** en `infrastructure`:

```ts
// modules/sesion/infrastructure/session/cookie.session.store.ts
import "server-only";
import { cookies } from "next/headers";

export class CookieSessionStore implements ISessionStore {
  async save(token, persistent) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {      // SESSION_COOKIE = "hc_session"
      httpOnly: true,                                    // JavaScript del navegador NO puede leerla
      secure: process.env.NODE_ENV === "production",     // sólo por HTTPS en producción
      sameSite: "lax",                                   // protege contra ataques CSRF básicos
      path: "/",                                         // válida en todo el sitio
      ...(persistent ? { maxAge: 60 * 60 * 24 * 30 } : {}),  // "Recordarme" = 30 días
    });
  }
}
```

**¿Qué es una cookie?** Un dato pequeño que el servidor le pide al navegador guardar, y que el navegador devuelve automáticamente en cada petición siguiente. Así el servidor sabe quién eres.

- **`httpOnly`**: es la protección más importante. Si alguien logra inyectar JavaScript malicioso en la página, igual no puede robar el token.
- **Sin `maxAge`** es una *cookie de sesión*: se borra al cerrar el navegador. **Con `maxAge`** sobrevive. Eso es exactamente lo que hace "Recordarme en este equipo".
- **El token nunca llega al navegador como dato**: el caso de uso lo guarda y a la vista sólo le devuelve `{ status: "success", displayName }`.

### 9.5 El caso de uso recibe DOS dependencias

```ts
export async function iniciarSesionUseCase(values, repository, sessionStore) {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return { status: "invalid", errors: toFieldErrors(parsed.error) };

  const data = parsed.data;
  const result = await repository.iniciarSesion(toIniciarSesionDto(data));

  if (result.ok) {
    await sessionStore.save(result.token, data.rememberMe);     // ← paso nuevo
    return { status: "success", email: data.email, role: data.role, displayName: result.displayName };
  }

  switch (result.reason) {
    case "invalid_credentials": return { status: "invalid_credentials" };
    case "invalid":             return { status: "error", message: result.message ?? MSG_INVALIDO };
    default:                    return { status: "error", message: MSG_NO_DISPONIBLE };
  }
}
```

El caso de uso **no sabe** que existen cookies: sólo sabe que hay "algo" con un método `save`. Mañana podría guardarse en otro lado sin tocar este archivo.

Y la acción conecta las piezas reales:

```ts
export async function iniciarSesionAction(_prev, formData) {
  return iniciarSesionUseCase(readLoginFormData(formData), new LoginApiRepository(), new CookieSessionStore());
}
```

### 9.6 El repositorio del login

Igual que el del registro, pero contra `POST /auth/login`:

| Respuesta del backend | Resultado |
|---|---|
| `200 { token, displayName }` | `{ ok: true, token, displayName }` |
| `200` sin `token` | `{ ok: false, reason: "unavailable" }` (respuesta rota) |
| `401` | `{ ok: false, reason: "invalid_credentials" }` |
| `400` / `422` | `{ ok: false, reason: "invalid", message }` |
| otro / error de red | `{ ok: false, reason: "unavailable" }` |

Si el backend no manda `displayName`, se saca del correo: `carlos.mendoza@x.cl` → `"Carlos"`.

**Modo simulado** (sin `MARKETPLACE_API_URL`, fuera de producción): cualquier contraseña válida entra; la contraseña `incorrecta1` devuelve credenciales incorrectas. El token falso que entrega lleva dentro el correo, el rol y el nombre (`crearTokenDev`), para que la simulación de `/auth/me` de la zona privada sepa quién eres.

### 9.7 Detalles del formulario de login

**Selector de rol hecho a mano.** El registro usa `DataToggle variant="card"`, pero el diseño del login muestra un control segmentado distinto (fondo gris, opción activa blanca). Se escribió directamente en la vista, con accesibilidad:

```tsx
<div role="radiogroup" aria-label="Tipo de perfil" className="flex ... bg-surface-container p-1.5">
  {method.roleOptions.map((opt) => {
    const checked = method.values.role === opt.value;
    return (
      <button type="button" role="radio" aria-checked={checked}
              onClick={() => method.handleChangeRole(opt.value)}
              className={cn("flex-1 ...", checked ? "bg-surface-container-lowest font-bold" : "text-on-surface-variant")}>
        <Icon name={opt.icon} filled={checked} /> {opt.label}
      </button>
    );
  })}
</div>
```

`role="radiogroup"` / `role="radio"` / `aria-checked` le dicen a los lectores de pantalla (personas ciegas) que esto funciona como opciones exclusivas.

**El aviso de credenciales se esconde al corregir.** Se agregó un estado `editedAfterSubmit`:

```ts
const showInvalidCredentials = state.status === "invalid_credentials" && !isLoading && !editedAfterSubmit;
```

- Al enviar → `editedAfterSubmit = false` (se puede mostrar el aviso).
- Al escribir en un campo → `editedAfterSubmit = true` (se oculta: la persona ya está corrigiendo).

**Redirección tras el éxito**, con `useEffect` + `setTimeout` (ver 6.5) y `useRouter()` de `next/navigation`. La ruta destino es una prop con valor por defecto: `redirectTo = "/dashboard"`.

**Botón según el estado:**

```tsx
{method.isSuccess ? (
  <Button variant="secondary" leftIcon="done_all" disabled>Redirigiendo...</Button>
) : (
  <Button type="submit" leftIcon="login" loading={method.isLoading} loadingText="Iniciando sesión...">
    Iniciar sesión
  </Button>
)}
```

**Autocompletado correcto:** `autoComplete="email"` y `autoComplete="current-password"` (en el registro es `"new-password"`). Así el gestor de contraseñas del navegador sabe si debe *sugerir* una clave guardada o *generar* una nueva.

### 9.8 El panel de marca

`LoginBrandPanel.cb.ts` devuelve los datos (imágenes, nota 4.9/5, las 3 píldoras, el testimonio) y `LoginBrandPanel.uc.tsx` los dibuja. Las píldoras son un arreglo:

```ts
const TRUST_PILLS = [
  { id: "sec",      icon: "electric_meter", iconClassName: "text-secondary-fixed",       title: "Técnicos SEC", caption: "100% Verificados" },
  { id: "garantia", icon: "verified",       iconClassName: "text-on-tertiary-container", title: "6 Meses",      caption: "Garantía total" },
  { id: "custodia", icon: "lock",           iconClassName: "text-secondary-container",   title: "En Custodia",  caption: "Pago contra entrega" },
];
```

```tsx
<ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
  {method.trustPills.map((pill) => (
    <li key={pill.id}> <Icon name={pill.icon} className={pill.iconClassName} /> ... </li>
  ))}
</ul>
```

Si mañana hay una cuarta píldora, sólo se agrega al arreglo.

---

## 10. Los estilos: Tailwind y el design system

### 10.1 Tailwind en 30 segundos

En vez de escribir CSS aparte, se ponen clases utilitarias:

| Clase | Significa |
|---|---|
| `flex`, `flex-col`, `items-center`, `justify-between`, `gap-3` | Layout con flexbox |
| `grid grid-cols-3` | Rejilla de 3 columnas |
| `p-6`, `px-4`, `py-2.5`, `mt-auto` | Padding / margin (1 unidad = 0.25rem = 4px) |
| `w-full`, `max-w-md`, `h-12`, `min-h-dvh` | Tamaños (`dvh` = alto real de la ventana en móvil) |
| `rounded-full`, `rounded-2xl` | Bordes redondeados |
| `shadow-sm`, `shadow-xl` | Sombras |
| `text-body-md`, `font-bold`, `tracking-tight` | Tipografía |
| `bg-primary-container`, `text-on-primary` | Colores **del design system** |
| `hover:...`, `focus-visible:...`, `disabled:...` | Estados |
| `sm:`, `lg:`, `xl:` | **Responsive**: aplica desde ese ancho hacia arriba |
| `opacity-25`, `blur-3xl`, `backdrop-blur-md` | Efectos |

**Responsive** (diseño "mobile first"): sin prefijo aplica a todo; `lg:` sólo en pantallas grandes.

```html
<div class="flex flex-col lg:flex-row">   <!-- móvil: uno bajo otro · escritorio: lado a lado -->
<aside class="w-full lg:w-5/12">          <!-- móvil: ancho completo · escritorio: 5/12 -->
```

### 10.2 Los colores con nombre (tokens)

En `app/globals.css`, dentro de `@theme { ... }`, se definen los colores del design system (estilo Material 3):

```css
--color-primary: #003748;
--color-primary-container: #164e63;
--color-on-primary: #ffffff;
--color-secondary: #006a63;
...
```

Tailwind genera automáticamente `bg-primary`, `text-on-primary`, etc. **Regla:** el color `on-X` es el que se usa *encima* de `X` (texto sobre fondo). `bg-primary-container` + `text-on-primary` = texto blanco sobre azul petróleo.

También hay tipografías (`text-headline-lg`, `text-label-sm`...), sombras (`shadow-level-1`, `shadow-focus`) y animaciones (`animate-fade-in`). Así todo el sitio usa los mismos valores que el diseño (`diseño/DESIGN.md`).

### 10.3 La función `cn`

```ts
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

cn("px-4", checked && "font-bold", error ? "text-error" : "text-on-surface")
// si checked=true, error=false → "px-4 font-bold text-on-surface"
```

Une clases y descarta las `false`/`undefined`. Sirve para clases condicionales.

### 10.4 Componentes reutilizables (`components/ui/`)

En vez de repetir 15 clases en cada input, hay componentes ya estilizados. Se importan desde un solo lugar:

```ts
import { Alert, Button, Checkbox, Icon, TextField } from "@/components/ui";
```

| Componente | Uso en registro/login |
|---|---|
| `TextField` | Inputs con etiqueta, icono, error, botón a la derecha (`trailing`) y contenido debajo (`footer`) |
| `SelectField` | Selects (comuna, especialidad) |
| `Checkbox` | "Acepto términos", "Recordarme" |
| `Button` | Variantes `primary`, `secondary`, `surface`...; props `loading`, `loadingText`, `leftIcon`, `fullWidth` |
| `Alert` | Avisos de error / éxito / advertencia (`tone`) |
| `Icon` | Íconos de Google Material Symbols (`name`, `size`, `filled`) |
| `DataToggle` | Selector de rol del registro |
| `Badge`, `Stat`, `MediaList`, `SectionHeader`, `List` | Elementos de los paneles |
| `useToast()` | Notificaciones flotantes ("Inicio con Google no disponible") |

`useToast` funciona porque `app/layout.tsx` envuelve todo en `<ToastProvider>`.

Los íconos son una **fuente tipográfica** (Material Symbols) cargada en `app/layout.tsx`: el texto `mail` dentro de un `<span>` con esa fuente se dibuja como un sobre.

---

## 11. Los errores que corregimos (y qué enseñan)

### Error 1: `404 This page could not be found` en `/registro`

- **Causa:** la carpeta tenía `page.uc.tsx` y `page.cb.ts`, pero **no** `page.tsx`.
- **Por qué:** Next.js sólo busca el nombre exacto `page.tsx`. El patrón `cb/uc` es nuestro; Next.js no lo conoce.
- **Solución:** crear `page.tsx` que re-exporta.
- **Lección:** cada ruta necesita su `page.tsx`. En este proyecto siempre es un puente de 2 líneas.

### Error 2: `The default export is not a React Component in "/login/page"`

- **Causa:** en `login/` existían `page.ts` (vacío, 0 bytes) **y** `page.tsx`. Next.js tomó el vacío.
- **Por qué:** un archivo vacío no exporta nada, así que su `default` es `undefined`, no un componente.
- **Solución:** borrar `page.ts`.
- **Lección:** un solo archivo `page.*` por carpeta. Si ves errores raros, revisa archivos vacíos o duplicados.

### Error 3 (evitado): leer cookies fuera de `<Suspense>`

- **Contexto:** este proyecto tiene `cacheComponents: true` en `next.config.ts`.
- **Regla:** con esa opción, Next.js intenta pre-armar cada página una sola vez para todos. Leer `cookies()` depende de *quién* pide la página, así que ese código **debe** ir dentro de un `<Suspense>`; si no, Next.js da error.
- **Cómo se resolvió:** el layout privado no lee la sesión; sólo el menú lateral, el menú de usuario y el contenido del dashboard la leen, y cada uno va en su `<Suspense>` con un "esqueleto" de carga (ver sección 16).

---

## 12. Cómo probarlo paso a paso

1. En una terminal, dentro de `marketplace-shell/`:
   ```bash
   npm run dev
   ```
2. Abre `http://localhost:3000/login` y `http://localhost:3000/registro`.

### Casos de prueba del login (modo simulado)

| Qué haces | Qué deberías ver |
|---|---|
| Clic en "Iniciar sesión" con todo vacío | Errores en ambos campos y el cursor en el correo |
| Escribes `hola` en el correo y sales del campo | "Ingresa un formato de correo válido..." |
| Contraseña `1234` | "La contraseña debe tener al menos 8 caracteres." |
| Correo válido + `incorrecta1` | Spinner ~1 s, luego "Credenciales incorrectas" |
| Después de eso, escribes en un campo | El aviso desaparece |
| Correo válido + `cualquier8` | Spinner, aviso verde, "Redirigiendo..." y a los 2 s va a `/dashboard` |
| Clic en "Soy Especialista" | Aparece el recuadro "Acceso a tu panel de solicitudes..." |
| Clic en el ojo | Se ve/oculta la contraseña |
| Clic en "Continuar con Google" | Notificación "no disponible" |

Para ver la cookie: herramientas de desarrollador del navegador (F12) → **Application** → **Cookies** → `hc_session`.

### Casos de prueba del registro

| Qué haces | Qué deberías ver |
|---|---|
| Teléfono `987654321` y sales del campo | Se transforma en `+56 9 8765 4321` |
| Nombre de una sola palabra | "Ingresa tu nombre y apellido." |
| Contraseña `abc` | Medidor en "Débil", checklist incompleto |
| Cambias a "Soy Especialista" | Comuna/dirección se reemplazan por especialidad/licencia |
| Correo `existe@hogarconecta.cl` | Aviso "Este correo electrónico ya está registrado" |
| Todo bien | Tarjeta "¡Registro Completado!" |

### Conectar el backend real

Crea `marketplace-shell/.env.local` (no se sube al repositorio):

```
MARKETPLACE_API_URL=https://url-de-tu-api
```

Reinicia `npm run dev`. Ahora los repositorios usarán `fetch` en vez de la simulación.

### Verificaciones automáticas

```bash
npx tsc --noEmit          # ¿hay errores de tipos?
npx eslint modules app    # ¿hay problemas de estilo/código?
```

---

## 13. Cómo crear un módulo nuevo siguiendo la receta

Supón que hay que construir "Recuperar contraseña". El orden recomendado es **de adentro hacia afuera**:

1. **Mira el diseño** (`diseño/<pantalla>/code.html` y `screen.png`). Anota: campos, estados (cargando, error, éxito), textos.
2. **domain/interfaces**: `i.recuperar.form.ts` (valores del formulario) e `i.recuperar.state.ts` (respuestas posibles para la vista).
3. **domain/dto**: qué se envía al backend y qué responde.
4. **domain/schemas**: el esquema zod + `validateX` + `toFieldErrors` + `toXDto`.
5. **domain/interfaces**: el contrato del repositorio `i.recuperar.repository.ts`.
6. **application/use-cases**: validar → llamar al repositorio → traducir la respuesta a un estado.
7. **infrastructure/repositories**: el `fetch` real + una simulación para desarrollo.
8. **presentation/actions**: `"use server"`, leer el `FormData`, conectar el repositorio real.
9. **presentation/components**: `X.cb.ts` (hook con `useActionState`, estado, handlers) y `X.uc.tsx` (`"use client"`, JSX con los componentes de `@/components/ui`).
10. **app/(public)/recuperar-contrasena/**: `page.cb.ts` (metadata), `page.uc.tsx` (layout), `page.tsx` (re-export).
11. **Prueba** cada estado del diseño y corre `tsc` y `eslint`.

---

## 14. Glosario

| Término | Significado |
|---|---|
| **Componente** | Función de React que devuelve lo que se dibuja. |
| **Props** | Datos que un componente recibe desde afuera. |
| **Estado** | Datos internos que, al cambiar, redibujan el componente (`useState`). |
| **Hook** | Función de React que empieza con `use` (`useState`, `useEffect`, `useLoginForm`...). |
| **JSX** | Sintaxis tipo HTML dentro de JavaScript. |
| **Handler** | Función que responde a un evento (`handleClickX`, `handleChangeX`). |
| **Componente controlado** | Input cuyo valor viene del estado y se actualiza con `onChange`. |
| **Server Component** | Componente que se ejecuta en el servidor (por defecto en Next.js). |
| **Client Component** | Componente con `"use client"`; puede ser interactivo. |
| **Server Action** | Función con `"use server"`; corre en el servidor pero se llama desde un formulario. |
| **FormData** | Objeto que el navegador arma con los `<input name="...">` de un formulario. |
| **Route group** | Carpeta entre paréntesis `(public)` que agrupa rutas sin afectar la URL. |
| **Metadata** | Título y descripción de la página para el navegador y buscadores. |
| **Dominio** | Las reglas y conceptos del negocio, independientes de la tecnología. |
| **Caso de uso** | Un proceso del negocio paso a paso ("iniciar sesión"). |
| **Repositorio** | Clase que sabe obtener o guardar datos (en una API, base de datos...). |
| **Interface / contrato** | Descripción de qué métodos debe tener algo, sin decir cómo. |
| **DTO** | Forma exacta de los datos que viajan entre sistemas. |
| **Inyección de dependencias** | Pasar las herramientas por parámetro en vez de crearlas adentro. Permite probar con falsos. |
| **Esquema (zod)** | Descripción de cómo deben ser los datos, para validarlos. |
| **Unión discriminada** | Tipo con varias formas que se distinguen por un campo (`status`). |
| **Token** | "Llave" que entrega el backend tras iniciar sesión. |
| **Cookie** | Dato que el navegador guarda y reenvía al servidor en cada petición. |
| **httpOnly** | Cookie que el JavaScript del navegador no puede leer (más segura). |
| **Variable de entorno** | Configuración fuera del código (`process.env.MARKETPLACE_API_URL`). |
| **Design system** | Conjunto de colores, tipografías y componentes compartidos. |
| **Token de diseño** | Nombre para un valor de diseño (`primary-container` = `#164e63`). |
| **Responsive** | Que se adapta al tamaño de pantalla (`sm:`, `lg:`). |
| **Accesibilidad (a11y)** | Que lo puedan usar personas con discapacidad (`aria-*`, `role`, `label`). |
| **Shell** | Estructura fija de la zona privada: barra lateral, barra superior, menú de usuario. |
| **Proxy** | Archivo `proxy.ts` que corre antes de cada ruta (antes "middleware"). Aquí: revisa si hay cookie. |
| **DAL** | *Data Access Layer*: único lugar que lee la sesión (`getCurrentUser`). |
| **Suspense** | Componente de React que muestra un "fallback" mientras lo de adentro carga. |
| **Streaming** | Enviar la página por partes: lo fijo primero, lo personalizado cuando esté listo. |
| **Skeleton** | Versión gris "de relleno" de una pantalla mientras carga. |
| **Bearer token** | Forma estándar de enviar el token a una API: header `Authorization: Bearer <token>`. |
| `?.` | "Si existe, accede/llama": `callBack?.()`. |
| `??` | "Si es null/undefined, usa esto otro": `message ?? "por defecto"`. |
| `...obj` | *Spread*: copia las propiedades de un objeto. |

---

## 15. Ejercicios para practicar

Ordenados de más fácil a más difícil:

1. **Cambiar un texto.** Cambia "¡Bienvenido de nuevo!" por otro saludo. ¿En qué archivo está? (Pista: es vista).
2. **Agregar una píldora.** Agrega una cuarta píldora de confianza en el panel del login. ¿Tocaste el `.cb.ts` o el `.uc.tsx`? ¿Por qué? (Ojo: el grid tiene `sm:grid-cols-3`).
3. **Cambiar una regla.** Haz que la contraseña del login exija 10 caracteres. ¿Cuántos archivos tuviste que tocar? (Debería ser uno).
4. **Nueva comuna.** Agrega "Maipú, RM" al registro. ¿Se actualizó solo el esquema zod? ¿Por qué?
5. **Simulación.** Modifica `simularInicioSesion` para que el correo `bloqueado@hogarconecta.cl` devuelva `unavailable`. ¿Qué mensaje ve la persona?
6. **Un indicador más.** Agrega un quinto indicador al resumen simulado del cliente (`dashboard.simulacion.ts`). ¿Cómo se ve la grilla? ¿Qué clase cambiarías para que queden ordenados?
7. **Activar una sección.** Crea `app/(private)/solicitudes/page.tsx`, quita `soon: true` de "Mis solicitudes" en `navegacion.ts` y agrega `"/solicitudes/:path*"` al `matcher` de `proxy.ts`. ¿Por qué hace falta ese tercer paso?
8. **Seguir el rastro.** Con un token inválido en la cookie, ¿quién te manda a `/login`: el proxy o `getCurrentUser`? (Pista: sección 16.4).
9. **Módulo nuevo.** Construye "Recuperar contraseña" siguiendo la sección 13.

---

## 16. La zona privada: shell y dashboard

Después de iniciar sesión, la persona llega a `/dashboard`. Esa pantalla tiene dos partes:

- **El shell** ("cáscara"): la estructura fija que se repite en todas las páginas privadas: barra lateral, barra superior y menú de usuario.
- **El contenido**: lo que cambia en cada página; en este caso, el panel de inicio.

> No había diseño para el dashboard en `diseño/`, así que se construyó con el design system (`DESIGN.md`) y el mismo lenguaje visual del login (panel lateral azul petróleo, acentos turquesa y naranja).

### 16.1 Mapa de archivos

```
proxy.ts                                      ← filtro rápido: ¿hay cookie? si no → /login

app/(private)/
├── layout.tsx                                ← arma el shell para TODAS las páginas privadas
├── error.tsx                                 ← pantalla "algo salió mal" con botón Reintentar
└── dashboard/
    ├── page.tsx / page.uc.tsx / page.cb.ts   ← la página /dashboard

components/layout/                            ← piezas GENÉRICAS (no saben de usuarios ni roles)
├── AppShell.tsx                              ← une Sidebar + Header + contenido; abre/cierra el menú en mobile
├── Sidebar.tsx                               ← barra lateral (fija en escritorio, deslizable en mobile)
└── Header.tsx                                ← barra superior con botón ☰ y menú de usuario

modules/sesion/                               ← TODO lo de la sesión (lo usan login, proxy, shell y dashboard)
├── domain/constants/sesion.constants.ts      SESSION_COOKIE, LOGIN_PATH, HOME_PATH
├── domain/interfaces/                        IUsuarioSesion, ISessionStore, ISesionRepository, ISesionState
├── domain/dto/output/i.obtener.usuario.dto.output.ts
├── application/use-cases/                    obtener.usuario.actual / cerrar.sesion
├── infrastructure/session/cookie.session.store.ts   save / read / clear de la cookie
├── infrastructure/repositories/sesion.api.repository.ts   GET /auth/me
├── infrastructure/dev/dev.token.ts           tokens falsos para desarrollar sin API
├── presentation/data/sesion.dal.ts           getCurrentUser() / getSessionToken()
└── presentation/actions/cerrar.sesion.action.ts

modules/shell/                                ← piezas del shell que SÍ dependen del usuario
├── domain/constants/navegacion.ts            menú según el rol (cliente / especialista)
└── presentation/components/
    ├── shellBrand/          logo
    ├── sidebarNav/          (servidor) lee el rol y elige el menú
    ├── sidebarNavList/      (cliente) dibuja el menú y marca el enlace activo
    ├── sidebarSupport/      tarjeta "Soporte 24/7"
    ├── userMenu/            (servidor) lee el usuario
    └── userMenuDropdown/    (cliente) avatar, nombre, rol y "Cerrar sesión"

modules/dashboard/                            ← el panel de inicio, con sus 4 capas
├── domain/interfaces/i.resumen.dashboard.ts  IIndicador, IActividad, IResumenDashboard
├── domain/interfaces/i.dashboard.state.ts / i.dashboard.repository.ts
├── domain/dto/input|output/
├── application/use-cases/obtener.resumen.dashboard.use.case.ts
├── infrastructure/repositories/dashboard.api.repository.ts   GET /dashboard/resumen
├── infrastructure/repositories/dashboard.simulacion.ts       datos de ejemplo
└── presentation/components/
    ├── dashboardContent/    (servidor) saludo, indicadores, actividad, accesos directos
    └── dashboardSkeleton/   esqueleto mientras carga
```

**¿Por qué `components/layout/` y `modules/shell/` por separado?** `Sidebar`, `Header` y `AppShell` son "cajas vacías" reutilizables: reciben lo que van a mostrar por props y no saben nada del negocio. Lo que depende del usuario (qué menú mostrar, su nombre, cerrar sesión) vive en `modules/shell/`. El layout las junta.

### 16.2 Las dos barreras de seguridad

Proteger una página tiene **dos niveles**, y cada uno tiene su razón:

```
Petición a /dashboard
        │
        ▼
┌──────────────────────────────┐   ¿Hay cookie hc_session?
│ 1. proxy.ts  (rápido)        │── NO ──► redirige a /login (307), ni siquiera renderiza
└──────────────────────────────┘
        │ SÍ (pero podría ser falsa o estar vencida)
        ▼
┌──────────────────────────────┐   Pregunta a la API: ¿de quién es este token?
│ 2. getCurrentUser()  (real)  │── inválido ──► redirect("/login")
│    modules/sesion/.../dal    │── API caída ──► lanza error → error.tsx
└──────────────────────────────┘
        │ válido
        ▼
   Se dibuja la página con los datos del usuario
```

1. **`proxy.ts`** (antes se llamaba *middleware*; en Next.js 16 se renombró). Corre **antes** de renderizar, en cada petición, incluso en los *prefetch* (cuando Next.js precarga un enlace). Por eso debe ser instantáneo: **sólo mira si la cookie existe**, no la valida.
   ```ts
   export function proxy(request: NextRequest) {
     if (!request.cookies.get(SESSION_COOKIE)?.value) {
       return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
     }
     return NextResponse.next();
   }
   export const config = { matcher: ["/dashboard/:path*"] };   // a qué rutas se aplica
   ```
2. **`getCurrentUser()`**: la barrera real. Valida el token contra la API (`GET /auth/me`). Una cookie se puede inventar; la API es la que sabe si es válida.

> **Regla de seguridad:** ocultar un botón en la pantalla no protege nada. La protección real siempre está en el servidor, lo más cerca posible de los datos.

### 16.3 La Capa de Acceso a Datos (DAL)

`modules/sesion/presentation/data/sesion.dal.ts` es **el único lugar** donde la zona privada pregunta "¿quién es el usuario?":

```ts
export const getCurrentUser = cache(async (): Promise<IUsuarioSesion> => {
  const state = await obtenerUsuarioActualUseCase(new CookieSessionStore(), new SesionApiRepository());

  if (state.status === "authenticated") return state.user;
  if (state.status === "anonymous") redirect(LOGIN_PATH);
  throw new Error("No pudimos verificar tu sesión...");
});
```

- **`cache` (de React)**: el menú lateral, el menú de usuario y el dashboard llaman a `getCurrentUser()`, cada uno por su lado. Sin `cache` serían **3 llamadas** a la API por cada carga de página; con `cache`, la primera hace la consulta y las otras reutilizan el resultado (sólo dentro de la misma petición).
- **Tres resultados posibles** (`ISesionState`): `authenticated` (todo bien), `anonymous` (sin cookie o token rechazado → a login) y `unavailable` (la API no respondió → no sabemos, así que mostramos error en vez de echar a la persona).
- **`getSessionToken()`**: entrega el token a otros repositorios (como el del dashboard) para que llamen a la API *en nombre del usuario*. Sólo existe en el servidor; el token **nunca** llega al navegador.

### 16.4 `<Suspense>` y los esqueletos

Recordatorio de la sección 11: con `cacheComponents`, todo lo que lee cookies va dentro de `<Suspense>`.

```tsx
// app/(private)/layout.tsx
<AppShell
  brand={<ShellBrand />}                                    // estático: aparece al instante
  nav={
    <Suspense fallback={<SidebarNavSkeleton />}>            // mientras tanto: barras grises
      <SidebarNav />                                        // lee la sesión → elige el menú
    </Suspense>
  }
  navFooter={<SidebarSupport />}                            // estático
  userMenu={
    <Suspense fallback={<UserMenuSkeleton />}>
      <UserMenu />                                          // lee la sesión → nombre y avatar
    </Suspense>
  }
>
  {children}                                                // la página (/dashboard)
</AppShell>
```

`<Suspense fallback={X}>` significa: "mientras lo de adentro no esté listo, muestra X". Resultado: la estructura de la página (logo, barra superior, soporte) aparece **al instante**, y las partes personalizadas llegan una fracción de segundo después, reemplazando al esqueleto. Esto se llama **streaming**.

La página del dashboard hace lo mismo:

```tsx
<Suspense fallback={<DashboardSkeleton />}>
  <DashboardContent />
</Suspense>
```

### 16.5 Server Components async: el patrón `cb` cambia un poco

Hasta ahora, los `.cb.ts` exportaban un **hook** (`useLoginForm`). Pero `SidebarNav`, `UserMenu` y `DashboardContent` son **Server Components async** (`async () => { await ... }`), y React **no permite usar hooks en componentes async**.

Solución: en esos casos el `.cb.ts` exporta una **función async normal** (sin `use` en el nombre), y lleva `import "server-only"`:

```ts
// SidebarNav.cb.ts
export async function getSidebarNav() {
  const user = await getCurrentUser();
  return { items: NAVEGACION[user.role] };
}
```

```tsx
// SidebarNav.uc.tsx
const SidebarNav = async () => {
  const method = await getSidebarNav();          // la vista sigue usando "method"
  return <SidebarNavList items={method.items} />;
};
```

| Tipo de componente | El `.cb.ts` exporta | Ejemplo |
|---|---|---|
| Client Component (`"use client"`) | un hook `useX(props)` | `useLoginForm`, `useSidebarNavList`, `useUserMenuDropdown` |
| Server Component async | una función `async getX()` | `getSidebarNav`, `getDashboardContent` |

### 16.6 Servidor + cliente trabajando juntos

El menú lateral necesita dos cosas que viven en lugares distintos:
- **el rol del usuario** → sólo se sabe en el **servidor** (cookie + API);
- **la URL actual**, para resaltar el enlace activo → `usePathname()`, que es un hook del **cliente**.

Por eso se parte en dos componentes:

```
SidebarNav (servidor, async)            SidebarNavList ("use client")
  lee el rol ──── items del rol ────►     usePathname() → marca el activo
```

El servidor le pasa al cliente **sólo los datos necesarios** (la lista de enlaces), nunca el token. Lo mismo ocurre con `UserMenu` (servidor) → `UserMenuDropdown` (cliente): sólo viajan `email`, `role` y `displayName`.

Y `AppShell` es Client Component (necesita `useState` para abrir/cerrar el menú en mobile), pero recibe Server Components como props (`nav`, `userMenu`, `children`). Eso está permitido: React los renderiza en el servidor y `AppShell` sólo los "coloca".

### 16.7 El menú según el rol

```ts
// modules/shell/domain/constants/navegacion.ts
export const NAVEGACION: Record<RolUsuario, INavItem[]> = {
  client: [
    { id: "inicio", label: "Inicio", icon: "space_dashboard", href: "/dashboard" },
    { id: "buscar", label: "Buscar especialistas", icon: "search", href: "/especialistas", soon: true },
    ...
  ],
  pro: [ ... "Solicitudes nuevas", "Mis trabajos", "Cotizaciones", "Balance" ... ],
};
```

Las secciones que aún no existen llevan `soon: true`: se muestran grises con la etiqueta **"Pronto"** y no son clicables, así nadie cae en un 404. Para activar una: crear su página, quitar `soon` y agregarla al `matcher` del proxy (ejercicio 7).

**Enlace activo:** `isActive(href)` compara con la URL actual y además marca subrutas (`/solicitudes/123` activa "Mis solicitudes"). El enlace activo lleva `aria-current="page"` para los lectores de pantalla.

### 16.8 El menú en mobile

En pantallas chicas la barra lateral se esconde a la izquierda y el botón ☰ del Header la despliega:

```ts
const [navOpen, setNavOpen] = useState(false);
```

- **Abrir:** botón ☰ (`aria-expanded` y `aria-controls` avisan a los lectores de pantalla qué controla).
- **Cerrar:** botón ✕, clic en el fondo oscuro, tecla **Escape** (un `useEffect` escucha el teclado), o **al navegar** a otra página.
- **Cerrado = `invisible`:** además de moverse fuera de la pantalla, el panel queda invisible para que la tecla Tab no se "pierda" en enlaces que no se ven.
- **"Saltar al contenido":** un enlace oculto que aparece al presionar Tab, para que quien navega con teclado no tenga que recorrer todo el menú en cada página.

Cerrar al navegar usa un patrón de React que evita un efecto: guardar la ruta anterior en estado y, si cambió, actualizar durante el render.

```ts
const pathname = usePathname();
const [lastPathname, setLastPathname] = useState(pathname);
if (pathname !== lastPathname) {
  setLastPathname(pathname);
  setNavOpen(false);
}
```

### 16.9 Cerrar sesión

```
Menú de usuario ─► "Cerrar sesión" ─► cerrarSesionAction()  (Server Action)
                                         ├─ cerrarSesionUseCase → sessionStore.clear()  (borra la cookie)
                                         └─ redirect("/login")
```

En el cliente se llama dentro de `startTransition`, que entrega `isLoggingOut` para mostrar "Cerrando sesión..." mientras tanto:

```ts
const [isLoggingOut, startTransition] = useTransition();
const handleSelectLogout = () => startTransition(() => cerrarSesionAction());
```

Cuando exista la API, `cerrarSesionUseCase` también le avisará al backend para invalidar el token.

### 16.10 El dashboard

Sigue exactamente la receta de 4 capas:

1. **domain:** `IResumenDashboard` = `indicadores` (métricas de arriba) + `actividades` (servicios/trabajos).
2. **application:** `obtenerResumenDashboardUseCase(role, repository)` pide el resumen y ordena las actividades.
3. **infrastructure:** `DashboardApiRepository` hace `GET /dashboard/resumen?role=...` con `Authorization: Bearer <token>`. Sin API, `dashboard.simulacion.ts` devuelve datos de ejemplo distintos para cliente y especialista, con fechas relativas a hoy.
4. **presentation:** `getDashboardContent()` (en el `.cb.ts`) junta usuario + resumen y **formatea** todo para la vista:
   - montos en pesos chilenos con `Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" })` → `$185.000`;
   - fechas con `Intl.DateTimeFormat("es-CL", { timeZone: "America/Santiago" })` → `lun, 24 nov · 09:00`;
   - estados (`agendado`, `en_curso`...) → etiqueta y color de `Badge`.

> **¿Por qué formatear en el `.cb.ts` y no en el dominio?** Porque "cómo se muestra un número" es una decisión de presentación. El dominio guarda `185000` (un número); la vista decide si mostrarlo como `$185.000`, `185 mil` o `CLP 185.000`.

**Fijar la zona horaria** (`America/Santiago`) es importante: el servidor podría estar en otro país y mostrar horas equivocadas.

### 16.11 Lo que la API deberá implementar

Esta es la lista de endpoints que el frontend ya espera. Es el punto de partida para construir la API:

| Método y ruta | Quién lo llama | Entrada | Respuestas esperadas |
|---|---|---|---|
| `POST /auth/register` | `RegistroApiRepository` | `IRegistrarUsuarioDtoInput` (JSON) | `201 { id }` · `409` correo existe · `400/422 { message }` |
| `POST /auth/login` | `LoginApiRepository` | `{ role, email, password, rememberMe }` | `200 { token, displayName }` · `401` credenciales · `400/422 { message }` |
| `GET /auth/me` | `SesionApiRepository` | header `Authorization: Bearer <token>` | `200 { email, role, displayName }` · `401` token inválido |
| `GET /dashboard/resumen?role=` | `DashboardApiRepository` | header `Authorization: Bearer <token>` | `200 { indicadores, actividades }` (ver `IResumenDashboard`) · `401` |

Para conectarla basta con definir `MARKETPLACE_API_URL` en `.env.local`: todos los repositorios dejan de simular y llaman a la API real, sin tocar casos de uso ni vistas. **Ése es el beneficio de la arquitectura por capas.**

### 16.12 Cómo probar la zona privada

| Qué haces | Qué deberías ver |
|---|---|
| Abres `/dashboard` sin haber iniciado sesión | Te manda a `/login` (lo hace el proxy) |
| Inicias sesión como **Cliente** | "Hola, …", fondos en custodia, tus servicios y el menú de cliente |
| Cierras sesión e ingresas como **Especialista** | Balance, calificación, tus trabajos y el menú de especialista |
| Achicas la ventana (o usas modo móvil, F12) | Aparece ☰; el menú se abre, se cierra con ✕, Escape o clic afuera |
| Avatar → "Cerrar sesión" | "Cerrando sesión..." y vuelves a `/login`; la cookie desaparece |
| Borras a mano parte del valor de `hc_session` (F12 → Application → Cookies) y recargas | Vuelves a `/login`: lo detecta `getCurrentUser`, no el proxy |
