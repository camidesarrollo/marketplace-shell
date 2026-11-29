"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";
import { Toast, type ToastAction, type ToastTone } from "./Toast";

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  icon?: string;
  action?: ToastAction;
  /** ms antes de cerrarse; 0 = persistente. Por defecto 5000 */
  duration?: number;
  /** id propio para reemplazar un toast existente */
  id?: string;
}

interface ToastRecord extends Required<Pick<ToastOptions, "id" | "duration">>, Omit<ToastOptions, "id" | "duration"> {}

export interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  success: (title: ReactNode, options?: Omit<ToastOptions, "title" | "tone">) => string;
  error: (title: ReactNode, options?: Omit<ToastOptions, "title" | "tone">) => string;
  info: (title: ReactNode, options?: Omit<ToastOptions, "title" | "tone">) => string;
  warning: (title: ReactNode, options?: Omit<ToastOptions, "title" | "tone">) => string;
  dismiss: (id?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export type ToastPosition = "top-right" | "top-center" | "bottom-right" | "bottom-center" | "bottom-left";

const positionClasses: Record<ToastPosition, string> = {
  "top-right": "top-4 right-4 items-end",
  "top-center": "top-4 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-4 right-4 items-end flex-col-reverse",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center flex-col-reverse",
  "bottom-left": "bottom-4 left-4 items-start flex-col-reverse",
};

let counter = 0;
const nextId = () => `toast-${Date.now().toString(36)}-${(counter++).toString(36)}`;

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  /** Máximo de toasts visibles a la vez */
  max?: number;
}

export function ToastProvider({ children, position = "bottom-right", max = 4 }: Readonly<ToastProviderProps>) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id?: string) => {
    setToasts((list) => (id ? list.filter((t) => t.id !== id) : []));
  }, []);

  const toast = useCallback(
    ({ id, duration = 5000, ...rest }: ToastOptions) => {
      const toastId = id ?? nextId();
      setToasts((list) => {
        const without = list.filter((t) => t.id !== toastId);
        return [...without, { id: toastId, duration, ...rest }].slice(-max);
      });
      return toastId;
    },
    [max],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      toast,
      dismiss,
      success: (title, o) => toast({ ...o, title, tone: "success" }),
      error: (title, o) => toast({ ...o, title, tone: "error" }),
      info: (title, o) => toast({ ...o, title, tone: "info" }),
      warning: (title, o) => toast({ ...o, title, tone: "warning" }),
    }),
    [toast, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section
        aria-label="Notificaciones"
        className={cn(
          "pointer-events-none fixed z-100 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3",
          positionClasses[position],
        )}
      >
        {toasts.map((t) => (
          <TimedToast key={t.id} record={t} onDismiss={dismiss} />
        ))}
      </section>
    </ToastContext.Provider>
  );
}

function TimedToast({ record, onDismiss }: Readonly<{ record: ToastRecord; onDismiss: (id: string) => void }>) {
  const { id, duration, ...props } = record;
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration);
  const startedAt = useRef(0);

  useEffect(() => {
    if (!duration || paused) return;
    startedAt.current = Date.now();
    const timer = setTimeout(() => onDismiss(id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [duration, paused, id, onDismiss]);

  return (
    <div
      className="w-full"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Toast
        {...props}
        action={
          props.action && {
            label: props.action.label,
            onClick: () => {
              props.action?.onClick();
              onDismiss(id);
            },
          }
        }
        duration={duration}
        paused={paused}
        onClose={() => onDismiss(id)}
      />
    </div>
  );
}

/** Acceso al sistema de toasts. Debe usarse dentro de <ToastProvider>. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de <ToastProvider>");
  return ctx;
}
