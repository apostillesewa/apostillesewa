import { Phone, MessageCircle } from "lucide-react";
import { PHONE_E164, buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";

/**
 * Persistent two-target action bar visible on small viewports.
 * Pinned to the bottom of the screen — never competes with the FAB on desktop.
 */
export function MobileTabBar({ waMessage = GENERAL_WA_MESSAGE }: { waMessage?: string } = {}) {
  return (
    <nav
      aria-label="Quick contact"
      data-contact-bar
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_2.2fr] gap-2 border-t border-border bg-background px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-14px_rgba(15,23,42,0.35)] lg:hidden"
    >
      <a
        href={`tel:${PHONE_E164}`}
        className="flex h-14 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold text-ink active:bg-muted"
      >
        <Phone className="h-4 w-4 text-primary" />
        Call
      </a>
      <a
        href={buildWhatsAppUrl(waMessage)}
        target="_blank"
        rel="noreferrer"
        className="flex h-14 items-center justify-center gap-2 rounded-xl bg-success text-base font-bold text-success-foreground active:bg-success-hover"
      >
        <MessageCircle className="h-5 w-5" />
        Free check
      </a>
    </nav>
  );
}
