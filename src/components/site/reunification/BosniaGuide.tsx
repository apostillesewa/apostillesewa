import { AlertTriangle } from "lucide-react";
import { PostLinks } from "@/components/site/Shared";
import { formsFor } from "@/data/reunificationForms";
import * as R from "@/data/reunificationBosnia";
import { getCountry } from "@/lib/countries";
import { relatedPostsFor } from "@/lib/related";
import { Column, FormsList, Stepper } from "./Parts";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const LINK = "text-primary underline";

function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <p className="mt-3 text-xs text-muted-foreground">
      Sources:{" "}
      {items.map((s, i) => (
        <span key={s.url}>
          {i > 0 && " · "}
          <a href={s.url} target="_blank" rel="noreferrer" className={LINK}>
            {s.label}
          </a>
        </span>
      ))}
      . Last checked {R.CHECKED}.
    </p>
  );
}

export function BosniaGuide() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <aside className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
          <AlertTriangle className="h-4 w-4 text-primary" /> {R.ALERT.title}
        </h2>
        <p className="mt-2 text-sm text-foreground">{R.ALERT.body}</p>
        <Sources items={[R.ALERT.source]} />
      </aside>

      <section>
        <h2 className={H2}>How it works</h2>
        <Stepper steps={R.PROCESS} />
      </section>

      <section id="responsibilities" className="scroll-mt-24">
        <h2 className={H2}>Who prepares what</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          This list is for the husband, wife or child of someone living in Bosnia and Herzegovina.
          Families of BiH citizens have their own official checklists, linked below.
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Column
            title="Sponsor (in Bosnia)"
            sub="Citizen or qualifying resident"
            items={R.SPONSOR}
          />
          <Column
            title="Applicant (Nepal side)"
            sub="Partner or child applying to join"
            items={R.APPLICANT}
          />
        </div>
        <Sources items={R.SOURCES} />
      </section>

      <section id="legalization" className="scroll-mt-24">
        <h2 className={H2}>Legalization and attestation flow</h2>
        <div className="max-w-2xl">
          <Stepper steps={R.CIVIL_STEPS} />
        </div>
        <Sources items={R.CIVIL_SOURCE} />
      </section>

      <section id="income" className="scroll-mt-24">
        <h2 className={H2}>Money to plan for</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          The sponsor shows money, a home and health insurance for the family. Check each fee before
          you pay.
        </p>
        <dl className="mt-4 max-w-2xl divide-y divide-border rounded-2xl border border-border bg-card">
          {R.INCOME.map(([k, v]) => (
            <div key={k} className="grid gap-1 p-4 sm:grid-cols-[16rem_1fr]">
              <dt className="text-sm font-semibold text-foreground">{k}</dt>
              <dd className="text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <Sources items={R.INCOME_SOURCE} />
      </section>

      <section id="visit" className="scroll-mt-24">
        <h2 className={H2}>While you wait: a family visit</h2>
        <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {R.VISIT.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <Sources items={R.VISIT_SOURCE} />
      </section>

      <section id="forms" className="scroll-mt-24">
        <h2 className={H2}>Forms and checklists</h2>
        <h3 className="mt-5 text-base font-bold text-foreground">
          Official Bosnian forms and pages
        </h3>
        <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-sm">
          {R.OFFICIAL_FORMS.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noreferrer" className={LINK}>
                {f.label}
              </a>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-base font-bold text-foreground">Our tick list</h3>
        <FormsList forms={formsFor("bosnia-and-herzegovina")} country="Bosnia and Herzegovina" />
      </section>

      <section className="rounded-2xl border border-border bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-foreground">Verify before submission</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {R.VERIFY.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Last checked {R.CHECKED}. Apostille Sewa is not affiliated with any ministry or embassy,
          and cannot promise a visa or permit decision.
        </p>
      </section>

      <PostLinks
        title="Bosnia and Herzegovina guides"
        posts={relatedPostsFor(getCountry("bosnia-and-herzegovina")!, 20).filter(
          (p) => !p.slug.includes("family-reunification") || p.slug.startsWith("bosnia-family-"),
        )}
      />
    </div>
  );
}
