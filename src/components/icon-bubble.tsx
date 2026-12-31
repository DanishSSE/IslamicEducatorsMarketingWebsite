import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const bubbleVariants = cva(
  "grid size-11 shrink-0 place-items-center rounded-full",
  {
    variants: {
      variant: {
        soft: "bg-surface text-accent-ink",
        outlined: "border border-border bg-card text-accent-ink",
        onDark:
          "border border-primary-foreground/20 bg-primary-foreground/5 text-gold-light",
        /** Turns green when the card around it (a `group`) is pointed at. */
        interactive:
          "border border-border bg-card text-primary transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
      },
    },
    defaultVariants: { variant: "soft" },
  },
);

type IconBubbleProps = VariantProps<typeof bubbleVariants> & {
  icon: LucideIcon;
  className?: string;
};

/** A decorative icon in a circle. */
export function IconBubble({ icon: Icon, variant, className }: IconBubbleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(bubbleVariants({ variant }), className)}
    >
      <Icon className="size-5" />
    </span>
  );
}
