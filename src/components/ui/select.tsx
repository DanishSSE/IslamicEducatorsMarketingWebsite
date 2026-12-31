"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { controlClassName } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SelectProps = {
  id: string;
  name: string;
  placeholder: string;
  options: readonly string[];
};

/** A list to pick one value from. */
export function Select({ id, name, placeholder, options }: SelectProps) {
  return (
    <SelectPrimitive.Root name={name}>
      <SelectPrimitive.Trigger
        id={id}
        className={cn(
          controlClassName,
          "flex items-center justify-between gap-1.5 text-left data-placeholder:text-muted-foreground",
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} className="truncate" />
        <SelectPrimitive.Icon className="shrink-0 text-muted-foreground">
          <ChevronDown aria-hidden="true" className="size-4" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          alignItemWithTrigger={false}
          sideOffset={4}
          className="isolate z-50 outline-none"
        >
          <SelectPrimitive.Popup className="max-h-(--available-height) w-(--anchor-width) overflow-y-auto border border-border bg-card p-1 shadow-soft outline-none">
            <SelectPrimitive.List>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option}
                  value={option}
                  className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 outline-none select-none data-highlighted:bg-surface data-highlighted:text-primary"
                >
                  <SelectPrimitive.ItemText>{option}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Check aria-hidden="true" className="size-4" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
