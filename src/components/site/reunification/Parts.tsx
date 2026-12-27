import { CheckCircle2, Download, FileText } from "lucide-react";
import { FORMS_DISCLAIMER, type ReunificationForm } from "@/data/reunificationForms";

export function StatusBadge({
  hasGuide,
  intakeStatus,
}: {
  hasGuide: boolean;
  intakeStatus: string;
}) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold leading-snug ${
        hasGuide ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
      }`}
    >
      {hasGuide ? "Full guide available" : intakeStatus}
    </span>
  );
}

/** Vertical numbered timeline. */
export function Stepper({ steps }: { steps: { step: string; detail: string }[] }) {
  return (
    <ol className="mt-5">
      {steps.map((s, i) => (
        <li key={s.step} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute left-[1.0625rem] top-9 bottom-0 w-px bg-border" />
          )}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {i + 1}
          </span>
          <div className="min-w-0 pt-1">
            <h4 className="text-sm font-semibold text-foreground">{s.step}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FormsList({
  forms,
  country = "Malta",
}: {
  forms: ReunificationForm[];
  country?: string;
}) {
  return (
    <>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {forms.map((f) => (
          <li
            key={f.id}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-elegant"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-4 w-4" />
            </span>
            <h3 className="mt-3 text-base font-semibold text-foreground">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.description}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {country} · {f.issuer}
              <br />
              {f.edition} · added {f.updated}
            </p>
            <div className="mt-auto space-y-2 pt-4">
              {f.files?.map((file) => (
                <a
                  key={file.path}
                  href={file.path}
                  download
                  className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold text-primary hover:bg-muted"
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="h-4 w-4" /> {file.format}
                  </span>
                  <span className="text-[11px] font-normal text-muted-foreground">
                    {file.note} · {file.sizeKB} KB
                  </span>
                </a>
              )) ?? <p className="text-sm font-semibold text-muted-foreground">Coming soon</p>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">{FORMS_DISCLAIMER}</p>
    </>
  );
}

export function Column({
  title,
  sub,
  items,
}: {
  title: string;
  sub: string;
  items: { text: string; detail?: string }[];
}) {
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
