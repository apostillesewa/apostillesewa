import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { Flag } from "@/components/site/Flag";
import { StatusBadge } from "@/components/site/reunification/Parts";
import {
  DESTINATIONS,
  HUB_PATH,
  REGIONS,
  type ReunificationRegion,
} from "@/data/reunificationDestinations";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const MESSAGE =
  "Hi Apostille Sewa, I need help with family reunification. Country: ___ Sponsor: ___";
const STAGES = [
  ["Document legalization", "Source verification and Nepal MOFA attestation."],
  ["Embassy attestation", "The embassy or consulate chain your destination asks for."],
  [
    "Visa and reunification support",
    "Checklists, forms and file preparation. The authorities decide.",
  ],
];

export const Route = createFileRoute("/family-reunification/")({
  head: () => ({
    ...pageMeta(
      pageTitle("Family Reunification from Nepal"),
      "Document legalization, embassy attestation and family reunification support from Nepal for Schengen, Balkan and Gulf countries, Mexico, Malaysia and Japan.",
      HUB_PATH,
    ),
    scripts: [
      breadcrumbs([
        ["Home", "/"],
        ["Family Reunification", HUB_PATH],
      ]),
    ],
  }),
  component: HubPage,
});

function HubPage() {
  const [region, setRegion] = useState<ReunificationRegion>("schengen");

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Family Reunification & Legalization Hub
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Join your family abroad, starting with the right documents
            </h1>
            <ol className="mt-6 grid gap-3 md:grid-cols-3">
              {STAGES.map(([title, detail], i) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-4">
                  <p className="text-sm font-semibold text-foreground">
                    {i + 1}. {title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/family-reunification/check"
                className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Can my family join me? Check in 3 questions
              </Link>
              <WhatsAppButton
                message={MESSAGE}
                page="family-reunification"
                service="family-reunification"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Choose your destination
          </h2>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Region">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={region === r.id}
                onClick={() => setRegion(r.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                  region === r.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          {/* All cards stay in the HTML so search engines see every country link. */}
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((d) => (
              <li key={d.slug} hidden={!d.regions.includes(region)}>
                <Link
                  to="/family-reunification/$country"
                  params={{ country: d.slug }}
                  className="flex h-full flex-col items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-elegant hover:border-primary/30"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-7 w-10 shrink-0 overflow-hidden rounded border border-border">
                      <Flag code={d.code} title={d.name} />
                    </span>
                    <span className="text-base font-semibold text-foreground">{d.name}</span>
                  </span>
                  <StatusBadge hasGuide={d.hasGuide} intakeStatus={d.intakeStatus} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={MESSAGE} />
      <MobileTabBar waMessage={MESSAGE} />
    </div>
  );
}
