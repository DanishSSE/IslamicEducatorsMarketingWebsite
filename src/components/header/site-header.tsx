import { ActionLink } from "@/components/action-link";
import { Brand } from "@/components/brand";
import { DesktopNav } from "@/components/header/desktop-nav";
import { MobileMenu } from "@/components/header/mobile-menu";
import { TopBar } from "@/components/header/top-bar";
import { navigationMessages } from "@/constants/messages/navigation";
import { ROUTES } from "@/constants/routes";

export function SiteHeader() {
  const { links } = navigationMessages;

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-40 border-b border-border bg-nav">
        <div className="site-wrap flex min-h-[72px] items-center justify-between gap-3 py-2.5 md:min-h-[90px]">
          <Brand />
          <DesktopNav />
          <div className="flex items-center gap-2">
            <ActionLink
              href={ROUTES.admissions}
              arrow={false}
              className="min-h-11 px-2.5 py-2.5 text-[14px] sm:px-4 md:min-h-12 md:px-5"
            >
              <span className="sm:hidden">{links.admissions}</span>
              <span className="hidden sm:inline">{links.admissionsOpen}</span>
            </ActionLink>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
