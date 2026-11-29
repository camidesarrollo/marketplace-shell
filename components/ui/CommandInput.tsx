"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";
import { Spinner } from "./Spinner";

export interface CommandItem {
  id: string;
  label: string;
  icon?: string;
  description?: ReactNode;
  /** Agrupa los resultados bajo este encabezado */
  group?: string;
  /** Palabras adicionales para la búsqueda */
  keywords?: string[];
}

export interface CommandInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "onSelect" | "onSubmit" | "size"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Sugerencias/comandos; si se omite funciona como buscador simple */
  items?: CommandItem[];
  onSelect?: (item: CommandItem) => void;
  /** Enter sin selección en la lista */
  onSubmit?: (value: string) => void;
  /** Ícono líder (Material Symbol) */
  icon?: string;
  /** Atajo global que enfoca el input (ej. "k" ⇒ Ctrl/⌘+K) */
  shortcutKey?: string;
  loading?: boolean;
  emptyMessage?: ReactNode;
  size?: "md" | "lg";
  className?: string;
}

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Buscador / paleta de comandos (combobox ARIA) con filtrado,
 * navegación por teclado y atajo Ctrl/⌘+K.
 */
export function CommandInput({
  value: controlled,
  defaultValue = "",
  onValueChange,
  items,
  onSelect,
  onSubmit,
  icon = "search",
  shortcutKey = "k",
  loading = false,
  emptyMessage = "Sin resultados",
  placeholder = "Busca un servicio, especialista o comando…",
  size = "lg",
  className,
  ...inputProps
}: Readonly<CommandInputProps>) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(false);
  const value = controlled ?? internal;

  const setValue = (v: string) => {
    if (controlled === undefined) setInternal(v);
    onValueChange?.(v);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sólo disponible en cliente
    setIsMac(/Mac|iPhone|iPad/.test(navigator.userAgent));
    if (!shortcutKey) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcutKey.toLowerCase()) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcutKey]);

  const results = useMemo(() => {
    if (!items) return [];
    const q = normalize(value.trim());
    if (!q) return items;
    return items.filter((it) => normalize([it.label, ...(it.keywords ?? [])].join(" ")).includes(q));
  }, [items, value]);

  const showList = Boolean(items) && open;

  const choose = (item: CommandItem) => {
    onSelect?.(item);
    setValue(item.label);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      if (showList && results[active]) {
        e.preventDefault();
        choose(results[active]);
      } else {
        onSubmit?.(value);
      }
    } else if (e.key === "Escape") {
      if (open) setOpen(false);
      else setValue("");
    }
  };

  // Agrupa preservando el índice plano para la navegación
  const groups = useMemo(() => {
    const map = new Map<string, { item: CommandItem; index: number }[]>();
    results.forEach((item, index) => {
      const key = item.group ?? "";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push({ item, index });
    });
    return Array.from(map.entries());
  }, [results]);

  return (
    <div className={cn("relative w-full", className)}>
      <div className="relative flex items-center">
        <Icon name={icon} size="md" className="pointer-events-none absolute left-4 text-on-surface-variant" />
        <input
          ref={inputRef}
          type="text"
          role={items ? "combobox" : "searchbox"}
          aria-expanded={items ? showList : undefined}
          aria-controls={items ? `${id}-list` : undefined}
          aria-activedescendant={showList && results[active] ? `${id}-opt-${results[active].id}` : undefined}
          aria-autocomplete={items ? "list" : undefined}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            setValue(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKeyDown}
          className={cn(
            "w-full rounded-full border-[1.5px] border-transparent bg-surface-container-lowest pl-12 pr-24 text-body-md text-on-surface shadow-level-1",
            "placeholder:text-outline transition-all",
            "focus:border-secondary focus:shadow-focus focus:outline-none",
            size === "lg" ? "h-12" : "h-10",
          )}
          {...inputProps}
        />
        <div className="absolute right-3 flex items-center gap-2">
          {loading && <Spinner size="sm" tone="secondary" />}
          {value && !loading && (
            <button
              type="button"
              aria-label="Limpiar búsqueda"
              onClick={() => {
                setValue("");
                inputRef.current?.focus();
              }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
            >
              <Icon name="close" size="sm" />
            </button>
          )}
          {shortcutKey && !value && (
            <kbd className="hidden items-center gap-0.5 rounded-md bg-surface-container px-1.5 py-0.5 font-sans text-label-sm text-outline sm:inline-flex">
              {isMac ? "⌘" : "Ctrl"} {shortcutKey.toUpperCase()}
            </kbd>
          )}
        </div>
      </div>

      {showList && (
        <div
          id={`${id}-list`}
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-2xl bg-surface-container-lowest p-1.5 shadow-level-3 animate-pop-in"
        >
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-1 px-4 py-6 text-center text-body-sm text-on-surface-variant">
              <Icon name="search_off" size="lg" className="text-outline" />
              {emptyMessage}
            </div>
          ) : (
            groups.map(([group, entries]) => (
              <div key={group || "_"} role="group" aria-label={group || undefined}>
                {group && (
                  <div className="px-3 pb-1 pt-2 text-label-sm uppercase tracking-wider text-outline">{group}</div>
                )}
                {entries.map(({ item, index }) => (
                  <div
                    key={item.id}
                    id={`${id}-opt-${item.id}`}
                    role="option"
                    aria-selected={index === active}
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => choose(item)}
                    onPointerMove={() => setActive(index)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-label-md text-on-surface",
                      index === active && "bg-surface-container-low",
                    )}
                  >
                    {item.icon && (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant">
                        <Icon name={item.icon} size="sm" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{item.label}</span>
                      {item.description && (
                        <span className="block truncate text-body-sm font-normal text-on-surface-variant">
                          {item.description}
                        </span>
                      )}
                    </span>
                    {index === active && <Icon name="keyboard_return" size="sm" className="text-outline" />}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
