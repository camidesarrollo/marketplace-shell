"use client";

import type React from "react";
import { Dropdown, Icon, Spinner } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { type IProps, useUserMenuDropdown } from "./UserMenuDropdown.cb";

/** Avatar + nombre en el Header; al hacer clic despliega opciones de cuenta. */
const UserMenuDropdown: React.FC<IProps> = (props): React.ReactElement => {
  const method = useUserMenuDropdown(props);

  if (method.isLoggingOut) {
    return (
      <span role="status" className="flex items-center gap-2 px-2 text-label-md text-on-surface-variant">
        <Spinner size="sm" label="Cerrando sesión" />
        Cerrando sesión...
      </span>
    );
  }

  return (
    <Dropdown
      items={method.items}
      placement="bottom-end"
      menuClassName="min-w-60"
      renderTrigger={(trigger) => (
        <button
          type="button"
          {...trigger}
          aria-label={`Menú de ${method.displayName}`}
          className="flex items-center gap-3 rounded-full py-1 pl-1 pr-1 transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:shadow-focus sm:pl-3"
        >
          <span className="hidden flex-col items-end leading-tight sm:flex">
            <span className="max-w-40 truncate text-label-md font-bold text-on-surface">{method.displayName}</span>
            <span className="text-label-sm font-normal text-on-surface-variant">{method.roleLabel}</span>
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full text-label-md font-bold shadow-sm",
              method.isPro ? "bg-secondary text-on-secondary" : "bg-primary-container text-on-primary",
            )}
          >
            {method.initials}
          </span>
          <Icon name="expand_more" size="sm" className="hidden text-on-surface-variant sm:block" />
        </button>
      )}
    />
  );
};

export default UserMenuDropdown;
