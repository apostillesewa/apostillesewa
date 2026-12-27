import { AlertTriangle } from "lucide-react";
import { PostLinks } from "@/components/site/Shared";
import { formsFor } from "@/data/reunificationForms";
import * as R from "@/data/reunificationRomania";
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

export function RomaniaGuide() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <aside className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
          <AlertTriangle className="h-4 w-4 text-primary" /> {R.FEE_ALERT.title}
        </h2>
        <p className="mt-2 text-sm text-foreground">{R.FEE_ALERT.body}</p>
        <Sources items={[R.FEE_ALERT.source]} />
      </aside>

      <section>
        <h2 className={H2}>How it works</h2>
        <Stepper steps={R.PROCESS} />
      </section>

      <section id="responsibilities" className="scroll-mt-24">
        <h2 className={H2}>Who prepares what</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Column
            title="Sponsor (in Romania)"
            sub="Family member living in Romania"
            items={R.SPONSOR}
          />
          <Column
            title="Applicant (Nepal side)"
            sub="Family member applying to join"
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
      </section>

      <section id="payment" className="scroll-mt-24">
        <h2 className={H2}>Paying the consular fee in New Delhi</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          Confirm the amount first, then compare these details with the Embassy's own page before
          you transfer.
        </p>
        <dl className="mt-4 max-w-2xl divide-y divide-border rounded-2xl border border-border bg-card">
          {R.PAYMENT.map(([k, v]) => (
            <div key={k} className="grid gap-1 p-4 sm:grid-cols-[12rem_1fr]">
              <dt className="text-sm font-semibold text-foreground">{k}</dt>
              <dd className="break-words text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <Sources items={R.PAY_SOURCES} />
      </section>

      <section id="forms" className="scroll-mt-24">
        <h2 className={H2}>Forms and checklists</h2>
        <FormsList forms={formsFor("romania")} country="Romania" />
      </section>

      <section className="rounded-2xl border border-border bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-foreground">Verify before submission</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {R.VERIFY.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Last checked {R.CHECKED}. Apostille Sewa is not affiliated with IGI or any embassy, and
          cannot promise a visa or permit decision.
        </p>
      </section>

      <PostLinks title="Romania guides" posts={relatedPostsFor(getCountry("romania")!, 20)} />
    </div>
  );
}
