import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { breadcrumbs, jsonLd, pageMeta, pageTitle } from "@/lib/seo";
import { SITE_URL } from "@/lib/contact";
import {
  CM_CHECK_MESSAGE,
  CM_DOCUMENTS,
  CM_FAQ,
  CM_INCLUDED,
  CM_PATH,
  CM_QUOTE_MESSAGE,
  CM_REQUIREMENTS,
  CM_STEPS,
  CM_WHO,
} from "@/data/courtMarriage";

const H1 =
  "Court Marriage Registration in Nepal – Full End-to-End Service for Foreigners & Nepali-Foreign Couples";
const DESCRIPTION =
  "Court marriage in Nepal for foreigners: eligibility check, 15-day residence, District Court registration with a lawyer, attestation and legalisation.";

export const Route = createFileRoute("/services/court-marriage-nepal")({
  head: () => ({
    ...pageMeta(pageTitle("Court Marriage in Nepal for Foreigners"), DESCRIPTION, CM_PATH),
    scripts: [
      jsonLd({
        "@type": "Service",
        name: H1,
        serviceType: "Court marriage registration assistance",
        description: DESCRIPTION,
        url: `${SITE_URL}${CM_PATH}`,
        areaServed: { "@type": "Country", name: "Nepal" },
        provider: { "@id": `${SITE_URL}/#business` },
      }),
      jsonLd({
        "@type": "HowTo",
        name: "How court marriage registration works in Nepal for a foreigner",
        step: CM_STEPS.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      }),
      jsonLd({
        "@type": "FAQPage",
        mainEntity: CM_FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
      breadcrumbs([
        ["Home", "/"],
        ["Court Marriage in Nepal", CM_PATH],
      ]),
    ],
  }),
  component: CourtMarriagePage,
});

const H2 = "mt-10 text-xl font-bold text-foreground";
const LIST = "mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground";

function CourtMarriagePage() {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            <nav className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>{" "}
              › Court Marriage in Nepal
            </nav>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
              {H1}
            </h1>
            <p className="mt-3 text-base font-semibold text-foreground">
              One team. One process. From court registration to internationally usable marriage
              certificate.
            </p>
            <p className="mt-2 text-base text-muted-foreground">
              We check you are eligible, plan your 15 days, have a lawyer handle the District Court,
              and then prepare the certificate for the country where you will use it.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                message={CM_CHECK_MESSAGE}
                page="service:court-marriage-nepal"
                service="court-marriage-nepal"
                label="Start Free Eligibility & Document Check on WhatsApp"
              />
              <WhatsAppButton
                message={CM_QUOTE_MESSAGE}
                page="service:court-marriage-nepal:quote"
                service="court-marriage-nepal"
                label="Get Full Package Quote"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <h2 className="text-xl font-bold text-foreground">Who this is for</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {CM_WHO.map((w) => (
              <li key={w.title} className="rounded-xl border border-border bg-card p-4">
                <h3 className="text-sm font-bold text-foreground">{w.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{w.text}</p>
              </li>
            ))}
          </ul>

          <h2 className={H2}>Legal requirements</h2>
          <ul className={LIST}>
            {CM_REQUIREMENTS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <h2 className={H2}>Documents usually needed</h2>
          <ul className={LIST}>
            {CM_DOCUMENTS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Courts and embassies differ, and rules change. We confirm your list before you travel.
          </p>

          <h2 className={H2}>Step by step</h2>
          <ol className="mt-4 space-y-3">
            {CM_STEPS.map((s, i) => (
              <li key={s.name} className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs font-semibold text-primary">{s.when}</p>
                <h3 className="mt-1 text-sm font-bold text-foreground">
                  {i + 1}. {s.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>

          <h2 className={H2}>Nepal has no apostille</h2>
          <p className="mt-3 text-sm text-foreground">
            Nepal is not a party to the Hague Apostille Convention. Where a destination needs the
            certificate authenticated, the route is MOFA attestation and then that country's embassy.
            This is the chain we work with every day. Not every country asks for both, so we check
            first.
          </p>

          <h2 className={H2}>What is included</h2>
          <ul className={LIST}>
            {CM_INCLUDED.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-bold text-foreground">How pricing works</h3>
          <p className="mt-2 text-sm text-foreground">
            You get a written quote in stages, so you can see what each part covers. Government,
            court and embassy charges are shown separately from our service charge. Ask for the quote
            before you pay anything.
          </p>

          <h2 className={H2}>Why work with us</h2>
          <ul className={LIST}>
            <li>A lawyer registered with the Nepal Bar Council handles the court side.</li>
            <li>One point of contact from the first message to the final courier.</li>
            <li>Free pre-check before you book flights.</li>
            <li>Updates on WhatsApp, and scans before originals are sent.</li>
          </ul>

          <h2 className={H2}>Questions</h2>
          <div className="mt-3 space-y-2">
            {CM_FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-border bg-card p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <h2 className={H2}>Already married in Nepal?</h2>
          <p className="mt-3 text-sm text-foreground">
            You can use only the second half of this service: attestation and legalisation of your
            existing certificate.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[
              ["Marriage certificate for Europe", "/documents/marriage-and-divorce-certificate"],
              ["MOFA attestation", "/services/mofa-attestation"],
              ["Embassy legalization", "/services/embassy-legalization"],
              [
                "Using it in the United States",
                "/blog/nepal-marriage-certificate-united-states-visa",
              ],
              ["Using it in the United Kingdom", "/blog/nepal-marriage-certificate-uk-spouse-visa"],
              [
                "Using it in Canada",
                "/blog/nepal-marriage-certificate-canada-spousal-sponsorship",
              ],
              [
                "Using it in Australia",
                "/blog/nepal-marriage-certificate-australia-partner-visa",
              ],
              ["Using it in India", "/blog/nepal-marriage-certificate-india"],
              ["Using it in the UAE", "/blog/nepal-marriage-certificate-uae-spouse-visa"],
              ["Using it in Saudi Arabia", "/blog/nepal-marriage-certificate-saudi-family-visa"],
              ["Using it in Qatar", "/blog/nepal-marriage-certificate-qatar-family-visa"],
              ["Using it in Germany", "/blog/nepal-marriage-certificate-germany-spouse-visa"],
              ["Using it in Italy", "/blog/nepal-marriage-certificate-italy-family-visa"],
              ["Using it in Portugal", "/blog/nepal-marriage-certificate-portugal-family-visa"],
              ["Using it in Poland", "/blog/nepal-marriage-certificate-poland-family-visa"],
              ["Using it in France", "/blog/nepal-marriage-certificate-france-family-visa"],
              ["Using it in Spain", "/blog/nepal-marriage-certificate-spain-family-visa"],
              ["Using it in the Netherlands", "/blog/nepal-marriage-certificate-netherlands-partner-visa"],
              ["Using it in Japan", "/blog/nepal-marriage-certificate-japan-spouse-visa"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-block rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className={H2}>Official pages</h2>
          <ul className="mt-3 space-y-1 text-xs">
            {[
              ["U.S. Embassy Nepal: getting married", "https://np.usembassy.gov/marriage/"],
              ["Nepal Law Commission", "https://repository.lawcommission.gov.np/"],
            ].map(([label, url]) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={CM_CHECK_MESSAGE} />
      <MobileTabBar waMessage={CM_CHECK_MESSAGE} />
    </div>
  );
}
