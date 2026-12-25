import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";

export function ScreeningCTA() {
  return (
    <section className="bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Unsure if your documents are ready?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
          Send a clear photo on WhatsApp. We check names, stamps and the steps your destination needs.
        </p>
        <a
          href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
          target="_blank"
          rel="noreferrer"
          {...waTrackProps("home-screening", "free-check")}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-success px-6 py-3.5 text-sm font-semibold text-success-foreground shadow-elegant"
        >
          <MessageCircle className="h-4 w-4" />
          Free document check on WhatsApp
        </a>
      </div>
    </section>
  );
}
