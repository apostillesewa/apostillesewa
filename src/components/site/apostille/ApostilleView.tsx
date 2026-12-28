import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { Stepper } from "@/components/site/reunification/Parts";
import { APOSTILLE_PAGES, HUBS, pagePath } from "@/data/apostille";
import { CHECKED, WHO_WE_ARE, WORKFLOW } from "@/data/apostille/shared";
import { US_STATES } from "@/data/apostille/states";
import type { ApostillePage, Region } from "@/data/apostille/types";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const CARD =
  "block rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground hover:border-primary/30";

const waMessage = (region: Region, what: string) =>
  `Hi Apostille Sewa, I want a free check for a ${region.toUpperCase()} document (${what}). Destination country: ___`;

function Shell({
  region,
  what,
  h1,
  answer,
  crumbs,
  children,
}: {
  region: Region;
  what: string;
  h1: string;
  answer: string;
  crumbs?: ReactNode;
  children: ReactNode;
}) {
  const message = waMessage(region, what);
  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
            {crumbs}
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{h1}</h1>
            <p className="mt-4 text-base text-muted-foreground">{answer}</p>
            <div className="mt-5">
              <WhatsAppButton
                message={message}
                page={`apostille:${region}`}
                service="document-legalization"
              />
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-3xl space-y-12 px-4 py-10 sm:px-6">
          {children}
          <p className="text-xs text-muted-foreground">{WHO_WE_ARE}</p>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}

function PageLinks({ title, pages }: { title: string; pages: ApostillePage[] }) {
  if (!pages.length) return null;
  return (
    <section>
      <h2 className={H2}>{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {pages.map((p) => (
          <li key={pagePath(p)}>
            <a href={pagePath(p)} className={CARD}>
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UrgentNote() {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h2 className="text-lg font-bold text-foreground">Need it urgently?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        The FCDO keeps its urgent and next-day services for registered businesses. Ask us on
        WhatsApp whether one can be arranged for your document through a registered partner. It is
        not available for every document or date, and we confirm the cost and time before you pay.
      </p>
      <div className="mt-3">
        <WhatsAppButton
          message="Hi Apostille Sewa, I need an urgent UK apostille. Document: ___ Date needed: ___ Destination country: ___"
          page="apostille:uk-urgent"
          service="document-legalization"
          label="Ask about urgent service on WhatsApp"
        />
      </div>
    </section>
  );
}

const list = (region: Region, kind: ApostillePage["kind"]) =>
  APOSTILLE_PAGES.filter((p) => p.region === region && p.kind === kind);

export function ApostilleView({ page }: { page: ApostillePage }) {
  const hub = HUBS[page.region];
  const related = APOSTILLE_PAGES.filter(
    (p) => p.region === page.region && p.kind === page.kind && p.slug !== page.slug,
  );
  return (
    <Shell
      region={page.region}
      what={page.label}
      h1={page.h1}
      answer={page.answer}
      crumbs={
        <p className="mb-3 text-sm">
          <Link to={hub.path} className="font-semibold text-primary">
            ← {hub.name}
          </Link>
        </p>
      }
    >
      <section>
        <h2 className={H2}>Key facts</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {page.facts.map((r) => (
            <div key={r.label} className="rounded-xl border border-border bg-card p-4">
              <dt className="text-sm font-semibold text-foreground">{r.label}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{r.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      {page.region === "uk" && <UrgentNote />}
      <section>
        <h2 className={H2}>How it works</h2>
        <Stepper steps={page.steps} />
      </section>
      <section>
        <h2 className={H2}>Common mistakes</h2>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {page.mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className={H2}>Questions people ask</h2>
        <div className="mt-4 space-y-3">
          {page.faqs.map((f) => (
            <details key={f.q} className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer text-sm font-semibold text-foreground">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6">
          <WhatsAppButton
            message={waMessage(page.region, page.label)}
            page={`apostille:${page.region}`}
            service="document-legalization"
          />
        </div>
      </section>
      <PageLinks title="Related pages" pages={related} />
      <p className="text-xs text-muted-foreground">
        Sources:{" "}
        {page.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && " · "}
            <a href={s.url} target="_blank" rel="noreferrer" className="text-primary underline">
              {s.label}
            </a>
          </span>
        ))}
        . Last checked {CHECKED}. Rules, fees and times can change.
      </p>
    </Shell>
  );
}

export function ApostilleHubView({ region }: { region: Region }) {
  const hub = HUBS[region];
  const other = HUBS[region === "us" ? "uk" : "us"];
  const statePages = list("us", "state");
  return (
    <Shell region={region} what="not sure which" h1={hub.h1} answer={hub.answer}>
      <PageLinks title="Choose your document" pages={list(region, "document")} />
      <PageLinks title="Choose where it is going" pages={list(region, "destination")} />
      {region === "us" && (
        <section>
          <h2 className={H2}>All 50 states</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We accept documents from every state. States with their own guide are linked.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm sm:grid-cols-4">
            {US_STATES.map((name) => {
              const p = statePages.find((x) => x.label === name);
              return (
                <li key={name}>
                  {p ? (
                    <a href={pagePath(p)} className="font-semibold text-primary underline">
                      {name}
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {region === "uk" && <UrgentNote />}
      <section>
        <h2 className={H2}>How it works</h2>
        <Stepper steps={WORKFLOW(region.toUpperCase())} />
      </section>
      <p className="text-sm">
        <a href={other.path} className="font-semibold text-primary underline">
          Looking for {other.name} instead?
        </a>
      </p>
    </Shell>
  );
}
