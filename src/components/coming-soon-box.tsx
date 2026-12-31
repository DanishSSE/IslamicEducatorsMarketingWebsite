import type { LucideIcon } from "lucide-react";
import { IconBubble } from "@/components/icon-bubble";
import { cn } from "@/lib/utils";

type ComingSoonBoxProps = {
  icon: LucideIcon;
  title: string;
  note: string;
  className?: string;
};

/** A dashed box for something the school has not sent yet. */
export function ComingSoonBox({
  icon,
  title,
  note,
  className,
}: ComingSoonBoxProps) {
  return (
    <div
      className={cn(
        "flex min-h-56 flex-col items-center justify-center border border-dashed border-primary/30 bg-card p-6 text-center",
        className,
      )}
    >
      <IconBubble icon={icon} />
      <p className="mt-4 font-serif text-[1.4rem] leading-tight tracking-[-0.02em]">
        {title}
      </p>
      <p className="mt-2 max-w-sm text-[17px] leading-7 text-muted-foreground">
        {note}
      </p>
    </div>
  );
}
