import { ArrowRight, ChevronDown, Info, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { waTrackProps } from "@/lib/whatsapp-track";

// ── Small shared building blocks for the Nepalis Abroad pages ──────────────
// They reuse the same classes/tokens as the existing site (Process, service
// page, country hubs) so the new pages look identical.

export type Faq = { q: string; a: string };

export function faqJsonLd(faqs: Faq[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: it.url,
      })),
    }),
  };
}

export function serviceJsonLd(opts: { name: string; description: string; url: string; serviceType: string }) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: opts.name,
      serviceType: opts.serviceType,
      description: opts.description,
      url: opts.url,
      areaServed: [
        { "@type": "Country", name: "Nepal" },
        "United States",
        "United Kingdom",
        "Australia",
        "Canada",
        "Gulf countries",
        "Europe",
        "Japan",
        "South Korea",
      ],
      audience: { "@type": "Audience", audienceType: "Nepalis living abroad and their families" },
      provider: {
        "@type": "LocalBusiness",
        name: "Apostille Sewa",
        url: "https://apostillesewa.com",
        telephone: "+9779827689960",
        address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      },
    }),
  };
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function HowItWorks({
  eyebrow = "How it works",
  title,
  steps,
}: {
  eyebrow?: string;
  title: string;
  steps: { icon: LucideIcon; title: string; body: string }[];
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-elegant transition-all hover:-translate-y-1 hover:border-primary/30"
            >
              <div aria-hidden className="absolute right-5 top-5 text-[38px] font-bold leading-none text-primary/8">
                0{i + 1}
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" strokeWidth={2} aria-hidden />
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqSection({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section className="border-b border-border bg-[var(--surface)]">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading eyebrow="FAQ" title={title} />
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-border bg-card shadow-elegant [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary">
                {f.q}
                <ChevronDown aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Disclaimer({ title = "Important", children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div role="note" className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-5">
          <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">{title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{children}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Green WhatsApp CTA, same look as the existing "Request Instant Pricing Quote" button. */
export function WhatsAppCTA({
  message,
  page,
  service,
  children,
  className = "",
}: {
  message: string;
  page: string;
  service: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      {...waTrackProps(page, service)}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-success px-5 py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </a>
  );
}
