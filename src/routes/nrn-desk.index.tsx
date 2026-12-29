import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ClipboardList,
  MessageSquareText,
  Handshake,
  CheckCircle2,
  UserRound,
  BadgeCheck,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { SITE_URL, OG_IMAGE } from "@/lib/contact";
import { NRN_SERVICES } from "@/lib/nrn-config";
import { SERVICE_ICONS } from "@/components/site/nrn/icons";
import {
  Disclaimer,
  FaqSection,
  HowItWorks,
  SectionHeading,
  WhatsAppCTA,
  breadcrumbJsonLd,
  faqJsonLd,
  type Faq,
} from "@/components/site/nrn/Shared";
import { NrnIntakeForm } from "@/components/site/nrn/NrnIntakeForm";
import { clipDescription } from "@/lib/seo";

const TITLE = "NRN Desk — Handle Nepal Paperwork from Abroad | Apostille Sewa";
const DESCRIPTION =
  "Living in the USA, UK, Australia, Gulf or Europe? Our NRN Desk handles Power of Attorney, land & property, birth/marriage registration, documents and tax/bank tasks in Nepal — one coordinator, WhatsApp updates, fixed quotes.";
const URL = `${SITE_URL}/nrn-desk`;

const FAQS: Faq[] = [
  {
    q: "Do I need to come to Nepal?",
    a: "Usually not. Most tasks are handled by your authorised representative in Nepal and our coordinator. Some steps — such as signing a Power of Attorney — must be done in person at a Nepali embassy or consulate near you. We tell you exactly which steps need you, before you pay.",
  },
  {
    q: "How do you keep my documents safe?",
    a: "Originals are handled only by named staff and licensed partners, logged when received and released, scanned before they move, and sent by tracked courier. We share scans with you on WhatsApp so you always know where your documents are.",
  },
  {
    q: "Who does the legal work?",
    a: "Apostille Sewa coordinates and facilitates. Legal advice, drafting that requires a licensed lawyer, and court representation are done by our licensed partner advocates in Nepal. Tax filings are prepared by registered tax practitioners.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the office involved and the documents you already have. Simple document retrieval can take days; land transfers or inheritance cases can take weeks. We give you a realistic timeline with your quote and update you on WhatsApp at every step.",
  },
  {
    q: "How do I pay from abroad?",
    a: "We share the payment options with your quote — typically international bank transfer or other methods we confirm at the time. You receive a written quote first, and government fees are passed through at cost with receipts.",
  },
  {
    q: "What if my case isn't possible?",
    a: "We check eligibility before you pay. If the rules don't allow what you need — for example, embassy POA attestation for foreign citizens — we tell you plainly and, where one exists, explain the lawful alternative. If nothing works, you don't pay.",
  },
];

export const Route = createFileRoute("/nrn-desk/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: clipDescription(DESCRIPTION) },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: clipDescription(DESCRIPTION) },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      faqJsonLd(FAQS),
      breadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: "NRN Desk", url: URL },
      ]),
    ],
  }),
  component: NrnDeskPage,
});

function NrnDeskPage() {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        {/* HERO */}
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <span className="px-1.5" aria-hidden>/</span>
              <span className="text-foreground">NRN Desk</span>
            </nav>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">NRN Desk</span>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your Nepal paperwork, handled from abroad
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground">
              One dedicated coordinator for your case, updates on WhatsApp in your time zone, and a fixed quote before
              anything starts — for Nepalis in the USA, UK, Australia, Canada, the Gulf, Europe, Japan and Korea.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppCTA
                page="nrn-desk"
                service="hero"
                message="Hi Apostille Sewa, I live abroad and need help with paperwork in Nepal. Can you help?"
              >
                Talk to a coordinator on WhatsApp
              </WhatsAppCTA>
              <a
                href="#nrn-intake"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Fill the request form
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
              {[
                { icon: UserRound, t: "One dedicated coordinator" },
                { icon: MessageSquareText, t: "WhatsApp updates" },
                { icon: BadgeCheck, t: "Fixed quotes, no surprises" },
              ].map((x) => (
                <li key={x.t} className="flex items-center gap-2">
                  <x.icon className="h-4 w-4 text-primary" aria-hidden /> {x.t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HowItWorks
          title="From your sofa abroad to done in Nepal"
          steps={[
            { icon: MessageSquareText, title: "Tell us the task", body: "Message us on WhatsApp or use the form — what you need, where the property or record is, and who can help you locally." },
            { icon: ClipboardList, title: "Eligibility & document checklist", body: "We confirm what's possible for your citizenship and situation, list every document, and send a fixed quote." },
            { icon: Handshake, title: "We coordinate locally", body: "Your coordinator works with government offices and our licensed partner advocates and practitioners in Nepal." },
            { icon: CheckCircle2, title: "Updates & completion", body: "Photos, scans and status updates on WhatsApp until the task is complete and documents are with you." },
          ]}
        />

        {/* SERVICES GRID */}
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeading eyebrow="NRN services" title="What we can handle for you in Nepal" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {NRN_SERVICES.map((s) => {
                const Icon = SERVICE_ICONS[s.slug];
                return (
                  <Link
                    key={s.slug}
                    to="/nrn-desk/$service"
                    params={{ service: s.slug }}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-elegant transition-all hover:-translate-y-1 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <ArrowUpRight aria-hidden className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {s.included.slice(0, 3).map((i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {i}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <div className="border-t border-border pt-4 text-[11px] font-semibold uppercase tracking-wider text-primary">
                        View {s.title} →
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <FaqSection title="Questions Nepalis abroad ask us" faqs={FAQS} />

        {/* INTAKE FORM */}
        <section id="nrn-intake" className="scroll-mt-24 border-b border-border bg-background">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div>
              <SectionHeading
                center={false}
                eyebrow="Start your request"
                title="Get a checklist and fixed quote"
                sub="Tell us the basics. Your coordinator replies on WhatsApp with what's possible, the documents needed and a fixed quote — usually within the same working day in Kathmandu."
              />
              <ul className="mt-6 space-y-3">
                {["No payment until we confirm your case is possible", "Government fees passed through at cost, with receipts", "Licensed partner advocates for anything legal"].map((t) => (
                  <li key={t} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-elegant">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
                    <span className="text-sm text-foreground">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <NrnIntakeForm />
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
