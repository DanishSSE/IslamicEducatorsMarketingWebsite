import { Info } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { commonMessages } from "@/constants/messages/common";
import { formMessages } from "@/constants/messages/forms";
import { WHATSAPP_NUMBERS } from "@/constants/site";

/** Says, before anyone types, that the form cannot send yet. Remove it from
    a form once that form reaches the school. */
export function NotConnectedNote({ id }: { id: string }) {
  const { title, description } = formMessages.notConnected;

  return (
    <div
      id={id}
      role="note"
      className="flex items-start gap-3 border border-gold bg-surface px-4 py-4 sm:px-5"
    >
      <Info
        aria-hidden="true"
        className="mt-1 size-5 shrink-0 text-accent-ink"
      />
      <div className="text-[17px] leading-7">
        <p className="font-bold">{title}</p>
        <p className="text-muted-foreground">{description}</p>
        <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
          {WHATSAPP_NUMBERS.map(({ number, href }) => (
            <ExternalLink key={number} href={href} className="text-link">
              {commonMessages.whatsappNumber(number)}
            </ExternalLink>
          ))}
        </p>
      </div>
    </div>
  );
}
