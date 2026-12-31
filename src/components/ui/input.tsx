import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The box shared by text inputs and select lists. */
export const controlClassName =
  "h-12 w-full min-w-0 border border-input bg-card px-3.5 text-[17px] text-foreground transition-colors focus-visible:border-primary";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        controlClassName,
        "placeholder:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
