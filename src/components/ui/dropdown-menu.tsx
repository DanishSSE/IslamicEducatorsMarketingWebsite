"use client";

import { Menu } from "@base-ui/react/menu";
import { cn } from "@/lib/utils";

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;

export function DropdownMenuContent({
  align = "start",
  sideOffset = 4,
  className,
  ...props
}: Menu.Popup.Props & Pick<Menu.Positioner.Props, "align" | "sideOffset">) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        className="isolate z-50 outline-none"
        align={align}
        sideOffset={sideOffset}
      >
        <Menu.Popup
          className={cn(
            "max-h-(--available-height) origin-(--transform-origin) overflow-y-auto border border-border bg-card p-2 text-ink-soft shadow-soft outline-none data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-top-2",
            className,
          )}
          {...props}
        />
      </Menu.Positioner>
    </Menu.Portal>
  );
}

/** A menu row that is a real link, so it can be opened in a new tab. */
export function DropdownMenuLink({ className, ...props }: Menu.LinkItem.Props) {
  return (
    <Menu.LinkItem
      closeOnClick
      className={cn(
        "flex flex-col gap-0.5 px-3 py-2.5 outline-none select-none data-highlighted:bg-surface",
        className,
      )}
      {...props}
    />
  );
}
