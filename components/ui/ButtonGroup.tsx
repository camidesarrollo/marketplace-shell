import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** Une los botones en una sola cápsula (sin separación) */
  attached?: boolean;
  /** Ocupa todo el ancho y reparte los botones */
  fullWidth?: boolean;
  align?: "start" | "center" | "end" | "between";
}

const alignClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export function ButtonGroup({
  orientation = "horizontal",
  attached = false,
  fullWidth = false,
  align = "start",
  className,
  children,
  ...rest
}: Readonly<ButtonGroupProps>) {
  const vertical = orientation === "vertical";
  return (
    <div
      role="group"
      className={cn(
        "inline-flex",
        vertical ? "flex-col" : "flex-row flex-wrap",
        alignClasses[align],
        fullWidth && "w-full *:flex-1",
        attached
          ? cn(
              "gap-0 rounded-full bg-surface-container-lowest p-1 shadow-level-1",
              "*:shadow-none! *:hover:shadow-none!",
            )
          : "gap-3",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
