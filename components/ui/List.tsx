import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export type ListVariant = "plain" | "bullet" | "check" | "numbered" | "divided" | "boxed";

export interface ListProps extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  variant?: ListVariant;
  spacing?: "sm" | "md" | "lg";
}

const spacingClasses = { sm: "space-y-1.5", md: "space-y-2.5", lg: "space-y-4" };

export function List({ variant = "plain", spacing = "md", className, children, ...rest }: Readonly<ListProps>) {
  const Component = variant === "numbered" ? "ol" : "ul";
  return (
    <Component
      data-variant={variant}
      className={cn(
        "group/list text-body-sm text-on-surface",
        variant === "divided" ? "divide-y divide-surface-container-highest" : spacingClasses[spacing],
        variant === "boxed" && "rounded-xl bg-surface-container-low p-4",
        variant === "numbered" && "list-none [counter-reset:list]",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export interface ListItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Material Symbol a la izquierda (sobrescribe el marcador por defecto) */
  icon?: string;
  iconClassName?: string;
  /** Para variante "check": marca cumplido/no cumplido */
  done?: boolean;
  secondary?: ReactNode;
  trailing?: ReactNode;
}

/**
 * Item de lista. En variante "check" usa `task_alt` en verde (ver tarjeta de registro exitoso);
 * con `done={false}` se muestra atenuado como requisito pendiente.
 */
export function ListItem({
  icon,
  iconClassName,
  done = true,
  secondary,
  trailing,
  className,
  children,
  ...rest
}: Readonly<ListItemProps>) {
  return (
    <li
      className={cn(
        "flex items-start gap-2",
        "group-data-[variant=divided]/list:py-3",
        "group-data-[variant=check]/list:font-semibold",
        "group-data-[variant=boxed]/list:font-semibold",
        "group-data-[variant=numbered]/list:[counter-increment:list]",
        className,
      )}
      {...rest}
    >
      {icon ? (
        <Icon name={icon} size="md" className={cn("text-secondary", iconClassName)} />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="mt-2 hidden h-1.5 w-1.5 shrink-0 rounded-full bg-primary-container group-data-[variant=bullet]/list:inline-block"
          />
          <span
            aria-hidden="true"
            className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-container text-label-sm text-on-primary group-data-[variant=numbered]/list:inline-flex before:content-[counter(list)]"
          />
          <span className="hidden group-data-[variant=check]/list:contents group-data-[variant=boxed]/list:contents">
            <Icon
              name={done ? "task_alt" : "radio_button_unchecked"}
              size="md"
              className={cn(done ? "text-secondary" : "text-outline", iconClassName)}
            />
          </span>
        </>
      )}
      <div className={cn("min-w-0 flex-1", !done && "font-normal text-outline")}>
        <div>{children}</div>
        {secondary && <div className="mt-0.5 text-body-sm font-normal text-on-surface-variant">{secondary}</div>}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </li>
  );
}
