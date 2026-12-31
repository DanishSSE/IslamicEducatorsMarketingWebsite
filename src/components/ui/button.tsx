import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The look of every button, and of the links that look like one. */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center transition-[translate,background-color] duration-200 select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-deep active:translate-y-0",
        gold: "bg-sand text-sand-foreground hover:-translate-y-0.5 hover:bg-sand-light active:translate-y-0",
        ghost: "text-primary hover:bg-surface",
      },
      size: {
        default:
          "min-h-12 gap-2.5 px-5 py-3.5 text-[15px] leading-none font-bold tracking-[0.01em] whitespace-nowrap [&_svg]:size-4",
        icon: "size-11 [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
