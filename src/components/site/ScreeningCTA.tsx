import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, GENERAL_WA_MESSAGE } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";

export function ScreeningCTA() {
  return (
    <section className="section-y bg-background px-4 sm:px-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-ink px-5 py-10 text-center sm:px-10 sm:py-14">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Unsure if your documents are ready?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
          Send a clear photo on WhatsApp. We check names, stamps and the steps your destination needs.
        </p>
        <a
          href={buildWhatsAppUrl(GENERAL_WA_MESSAGE)}
          target="_blank"
          rel="noreferrer"
          {...waTrackProps("home-screening", "free-check")}
          className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-success px-6 py-3 text-base font-bold text-success-foreground ring-1 ring-white/20 transition hover:bg-success-hover focus-visible:outline-white sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          Free document check on WhatsApp
        </a>
      </div>
    </section>
  );
}
