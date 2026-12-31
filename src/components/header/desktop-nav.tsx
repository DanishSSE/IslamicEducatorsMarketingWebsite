"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLink,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navigationMessages } from "@/constants/messages/navigation";
import {
  LEADING_LINKS,
  ONLINE_MENU_LINKS,
  TRAILING_LINKS,
  type NavLink,
} from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { ariaCurrent, isInSection } from "@/lib/is-current";
import { cn } from "@/lib/utils";

const ITEM_CLASS =
  "inline-flex items-center gap-1 py-1 transition-colors duration-200 hover:text-primary";
const ACTIVE_CLASS =
  "text-primary underline decoration-gold decoration-1 underline-offset-[6px]";

type MenuPartProps = { pathname: string };

function NavLinks({
  links,
  pathname,
}: MenuPartProps & { links: readonly NavLink[] }) {
  return links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={ariaCurrent(pathname, link.href)}
      className={cn(
        ITEM_CLASS,
        isInSection(pathname, link.href) && ACTIVE_CLASS,
      )}
    >
      {link.label}
    </Link>
  ));
}

function OnlineMenu({ pathname }: MenuPartProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          ITEM_CLASS,
          isInSection(pathname, ROUTES.online) && ACTIVE_CLASS,
        )}
      >
        {navigationMessages.links.online}
        <ChevronDown aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={14} className="w-96">
        {ONLINE_MENU_LINKS.map((link) => (
          <DropdownMenuLink
            key={link.href}
            render={<Link href={link.href} />}
            aria-current={ariaCurrent(pathname, link.href)}
          >
            <span className="text-[15px] leading-6 font-bold text-foreground">
              {link.label}
            </span>
            <span className="text-[14px] leading-5 text-muted-foreground">
              {link.description}
            </span>
          </DropdownMenuLink>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label={navigationMessages.mainNav}
      className="hidden items-center gap-7 text-base text-ink-soft xl:flex"
    >
      <NavLinks links={LEADING_LINKS} pathname={pathname} />
      <OnlineMenu pathname={pathname} />
      <NavLinks links={TRAILING_LINKS} pathname={pathname} />
    </nav>
  );
}
