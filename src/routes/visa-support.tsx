import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { VISA_ICONS } from "@/components/site/VisaSupport";
import { VISA_ADDONS, VISA_LIMITS, VISA_SUPPORT_PATH, visaMessage } from "@/lib/visa-support";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const STEPS = [
  ["Tell us the basics", "Country, visa type, travel dates and the checklist you were given."],
  ["Choose what you need", "Pick single add-ons or the full package. You get the price in writing first."],
  ["We prepare, you check", "You confirm every name, date and answer."],
  ["You submit", "You, your sponsor or your agent files the application with the embassy or visa centre."],
];

const FAQ = [
  ["Do I need this to get my documents attested?", "No. Attestation and legalization are separate services. These add-ons are optional."],
  ["Is a flight reservation the same as a ticket?", "No. It is a booking held for your application. You cannot fly on it and it can expire."],
  ["Can you guarantee a UAE visit visa or any other visa?", "No. Only the authorities decide."],
  ["Can a visit visa be used to work?", "No. Work needs the right work permit or work visa. Do not travel on a visit visa for a job."],
  ["What does it cost?", "It depends on the country, dates and add-ons. Send us a WhatsApp message for a written price."],
];

export const Route = createFileRoute("/visa-support")({
  head: () => ({
    ...pageMeta(
      pageTitle("Visa File Support in Nepal: Optional Add-ons"),
      "Optional help beside document attestation: visa form filling, travel insurance, flight and hotel reservations and a full visa file check.",
      VISA_SUPPORT_PATH,
    ),
    scripts: [breadcrumbs([["Home", "/"], ["Visa File Support", VISA_SUPPORT_PATH]])],
  }),
  component: VisaSupportPage,
});

function VisaSupportPage() {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Optional add-on to attestation</span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Visa file support</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Apostille Sewa is a document attestation and legalization company. For customers who also want help with the
              rest of their application, such as a UAE visit visa or a Schengen visa file, these add-ons are available.
            </p>
            <div className="mt-5">
              <WhatsAppButton message={visaMessage()} page="visa-support" service="visa-support" label="Ask on WhatsApp" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Looking for attestation? <Link to="/destinations" className="font-semibold text-primary underline">See the steps for your country</Link>.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6">
          <section>
            <h2 className="text-2xl font-bold text-foreground">What you can add</h2>
            <ul className="mt-5 space-y-3">
              {VISA_ADDONS.map((a) => {
                const Icon = VISA_ICONS[a.id];
                return (
                  <li key={a.id} id={a.id} className="scroll-mt-24 flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-elegant">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground">{a.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{a.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">How it works</h2>
            <ol className="mt-5 space-y-3">
              {STEPS.map(([title, detail], i) => (
                <li key={title} className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{i + 1}. {title}.</span> {detail}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-border bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="text-xl font-bold text-foreground">Please know before you ask</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {VISA_LIMITS.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">Questions</h2>
            <div className="mt-5 space-y-4">
              {FAQ.map(([q, a]) => (
                <div key={q}>
                  <h3 className="text-sm font-semibold text-foreground">{q}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={visaMessage()} />
      <MobileTabBar waMessage={visaMessage()} />
    </div>
  );
}
