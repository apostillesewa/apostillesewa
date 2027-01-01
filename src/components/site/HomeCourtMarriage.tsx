import { Link } from "@tanstack/react-router";
import { HeartHandshake } from "lucide-react";

export function HomeCourtMarriage() {
  return (
    <section id="court-marriage" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-7xl section-y px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            For foreigners and Nepali-foreign couples
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Court marriage in Nepal, through to a usable certificate
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Eligibility check, the 15-day residence plan, District Court registration with a lawyer,
            then attestation or legalisation for your destination.
          </p>
          <Link
            to="/services/court-marriage-nepal"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-primary hover:border-primary/30"
          >
            <HeartHandshake className="h-4 w-4" aria-hidden /> See how court marriage works
          </Link>
        </div>
      </div>
    </section>
  );
}
