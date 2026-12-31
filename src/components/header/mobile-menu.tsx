"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ActionLink } from "@/components/action-link";
import { Brand } from "@/components/brand";
import { ExternalLink } from "@/components/external-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { commonMessages } from "@/constants/messages/common";
import { navigationMessages } from "@/constants/messages/navigation";
import {
  COURSE_LINKS,
  LEADING_LINKS,
  TRAILING_LINKS,
  type NavLink,
} from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { MAIN_WHATSAPP, SITE } from "@/constants/site";
import { ariaCurrent } from "@/lib/is-current";
import { cn } from "@/lib/utils";

const { links } = navigationMessages;

const MAIN_LINKS: readonly NavLink[] = [
  ...LEADING_LINKS,
  { href: ROUTES.online, label: links.online },
];

const ROW_CLASS = "border-b border-border/80 py-3 text-[17px] text-ink-soft";
const COURSE_CLASS = "py-1.5 text-[15px] leading-6 text-muted-foreground";

type MenuLinksProps = {
  items: readonly NavLink[];
  className: string;
  onNavigate: () => void;
};

function MenuLinks({ items, className, onNavigate }: MenuLinksProps) {
  const pathname = usePathname();

  return items.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={onNavigate}
      aria-current={ariaCurrent(pathname, link.href)}
      className={cn(
        className,
        "transition-colors duration-200 hover:text-primary aria-[current=page]:font-bold aria-[current=page]:text-primary",
      )}
    >
      {link.label}
    </Link>
  ));
}

function MenuContact() {
  return (
    <div className="flex flex-col gap-2 border-t border-border pt-5 text-muted-foreground">
      <ExternalLink href={MAIN_WHATSAPP.href} className="hover:text-primary">
        {commonMessages.whatsappNumber(MAIN_WHATSAPP.number)}
      </ExternalLink>
      <a href={SITE.emailHref} className="break-all hover:text-primary">
        {SITE.email}
      </a>
    </div>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={navigationMessages.openMenu}
        render={<Button variant="ghost" size="icon" className="xl:hidden" />}
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent closeName={navigationMessages.closeMenu}>
        <div className="border-b border-border px-6 py-5">
          <SheetTitle className="sr-only">
            {navigationMessages.mobileMenuName}
          </SheetTitle>
          <Brand onClick={close} />
        </div>
        <div className="flex flex-1 flex-col overflow-y-auto px-6 py-5">
          <nav
            aria-label={navigationMessages.mobileNav}
            className="flex flex-col"
          >
            <MenuLinks
              items={MAIN_LINKS}
              className={ROW_CLASS}
              onNavigate={close}
            />
            <div className="flex flex-col gap-1 border-b border-border/80 pt-2 pb-3 pl-3">
              <MenuLinks
                items={COURSE_LINKS}
                className={COURSE_CLASS}
                onNavigate={close}
              />
            </div>
            <MenuLinks
              items={TRAILING_LINKS}
              className={ROW_CLASS}
              onNavigate={close}
            />
          </nav>
          <div className="mt-auto flex flex-col gap-4 pt-8">
            <ActionLink href={ROUTES.admissions} onClick={close}>
              {links.admissionsOpen}
            </ActionLink>
            <MenuContact />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
