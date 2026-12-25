import { Stamp, Landmark, Building2, Globe2, FileCheck2 } from "lucide-react";
import { PROOF } from "@/lib/company";

const logos = [
  { icon: Stamp, label: "Notary Public" },
  { icon: Landmark, label: "Ministry of Foreign Affairs (MOFA) Nepal" },
  { icon: Building2, label: "Dept. of Consular Services" },
  { icon: Globe2, label: "European Embassies" },
];

export function AuthorityStrip() {
  return (
    <section className="border-b border-border bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6">
        {PROOF.documentsProcessed && (
          <p className="mb-7 flex items-center justify-center gap-1.5 border-b border-border pb-6 text-sm font-bold text-ink">
            <FileCheck2 className="h-4 w-4 text-success" aria-hidden />
            {PROOF.documentsProcessed} documents processed
          </p>
        )}
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          We handle every stage of the legalization pipeline
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
          {logos.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-2 py-4 text-center text-ink"
            >
              <Icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
              <span className="text-xs font-semibold leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
