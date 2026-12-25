import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";

export function FloatingWhatsApp({
  message = "Send a photo of your document for a free check.",
  waMessage = GENERAL_WA_MESSAGE,
}: { message?: string; waMessage?: string } = {}) {
  return (
    <div data-whatsapp-fab className="fixed bottom-6 right-4 z-30 lg:right-6">
      <a
        href={buildWhatsAppUrl(waMessage)}
        target="_blank"
        rel="noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground shadow-card transition hover:bg-success-hover"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" strokeWidth={2.25} />
        {/* Shown on hover or keyboard focus only, so it never covers the page. */}
        <span className="pointer-events-none absolute right-full mr-3 hidden w-60 rounded-2xl border border-border bg-card p-3 text-sm font-medium leading-snug text-ink shadow-card group-hover:block group-focus-visible:block">
          {message}
        </span>
      </a>
    </div>
  );
}
