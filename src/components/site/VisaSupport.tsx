import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, ClipboardCheck, FilePen, Plane, ShieldPlus } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";
import { VISA_ADDONS, visaMessage, visaNote } from "@/lib/visa-support";
import type { Country } from "@/lib/countries";

export const VISA_ICONS = { form: FilePen, insurance: ShieldPlus, flight: Plane, hotel: BedDouble, readiness: ClipboardCheck };

// Outlined buttons on purpose: the green attestation button stays the main action.
function Actions({ page, country }: { page: string; country?: string }) {
  return (
    <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
      <a
        href={buildWhatsAppUrl(visaMessage(country))}
        target="_blank"
        rel="noreferrer"
        {...waTrackProps(page, "visa-support")}
        className="inline-flex items-center justify-center rounded-xl border border-primary/40 bg-background px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/5"
      >
        Ask about visa file support
      </a>
      <Link to="/visa-support" className="inline-flex items-center justify-center gap-1.5 py-1 text-sm font-semibold text-primary underline">
        What is included <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

function AddonList({ columns }: { columns: string }) {
  return (
    <ul className={`mt-5 grid gap-3 ${columns}`}>
      {VISA_ADDONS.map((a) => {
        const Icon = VISA_ICONS[a.id];
        return (
          <li key={a.id} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-foreground">{a.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{a.short}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Same block on every destination page, below the attestation steps. */
export function CountryVisaSupport({ country }: { country: Country }) {
  const note = visaNote(country);
  return (
    <section aria-labelledby="visa-support" className="mt-10 rounded-2xl border border-dashed border-border bg-[var(--surface)] p-5 sm:p-6">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Optional add-on</span>
      <h2 id="visa-support" className="mt-2 text-xl font-bold text-foreground">Visa file support for {country.name}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Separate from attestation. Add only what your application needs. The visa decision stays with the authorities.
      </p>
      {note && <p className="mt-2 text-sm text-foreground">{note}</p>}
      <AddonList columns="sm:grid-cols-2" />
      <Actions page={`hub:${country.slug}`} country={country.name} />
    </section>
  );
}

export function HomeVisaSupport() {
  return (
    <section id="visa-support" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-7xl section-y px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Optional add-on</span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Documents done. Need help with the visa file?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Attestation and legalization are our main work. If you want, we can also help you put the rest of your application together.
          </p>
        </div>
        <AddonList columns="sm:grid-cols-2 lg:grid-cols-5" />
        <Actions page="home" />
      </div>
    </section>
  );
}
