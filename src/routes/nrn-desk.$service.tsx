import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Stamp } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { SITE_URL, WHATSAPP_BASE, OG_IMAGE, buildWhatsAppUrl } from "@/lib/contact";
import { NRN_SERVICES, getNrnService } from "@/lib/nrn-config";
import { waTrackProps } from "@/lib/whatsapp-track";
import { Disclaimer, breadcrumbJsonLd, serviceJsonLd } from "@/components/site/nrn/Shared";
import { PoaEligibilityChecker } from "@/components/site/nrn/PoaEligibilityChecker";
import { NrnIntakeForm } from "@/components/site/nrn/NrnIntakeForm";
import { SERVICE_ICONS } from "@/components/site/nrn/icons";
import { clipDescription } from "@/lib/seo";

export const Route = createFileRoute("/nrn-desk/$service")({
  loader: ({ params }) => {
    const service = getNrnService(params.service);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const url = `${SITE_URL}/nrn-desk/${s?.slug}`;
    return {
      meta: [
        { title: s?.seoTitle ?? "NRN Desk — Apostille Sewa" },
        { name: "description", content: clipDescription(s?.description ?? "") },
        { property: "og:title", content: s?.seoTitle ?? "" },
        { property: "og:description", content: clipDescription(s?.description ?? "") },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: s
        ? [
            serviceJsonLd({ name: s.title, serviceType: s.tagline, description: s.description, url }),
            breadcrumbJsonLd([
              { name: "Home", url: SITE_URL },
              { name: "NRN Desk", url: `${SITE_URL}/nrn-desk` },
              { name: s.title, url },
            ]),
          ]
        : [],
    };
  },
  component: NrnServicePage,
});

function NrnServicePage() {
  const { service } = Route.useLoaderData();
  const Icon = SERVICE_ICONS[service.slug];
  const page = `nrn-desk/${service.slug}`;
  const waUrl = buildWhatsAppUrl(
    `Hi Apostille Sewa, I live abroad and I'd like a quote & checklist for: NRN Desk — ${service.title}. Please share details.`,
  );
  const others = NRN_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <Link to="/nrn-desk" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back to NRN Desk
            </Link>
            <span className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              {service.tagline}
            </span>
            <h1 className="mt-2 flex items-center gap-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              {service.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-muted-foreground">{service.description}</p>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-xl font-semibold text-foreground">What's included</h2>
              <ul className="mt-5 space-y-3">
                {service.included.map((h: string) => (
                  <li key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-elegant">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
                    <span className="text-sm text-foreground">{h}</span>
                  </li>
                ))}
              </ul>

              {service.guide && (
                <>
                  <h2 className="mt-10 text-xl font-semibold text-foreground">
                    Which document do you need?
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {service.guide.documents.map((d) => (
                      <li key={d.name} className="rounded-xl border border-border bg-card p-4">
                        <h3 className="text-sm font-bold text-foreground">{d.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">Issued by: {d.from}</p>
                        <p className="mt-1 text-sm text-foreground">Send us: {d.send}</p>
                      </li>
                    ))}
                  </ul>
                  <h2 className="mt-10 text-xl font-semibold text-foreground">How it works</h2>
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-foreground">
                    {service.guide.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  <p className="mt-4 text-sm text-muted-foreground">{service.guide.note}</p>
                </>
              )}

              {service.slug === "power-of-attorney" && (
                <div className="mt-10">
                  <PoaEligibilityChecker />
                </div>
              )}

              {service.slug === "documents-records" && (
                <div className="mt-8 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                  <Stamp className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <p className="text-sm text-foreground/85">
                    Need the document attested for use abroad? We bundle retrieval and translation with our{" "}
                    <Link to="/services/$slug" params={{ slug: "mofa-attestation" }} className="font-semibold text-primary hover:underline">
                      MOFA Attestation service
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  Fixed quote
                </span>
                {service.startingFrom ? (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Starting from <span className="text-lg font-bold text-foreground">{service.startingFrom}</span>
                  </p>
                ) : null}
                <h3 className="mt-3 text-lg font-bold text-foreground">Contact Us for Latest Pricing</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every case depends on the office, district and documents involved. Tell us your situation and we'll send
                  a fixed quote and checklist — nothing is charged until we confirm your case is possible.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  {...waTrackProps(page, service.slug)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-success px-4 py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Request Instant Pricing Quote via WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noreferrer"
                  {...waTrackProps(page, `${service.slug}-reply-time`)}
                  className="mt-3 block text-center text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Reply during office hours
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <NrnIntakeForm defaultService={service.title} />
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <h2 className="text-lg font-semibold text-foreground">Other NRN Desk services</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => {
                const OIcon = SERVICE_ICONS[o.slug];
                return (
                  <Link
                    key={o.slug}
                    to="/nrn-desk/$service"
                    params={{ service: o.slug }}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-elegant transition-all hover:-translate-y-0.5 hover:border-primary/30"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <OIcon className="h-4 w-4" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{o.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{o.summary}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <Disclaimer>
          Apostille Sewa is a coordination and facilitation service. Legal advice, drafting that requires a licensed
          lawyer, and court representation are provided by our licensed partner advocates.
        </Disclaimer>
      </main>
      <Footer />
      <FloatingWhatsApp message="🇳🇵 Living abroad? Get your Nepal paperwork done on WhatsApp." />
      <MobileTabBar />
    </div>
  );
}
