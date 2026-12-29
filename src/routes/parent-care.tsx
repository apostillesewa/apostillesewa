import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Home,
  Stethoscope,
  Pill,
  Receipt,
  HeartHandshake,
  Siren,
  PhoneCall,
  Users,
  ClipboardCheck,
  FileBarChart,
  CheckCircle2,
  MapPin,
  Star,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { SITE_URL, OG_IMAGE } from "@/lib/contact";
import { CARE_PLANS, PARENT_CARE_AREAS } from "@/lib/nrn-config";
import { clipDescription } from "@/lib/seo";
import {
  Disclaimer,
  FaqSection,
  HowItWorks,
  SectionHeading,
  WhatsAppCTA,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
  type Faq,
} from "@/components/site/nrn/Shared";

const TITLE = "Parent Care in Nepal for Elderly Parents | Apostille Sewa";
const DESCRIPTION =
  "Living abroad with parents in Kathmandu? A dedicated care manager visits, escorts doctor appointments, handles medicines and bills, coordinates licensed caregivers and reports back to you on WhatsApp.";
const URL = `${SITE_URL}/parent-care`;

const WHAT_WE_DO = [
  { icon: Home, title: "Scheduled home visits", body: "Regular visits by your parents' care manager, with photo and video updates sent to you after each one." },
  { icon: Stethoscope, title: "Doctor appointments with an escort", body: "We book, accompany and take notes at appointments, then share the doctor's advice and prescriptions with you." },
  { icon: Pill, title: "Medicine refills & delivery", body: "Prescriptions tracked and refilled on time, delivered to the door, with reminders so nothing runs out." },
  { icon: Receipt, title: "Bills & utility payments", body: "Electricity, water, internet, phone and other bills paid on time, with receipts sent to you." },
  { icon: HeartHandshake, title: "Nurses & caregivers", body: "Coordination of nurses and caregivers through licensed partner agencies — we check in and report on the care." },
  { icon: Siren, title: "Emergency hospital coordination", body: "If something happens, we help get your parent to hospital, stay in contact with staff, and alert family immediately." },
];

const FAQS: Faq[] = [
  {
    q: "Are you a medical provider?",
    a: "No. Apostille Sewa is not a medical provider. Medical and nursing care is delivered by licensed partner agencies and hospitals; we coordinate, accompany and report back to you.",
  },
  {
    q: "What happens in an emergency?",
    a: "Your parents and neighbours should always call the nearest hospital or ambulance first. Once we're informed, your care manager helps coordinate with the hospital, goes there where possible, and alerts the family contacts you've given us immediately.",
  },
  {
    q: "How do I get updates?",
    a: "On WhatsApp. You get photo or video updates after visits, notes after doctor appointments, and a monthly written report. Higher plans include regular calls with your care manager.",
  },
  {
    q: "Can I pause or cancel?",
    a: "Yes. Plans are month to month — tell your care manager on WhatsApp if you want to pause (for example, while you're visiting Nepal) or cancel. We confirm the notice period when you sign up.",
  },
  {
    q: "Who will visit my parents?",
    a: "A named care manager who you meet on a video call first, and who meets your parents in person at the meet-and-greet visit. We keep the same person wherever possible so your parents get to know them.",
  },
  {
    q: "Which areas do you cover?",
    a: `${PARENT_CARE_AREAS}. If your parents live elsewhere in Nepal, message us — we'll tell you honestly whether we can help.`,
  },
];

export const Route = createFileRoute("/parent-care")({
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
      serviceJsonLd({
        name: "Parent Care",
        serviceType: "Elderly parent care coordination in Nepal",
        description: DESCRIPTION,
        url: URL,
      }),
      faqJsonLd(FAQS),
      breadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: "Parent Care", url: URL },
      ]),
    ],
  }),
  component: ParentCarePage,
});

function ParentCarePage() {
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
              <span className="text-foreground">Parent Care</span>
            </nav>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Parent Care</span>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Peace of mind for your parents in Nepal
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground">
              A dedicated care manager who visits your parents, coordinates their appointments, medicines and bills, and
              reports back to you abroad — so you always know how they're doing.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppCTA
                page="parent-care"
                service="hero"
                message="Hi Apostille Sewa, I live abroad and I'd like to book a free family call about Parent Care for my parents in Nepal."
              >
                Book a free family call
              </WhatsAppCTA>
              <a
                href="#plans"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                See plans
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/80">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden /> {PARENT_CARE_AREAS}
            </p>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeading eyebrow="What we do" title="Everyday support, coordinated by one person" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHAT_WE_DO.map((w) => (
                <div key={w.title} className="rounded-2xl border border-border bg-card p-6 shadow-elegant transition-all hover:-translate-y-1 hover:border-primary/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <w.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-foreground">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PLANS */}
        <section id="plans" className="scroll-mt-24 border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeading eyebrow="Plans" title="Choose the level of care" sub="Month to month. Every plan starts with a free family call and a meet-and-greet visit." />
            <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
              {CARE_PLANS.map((p) => (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-2xl border bg-card p-7 shadow-card ${
                    p.highlighted ? "border-primary ring-2 ring-primary/20 md:-translate-y-2" : "border-border"
                  }`}
                >
                  {p.highlighted && (
                    <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                      <Star className="h-3 w-3" aria-hidden /> Most chosen
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-foreground">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                  <p className="mt-5 text-sm text-muted-foreground">
                    Starting from <span className="text-2xl font-bold text-foreground">NPR {p.price}</span> / month
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <WhatsAppCTA
                      page="parent-care"
                      service={`plan-${p.id}`}
                      message={`Hi Apostille Sewa, I'm interested in the Parent Care ${p.name} plan for my parents in Nepal. Please share details and next steps.`}
                      className="w-full"
                    >
                      Choose {p.name}
                    </WhatsAppCTA>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              Final pricing depends on location, visit frequency and any partner-agency care. Confirmed in writing before you start.
            </p>
          </div>
        </section>

        <HowItWorks
          title="Getting started takes about a week"
          steps={[
            { icon: PhoneCall, title: "Free family call", body: "A video or WhatsApp call with you (and siblings) to understand your parents' routine, health needs and worries." },
            { icon: Users, title: "Meet-and-greet visit", body: "Your care manager visits your parents at home, introduces themselves and notes medicines, doctors and contacts." },
            { icon: ClipboardCheck, title: "Care plan agreed", body: "We agree visit days, appointments, bills and emergency contacts with you — written down and shared with the family." },
            { icon: FileBarChart, title: "Monthly reports", body: "Visit updates as they happen, plus a monthly report on health appointments, medicines, payments and anything to watch." },
          ]}
        />

        <FaqSection title="Questions families ask us" faqs={FAQS} />

        <Disclaimer title="Not a medical or emergency service">
          Apostille Sewa Parent Care is a care-coordination service, not a medical or emergency service. In a medical
          emergency, contact the nearest hospital or ambulance directly. Medical and nursing care is provided by licensed
          partner agencies and hospitals.
        </Disclaimer>
      </main>
      <Footer />
      <FloatingWhatsApp message="🇳🇵 Parents in Nepal? Talk to a care manager on WhatsApp." />
      <MobileTabBar />
    </div>
  );
}
