import {
  BadgeCheck,
  BookMarked,
  FileText,
  HeartHandshake,
  MessagesSquare,
  Target,
  type LucideIcon,
} from "lucide-react";
import { IconBubble } from "@/components/icon-bubble";
import {
  strengthMessages,
  type StrengthId,
} from "@/constants/messages/strengths";
import { cn } from "@/lib/utils";

const ICONS: Record<StrengthId, LucideIcon> = {
  tarbiyat: HeartHandshake,
  attributes: BadgeCheck,
  worksheets: FileText,
  drills: Target,
  hifz: BookMarked,
  attention: MessagesSquare,
};

type StrengthsGridProps = {
  ids: readonly StrengthId[];
  /** The columns per screen size. Every row must fill up. */
  className: string;
};

/** What the school does differently, as cells with thin lines between them. */
export function StrengthsGrid({ ids, className }: StrengthsGridProps) {
  return (
    <div
      className={cn("mt-10 grid gap-px border border-border bg-border", className)}
    >
      {ids.map((id) => (
        <article key={id} className="flex flex-col bg-card p-6 sm:p-7">
          <IconBubble icon={ICONS[id]} />
          <h3 className="mt-5 text-[18px] font-bold tracking-[-0.01em]">
            {strengthMessages[id].title}
          </h3>
          <p className="mt-2 text-[17px] leading-7 text-muted-foreground">
            {strengthMessages[id].description}
          </p>
        </article>
      ))}
    </div>
  );
}
