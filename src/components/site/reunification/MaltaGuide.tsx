import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { formsFor } from "@/data/reunificationForms";
import * as M from "@/data/reunificationMalta";
import { FormsList, Stepper } from "./Parts";

const H2 = "text-2xl font-bold tracking-tight text-foreground";
const LINK = "text-primary underline";

export function MaltaGuide() {
  const [track, setTrack] = useState<M.Track["id"]>("non-eu");

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <aside className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
          <AlertTriangle className="h-4 w-4 text-primary" /> {M.FEE_ALERT.title}
        </h2>
        <p className="mt-2 text-sm text-foreground">{M.FEE_ALERT.body}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Source:{" "}
          <a href={M.FEE_ALERT.source.url} target="_blank" rel="noreferrer" className={LINK}>
            {M.FEE_ALERT.source.label}
          </a>
          . Last checked {M.CHECKED}.
        </p>
      </aside>

      <section>
        <h2 className={H2}>How it works</h2>
        <Stepper steps={M.PROCESS} />
      </section>

      <section id="guides" className="scroll-mt-24">
        <h2 className={H2}>Step-by-step guides</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {M.SERIES.map((p, i) => (
            <li key={p.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="block h-full rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground hover:bg-muted"
              >
                Part {i + 1}: {p.title}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="responsibilities" className="scroll-mt-24">
        <h2 className={H2}>Who prepares what</h2>
        <div
          className="mt-4 flex flex-col gap-2 sm:flex-row"
          role="group"
          aria-label="Type of sponsor"
        >
          {M.TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={track === t.id}
              onClick={() => setTrack(t.id)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                track === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>
        {M.TRACKS.map((t) => (
          <div key={t.id} hidden={track !== t.id}>
            <p className="mt-4 max-w-3xl text-sm text-muted-foreground">{t.intro}</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Column
                title="Sponsor (in Malta)"
                sub={t.id === "eu" ? "EU, EEA or Swiss citizen" : "Husband or wife living in Malta"}
                items={t.sponsor}
              />
              <Column
                title="Applicant (Nepal side)"
                sub="Family member applying to join"
                items={t.applicant}
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Sources:{" "}
              {t.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " · "}
                  <a href={s.url} target="_blank" rel="noreferrer" className={LINK}>
                    {s.label}
                  </a>
                </span>
              ))}
              . Last checked {M.CHECKED}.
            </p>
          </div>
        ))}
        {track === "non-eu" && (
          <p className="mt-4 text-sm text-muted-foreground">
            Not eligible yet? Identità's separate{" "}
            <a href={M.LINKS.policy.url} target="_blank" rel="noreferrer" className={LINK}>
              Family Members Policy
            </a>{" "}
            has different conditions.
          </p>
        )}
      </section>

      <section id="legalization" className="scroll-mt-24">
        <h2 className={H2}>Legalization and attestation flows</h2>
        <div className="mt-5 grid items-start gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant">
            <h3 className="text-lg font-bold text-foreground">Civil and legal documents</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Marriage, birth and relationship papers.
            </p>
            <Stepper steps={M.CIVIL_STEPS} />
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant">
            <h3 className="text-lg font-bold text-foreground">Academic documents</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Not on the family reunification checklist. Prepare these only if an office, employer
              or school asks.
            </p>
            <dl className="mt-4 space-y-1 rounded-lg bg-muted p-3 text-sm">
              {M.ACADEMIC_ISSUERS.map((a) => (
                <div key={a.level} className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-foreground">{a.level}:</dt>
                  <dd className="text-muted-foreground">{a.body}</dd>
                </div>
              ))}
            </dl>
            <Stepper steps={M.ACADEMIC_STEPS} />
            <p className="mt-5 rounded-lg border border-border p-3 text-sm text-foreground">
              {M.CBSE_NOTE}
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {M.TRANSLATION_NOTE} See the{" "}
          <a href={M.LINKS.docs.url} target="_blank" rel="noreferrer" className={LINK}>
            {M.LINKS.docs.label}
          </a>
          .
        </p>
      </section>

      <section id="forms" className="scroll-mt-24">
        <h2 className={H2}>Forms and checklists</h2>
        <FormsList forms={formsFor("malta")} />
      </section>

      <section className="rounded-2xl border border-border bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-foreground">Verify before submission</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {M.VERIFY.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Last checked {M.CHECKED}. Apostille Sewa is not affiliated with Identità, VFS Global or
          any embassy, and cannot promise a visa or permit decision.
        </p>
      </section>
    </div>
  );
}

function Column({ title, sub, items }: { title: string; sub: string; items: M.Item[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant">
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{sub}</p>
      <ul className="mt-4 space-y-4">
        {items.map((i) => (
          <li key={i.text} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{i.text}</p>
              {i.detail && <p className="mt-0.5 text-sm text-muted-foreground">{i.detail}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
