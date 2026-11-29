"use client";

import type React from "react";
import Link from "next/link";
import { Icon } from "@/components/ui";
import { cn } from "@/shared/lib/cn";
import { type IProps, useSidebarNavList } from "./SidebarNavList.cb";

const itemBase =
  "flex h-11 items-center gap-3 rounded-xl px-3 text-label-md transition-colors focus-visible:outline-none focus-visible:shadow-focus";

const SidebarNavList: React.FC<IProps> = (props): React.ReactElement => {
  const method = useSidebarNavList(props);

  return (
    <ul className="space-y-1">
      {method.items.map((item) => {
        if (item.soon) {
          return (
            <li key={item.id}>
              <span aria-disabled="true" className={cn(itemBase, "cursor-not-allowed text-on-primary-container/60")}>
                <Icon name={item.icon} size="md" />
                <span className="flex-1 truncate">{item.label}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-on-primary-container">
                  Pronto
                </span>
              </span>
            </li>
          );
        }

        const active = method.isActive(item.href);
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                itemBase,
                active
                  ? "bg-white/12 font-bold text-white shadow-sm"
                  : "text-on-primary-container hover:bg-white/8 hover:text-white",
              )}
            >
              <Icon name={item.icon} size="md" filled={active} className={active ? "text-secondary-fixed" : undefined} />
              <span className="flex-1 truncate">{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default SidebarNavList;
