"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetTitle = Dialog.Title;

type SheetContentProps = Dialog.Popup.Props & { closeName: string };

/** A panel that slides in from the right, over the page. */
export function SheetContent({
  className,
  children,
  closeName,
  ...props
}: SheetContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-deep/25 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
      <Dialog.Popup
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex h-full w-[88vw] flex-col border-l border-border bg-nav shadow-lg transition duration-200 ease-in-out outline-none data-ending-style:translate-x-10 data-ending-style:opacity-0 data-starting-style:translate-x-10 data-starting-style:opacity-0 sm:max-w-sm",
          className,
        )}
        {...props}
      >
        {children}
        <Dialog.Close
          aria-label={closeName}
          render={
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-3"
            />
          }
        >
          <X aria-hidden="true" />
        </Dialog.Close>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}
