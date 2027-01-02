import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CHECK_SLUGS, type CheckSlug } from "@/lib/score";
import { PoliceNote } from "@/components/site/score/ScoreBox";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { Flag } from "@/components/site/Flag";
import { MaltaGuide } from "@/components/site/reunification/MaltaGuide";
import { MexicoGuide } from "@/components/site/reunification/MexicoGuide";
import { AustriaGuide } from "@/components/site/reunification/AustriaGuide";
import { BelgiumGuide } from "@/components/site/reunification/BelgiumGuide";
import { BulgariaGuide } from "@/components/site/reunification/BulgariaGuide";
import { CzechGuide } from "@/components/site/reunification/CzechGuide";
import { DenmarkGuide } from "@/components/site/reunification/DenmarkGuide";
import { EstoniaGuide } from "@/components/site/reunification/EstoniaGuide";
import { FinlandGuide } from "@/components/site/reunification/FinlandGuide";
import { FranceGuide } from "@/components/site/reunification/FranceGuide";
import { GermanyGuide } from "@/components/site/reunification/GermanyGuide";
import { GreeceGuide } from "@/components/site/reunification/GreeceGuide";
import { HungaryGuide } from "@/components/site/reunification/HungaryGuide";
import { IcelandGuide } from "@/components/site/reunification/IcelandGuide";
import { ItalyGuide } from "@/components/site/reunification/ItalyGuide";
import { LatviaGuide } from "@/components/site/reunification/LatviaGuide";
import { LiechtensteinGuide } from "@/components/site/reunification/LiechtensteinGuide";
import { LithuaniaGuide } from "@/components/site/reunification/LithuaniaGuide";
import { LuxembourgGuide } from "@/components/site/reunification/LuxembourgGuide";
import { NetherlandsGuide } from "@/components/site/reunification/NetherlandsGuide";
import { NorwayGuide } from "@/components/site/reunification/NorwayGuide";
import { SlovakiaGuide } from "@/components/site/reunification/SlovakiaGuide";
import { SpainGuide } from "@/components/site/reunification/SpainGuide";
import { SwedenGuide } from "@/components/site/reunification/SwedenGuide";
import { SwitzerlandGuide } from "@/components/site/reunification/SwitzerlandGuide";
import { SerbiaGuide } from "@/components/site/reunification/SerbiaGuide";
import { BosniaGuide } from "@/components/site/reunification/BosniaGuide";
import { MalaysiaGuide } from "@/components/site/reunification/MalaysiaGuide";
import { JapanGuide } from "@/components/site/reunification/JapanGuide";
import { CroatiaGuide } from "@/components/site/reunification/CroatiaGuide";
import { UaeGuide } from "@/components/site/reunification/UaeGuide";
import { PolandGuide } from "@/components/site/reunification/PolandGuide";
import { SloveniaGuide } from "@/components/site/reunification/SloveniaGuide";
import { PortugalGuide } from "@/components/site/reunification/PortugalGuide";
import { NepaliSummary } from "@/components/site/reunification/NepaliSummary";
import { RomaniaGuide } from "@/components/site/reunification/RomaniaGuide";
import { StatusBadge, Stepper } from "@/components/site/reunification/Parts";
import { getDestination, HUB_PATH } from "@/data/reunificationDestinations";
import { GENERAL_STEPS } from "@/lib/countries";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

export const Route = createFileRoute("/family-reunification/$country")({
  loader: ({ params }) => {
    if (!getDestination(params.country)) throw notFound();
  },
  head: ({ params }) => {
    const d = getDestination(params.country);
    if (!d) return {};
    const path = `${HUB_PATH}/${d.slug}`;
    const meta = pageMeta(
      pageTitle(`${d.name} Family Reunification from Nepal`),
      d.hasGuide
        ? `${d.name} family reunification from Nepal: sponsor and applicant checklists, ${d.slug === "germany" ? "translation" : "legalization"} steps and downloadable forms.`
        : `Document preparation and intake for ${d.name} family cases from Nepal. Country rules are being updated.`,
      path,
    );
    return {
      ...meta,
      // Intake-only pages stay out of search until they have verified content.
      meta: d.hasGuide ? meta.meta : [...meta.meta, { name: "robots", content: "noindex, follow" }],
      scripts: [
        breadcrumbs([
          ["Home", "/"],
          ["Family Reunification", HUB_PATH],
          [d.name, path],
        ]),
      ],
    };
  },
  component: DestinationPage,
});

function DestinationPage() {
  const d = getDestination(Route.useParams().country)!;
  const message = `Hi Apostille Sewa, I need help with family reunification for ${d.name}. Sponsor: ___ Documents: ___`;

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <Link
              to="/family-reunification"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All family reunification destinations
            </Link>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="flex h-12 w-[4.5rem] overflow-hidden rounded-md border border-border shadow-elegant">
                <Flag code={d.code} title={d.name} />
              </span>
              <StatusBadge hasGuide={d.hasGuide} intakeStatus={d.intakeStatus} />
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {d.name} family reunification from Nepal
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              {d.hasGuide
                ? `What the sponsor and the applicant each prepare, how to ${d.slug === "germany" ? "translate the documents and what verification means" : "legalise the documents"}, and the forms to download.`
                : `We can check and prepare your documents and take in your ${d.name} family case now. We have not yet published ${d.name}'s visa or reunification rules, so check them with the official authority.`}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {CHECK_SLUGS.includes(d.slug as CheckSlug) && (
                <Link
                  to="/family-reunification/score"
                  search={{ country: d.slug as CheckSlug }}
                  className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground"
                >
                  See your eligibility score
                </Link>
              )}
              {d.hasGuide && !CHECK_SLUGS.includes(d.slug as CheckSlug) && (
                <Link
                  to="/family-reunification/check"
                  search={{ country: d.slug }}
                  className="inline-flex min-h-11 items-center rounded-xl border border-primary bg-card px-5 text-sm font-semibold text-primary"
                >
                  Can my family join me?
                </Link>
              )}
              <WhatsAppButton
                message={message}
                page={`reunification:${d.slug}`}
                service="family-reunification"
              />
            </div>
          </div>
        </section>

        <NepaliSummary slug={d.slug} />

        {d.hasGuide && (
          <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <PoliceNote />
            </div>
          </div>
        )}

        {d.slug === "mexico" ? (
          <MexicoGuide />
        ) : d.slug === "malta" ? (
          <MaltaGuide />
        ) : d.slug === "slovenia" ? (
          <SloveniaGuide />
        ) : d.slug === "poland" ? (
          <PolandGuide />
        ) : d.slug === "uae" ? (
          <UaeGuide />
        ) : d.slug === "austria" ? (
          <AustriaGuide />
        ) : d.slug === "belgium" ? (
          <BelgiumGuide />
        ) : d.slug === "bulgaria" ? (
          <BulgariaGuide />
        ) : d.slug === "japan" ? (
          <JapanGuide />
        ) : d.slug === "malaysia" ? (
          <MalaysiaGuide />
        ) : d.slug === "bosnia-and-herzegovina" ? (
          <BosniaGuide />
        ) : d.slug === "serbia" ? (
          <SerbiaGuide />
        ) : d.slug === "switzerland" ? (
          <SwitzerlandGuide />
        ) : d.slug === "sweden" ? (
          <SwedenGuide />
        ) : d.slug === "spain" ? (
          <SpainGuide />
        ) : d.slug === "slovakia" ? (
          <SlovakiaGuide />
        ) : d.slug === "norway" ? (
          <NorwayGuide />
        ) : d.slug === "netherlands" ? (
          <NetherlandsGuide />
        ) : d.slug === "luxembourg" ? (
          <LuxembourgGuide />
        ) : d.slug === "lithuania" ? (
          <LithuaniaGuide />
        ) : d.slug === "liechtenstein" ? (
          <LiechtensteinGuide />
        ) : d.slug === "latvia" ? (
          <LatviaGuide />
        ) : d.slug === "italy" ? (
          <ItalyGuide />
        ) : d.slug === "iceland" ? (
          <IcelandGuide />
        ) : d.slug === "hungary" ? (
          <HungaryGuide />
        ) : d.slug === "greece" ? (
          <GreeceGuide />
        ) : d.slug === "germany" ? (
          <GermanyGuide />
        ) : d.slug === "france" ? (
          <FranceGuide />
        ) : d.slug === "finland" ? (
          <FinlandGuide />
        ) : d.slug === "estonia" ? (
          <EstoniaGuide />
        ) : d.slug === "denmark" ? (
          <DenmarkGuide />
        ) : d.slug === "czech-republic" ? (
          <CzechGuide />
        ) : d.slug === "croatia" ? (
          <CroatiaGuide />
        ) : d.slug === "portugal" ? (
          <PortugalGuide />
        ) : d.slug === "romania" ? (
          <RomaniaGuide />
        ) : (
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
            <h2 className="text-xl font-bold text-foreground">Document route</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {d.country?.steps
                ? d.country.note
                : "The general route. We confirm the exact steps for your file before you pay."}
            </p>
            <Stepper steps={d.country?.steps ?? GENERAL_STEPS} />
            {d.country && (
              <Link
                to="/destinations/$country"
                params={{ country: d.slug }}
                className="mt-8 inline-block text-sm font-semibold text-primary underline"
              >
                {d.name} document guide
              </Link>
            )}
          </div>
        )}
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}
