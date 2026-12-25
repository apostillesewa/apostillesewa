import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileSignature, HeartHandshake } from "lucide-react";

const CARDS = [
  {
    to: "/nrn-desk" as const,
    icon: FileSignature,
    eyebrow: "NRN Desk",
    title: "Handle Nepal paperwork from abroad",
    body: "Power of Attorney, land and property, birth/marriage registration, documents and tax — coordinated by one person.",
    bullets: [
      "One dedicated coordinator for your case",
      "Eligibility check and fixed quote before you pay",
      "Licensed partner advocates for legal work",
    ],
    cta: "Explore NRN Desk",
  },
  {
    to: "/parent-care" as const,
    icon: HeartHandshake,
    eyebrow: "Parent Care",
    title: "A trusted care manager for parents in Nepal",
    body: "Home visits, doctor appointments, medicines and bills — with updates sent to you abroad.",
    bullets: [
      "Scheduled visits with photo / video updates",
      "Doctor appointment escorts and medicine refills",
      "Emergency hospital coordination and family alerts",
    ],
    cta: "Explore Parent Care",
  },
];

export function NepalisAbroad() {
  return (
    <section id="nepalis-abroad" className="scroll-mt-24 border-b border-border bg-background">
      <div className="mx-auto max-w-7xl section-y px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">For Nepalis Abroad</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Living abroad? Get things done in Nepal — without flying home.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CARDS.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-elegant transition-all hover:-translate-y-0.5 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{c.eyebrow}</span>
              <h3 className="mt-1.5 text-xl font-semibold text-foreground">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <ul className="mt-5 space-y-2.5">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
              <span className="mt-7 inline-flex items-center gap-2 self-start rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background shadow-elegant transition-all group-hover:-translate-y-0.5">
                {c.cta} <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
