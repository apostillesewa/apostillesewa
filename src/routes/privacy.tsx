import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { EMAIL, SITE_URL, OG_IMAGE } from "@/lib/contact";

const TITLE = "Privacy Policy — Apostille Sewa";
const DESCRIPTION =
  "What personal information Apostille Sewa collects through its forms and WhatsApp, how it is stored and used, and how to ask us to correct or delete it.";
const UPDATED = "January 2027";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/privacy` },
      { property: "og:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

const SECTIONS: { h: string; body: React.ReactNode }[] = [
  {
    h: "Who we are",
    body: (
      <>
        Apostille Sewa is a private document legalization and coordination service based in Kathmandu, Nepal. We are
        an independent company and are not part of, or endorsed by, the Government of Nepal or any embassy.
      </>
    ),
  },
  {
    h: "What we collect",
    body: (
      <>
        When you use a form on this site (contact, country reservation, document pre-screening, NRN Desk request,
        family eligibility check or newsletter) we collect what you type: your name, email address, phone / WhatsApp number, country, and the
        message or service description you write. The eligibility check also saves your answers about passport
        country, residence permit, family, income and home. For the pre-screening form we record the name of the file you
        selected. Messages you send us on WhatsApp are handled through WhatsApp under its own terms.
      </>
    ),
  },
  {
    h: "How we use it",
    body: (
      <>
        Only to reply to your request, prepare quotes and checklists, carry out the service you ask for, and send the
        newsletter if you subscribed. We do not sell your information.
      </>
    ),
  },
  {
    h: "Where it is stored",
    body: (
      <>
        Form submissions are stored on Cloudflare (Workers KV) and are visible only to authorised Apostille Sewa
        staff. Older submissions may also remain in our previous database provider, Supabase. Physical and scanned documents you send us for a service are used only for
        that service and shared only with the offices, embassies and licensed partners needed to complete it.
      </>
    ),
  },
  {
    h: "Third-party services",
    body: (
      <>
        This site uses Google Analytics to measure visits and button taps, WhatsApp links, Trustpilot and Featurable review widgets, and OpenStreetMap on the contact
        page. These providers may set their own cookies or collect usage data under their own privacy policies.
      </>
    ),
  },
  {
    h: "How long we keep it",
    body: (
      <>
        We keep enquiry details only as long as needed to handle your request and meet our legal and accounting
        obligations, then delete or anonymise them.
      </>
    ),
  },
  {
    h: "Your choices",
    body: (
      <>
        You can ask us to see, correct or delete the information we hold about you, or to unsubscribe from the
        newsletter, by emailing{" "}
        <a className="font-medium text-primary hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> or messaging us
        on WhatsApp.
      </>
    ),
  },
];

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <span className="px-1.5" aria-hidden>/</span>
              <span className="text-foreground">Privacy Policy</span>
            </nav>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Privacy Policy</h1>
            <p className="mt-2 text-sm text-muted-foreground">Last updated: {UPDATED}</p>
          </div>
        </section>
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
            {SECTIONS.map((s) => (
              <div key={s.h}>
                <h2 className="text-lg font-semibold text-foreground">{s.h}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileTabBar />
    </div>
  );
}
