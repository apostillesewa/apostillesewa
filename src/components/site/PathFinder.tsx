import { useEffect, useState } from "react";
import type { CountryDocumentPage } from "@/data/countryDocuments";
import { ArrowRight, CheckCircle2, FileText, MapPin, X, MessageCircle, ClipboardList } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Flag } from "./Flag";
import { COUNTRIES, GENERAL_STEPS, type Country } from "@/lib/countries";

const DOC_TYPES = [
  "Academic Degree / Transcript",
  "Birth / Marriage Certificate",
  "Police Clearance Certificate (PCC)",
  "Commercial Invoice",
  "Degree from India",
];

// Extra papers often asked for, by purpose. The destination's checklist decides.
const PURPOSES: Record<string, string> = {
  Work: "Job offer or employment contract",
  Study: "Admission or offer letter",
  Family: "Proof of relationship",
  Business: "Company registration and authorization",
};
const OTHER = "Another country";

// Choices that have their own page per country, with more exact steps.
const PAGE_KINDS: Record<string, string> = {
  "Academic Degree / Transcript": "education-certificates",
  "Birth / Marriage Certificate": "civil-certificates",
  "Police Clearance Certificate (PCC)": "police-clearance-certificate",
};

const GROUPS = [
  { label: "Gulf", list: COUNTRIES.filter((c) => c.region === "Gulf") },
  { label: "Europe and UK", list: COUNTRIES.filter((c) => c.region !== "Gulf" && c.region !== "Asia and Pacific" && c.region !== "Latin America") },
  { label: "Latin America", list: COUNTRIES.filter((c) => c.region === "Latin America") },
  { label: "Asia and Pacific", list: COUNTRIES.filter((c) => c.region === "Asia and Pacific") },
];

const REQUIREMENTS: Record<string, string[]> = {
  "Academic Degree / Transcript": [
    "Original Degree / Transcript",
    "Tribhuvan University / Board verification letter",
    "Passport copy (photo page)",
  ],
  "Birth / Marriage Certificate": [
    "Original certificate from Ward office / DAO",
    "Citizenship copy of applicant",
    "Passport copy (photo page)",
  ],
  "Police Clearance Certificate (PCC)": [
    "Original police certificate from Nepal Police",
    "Citizenship copy",
    "Passport copy (photo page)",
  ],
  "Degree from India": [
    "Original Indian degree and mark sheets",
    "Passport copy (photo page)",
  ],
  "Commercial Invoice": [
    "Original invoice signed by authorised signatory",
    "Company registration (PAN / VAT) copy",
    "Chamber of Commerce endorsement",
  ],
};

import { WHATSAPP_NUMBER } from "@/lib/contact";

export function PathFinder() {
  const [doc, setDoc] = useState("");
  const [country, setCountry] = useState("");
  const [place, setPlace] = useState("");
  const [purpose, setPurpose] = useState("");
  const [open, setOpen] = useState(false);

  const valid = doc && country && place && purpose;
  const selectedCountry = COUNTRIES.find((c) => c.name === country);

  return (
    <>
      <div className="relative rounded-2xl border border-ink/10 bg-card p-4 pt-6 shadow-card sm:p-7">
        <div className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink sm:left-7 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          Path-Finder
        </div>

        <h3 className="text-lg font-semibold text-foreground">
          Steps and documents for your country
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Four quick choices.
        </p>

        <div className="mt-4 space-y-4 sm:mt-6 sm:space-y-5">
          <Field step={1} icon={<MapPin className="h-4 w-4" />} label="Where are you now?">
            <Choices name="Where are you now?" columns="grid-cols-2" options={["In Nepal", "Abroad"]} value={place} onChange={setPlace} />
          </Field>

          <Field step={2} icon={<FileText className="h-4 w-4" />} label="Your document">
            <select
              value={doc}
              onChange={(e) => setDoc(e.target.value)}
              className="w-full appearance-none h-12 rounded-xl border border-input bg-background px-3.5 text-base font-medium text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="">— Choose document —</option>
              {DOC_TYPES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </Field>

          <Field step={3} icon={<MapPin className="h-4 w-4" />} label="Destination country">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full appearance-none h-12 rounded-xl border border-input bg-background px-3.5 text-base font-medium text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="">— Choose country —</option>
              {GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.list.map((c) => (
                    <option key={c.slug}>{c.name}</option>
                  ))}
                </optgroup>
              ))}
              <option>{OTHER}</option>
            </select>
          </Field>

          <Field step={4} icon={<ClipboardList className="h-4 w-4" />} label="Why do you need it?">
            <Choices name="Why do you need it?" columns="grid-cols-4" options={Object.keys(PURPOSES)} value={purpose} onChange={setPurpose} />
          </Field>

          <div>
            <button
              disabled={!valid}
              onClick={() => setOpen(true)}
              className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-base font-bold text-primary-foreground shadow-elegant transition hover:bg-ink disabled:cursor-not-allowed disabled:bg-primary/10 disabled:text-primary disabled:shadow-none"
            >
              See Steps &amp; Documents
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="mt-1.5 h-4 text-center text-xs text-muted-foreground" aria-live="polite">
              {valid ? "" : `${[place, doc, country, purpose].filter(Boolean).length} of 4 chosen`}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold text-primary">
            <Link to="/services/$slug" params={{ slug: "mea-apostille-india" }} className="underline">I studied in India</Link>
            <Link to="/services/$slug" params={{ slug: "attestation-from-abroad" }} className="underline">I am abroad now</Link>
            <Link to="/services/$slug" params={{ slug: "commercial-document-legalization" }} className="underline">Company documents</Link>
          </div>
        </div>
      </div>

      {open && valid && (
        <EstimateModal doc={doc} country={selectedCountry} countryName={country} place={place} purpose={purpose} onClose={() => setOpen(false)} />
      )}
    </>
  );
}

function Field({
  step,
  icon,
  label,
  children,
}: {
  step: number;
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
          {step}
        </span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
          {icon}
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

function Choices({ name, columns, options, value, onChange }: { name: string; columns: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="group" aria-label={name} className={`grid gap-2 ${columns}`}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
          className={`min-h-12 rounded-xl border px-1.5 text-sm font-semibold transition ${value === o ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background text-ink hover:border-primary/50"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

function EstimateModal({
  doc,
  country,
  countryName,
  place,
  purpose,
  onClose,
}: {
  doc: string;
  country?: Country;
  countryName: string;
  place: string;
  purpose: string;
  onClose: () => void;
}) {
  const requirements = [...(REQUIREMENTS[doc] ?? []), PURPOSES[purpose]];
  const kind = PAGE_KINDS[doc];
  // undefined while loading, null when this country has no page for the document
  const [page, setPage] = useState<CountryDocumentPage | null | undefined>(
    kind && country ? undefined : null,
  );
  useEffect(() => {
    if (!kind || !country) return;
    // Loaded only when needed, so the homepage stays light.
    import("@/data/countryDocuments")
      .then((m) => setPage(m.getCountryDocumentPage(country.slug, kind) ?? null))
      .catch(() => setPage(null));
  }, [kind, country]);

  const steps =
    doc === "Degree from India"
      ? [
          "Confirm where you will use the degree",
          "Apostille Convention country: state or HRD attestation, then MEA apostille",
          "Other countries: normal attestation and the destination mission",
        ]
      : (page?.steps ?? country?.steps ?? GENERAL_STEPS).map((s) => s.step);
  if (place === "Abroad") steps.unshift("Confirm who can act for you in Nepal, and courier details");

  const message = encodeURIComponent(
    `Hi Apostille Sewa, I'd like the latest pricing & timeline for my legalization request.\n\n• Document: ${doc}\n• Destination: ${countryName}\n• I am: ${place}\n• Purpose: ${purpose}\n• Please share the current rate and next steps.`,
  );
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-h-[90vh] max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-8 shadow-card animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-md p-1.5 text-muted-foreground hover:bg-muted"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-9 w-12 items-center justify-center overflow-hidden rounded-md border border-border shadow-sm">
            {country ? <Flag code={country.code} title={country.name} /> : <MapPin className="h-4 w-4 text-primary" />}
          </span>
          <div>
            <h3 className="text-xl font-bold leading-tight text-foreground">
              Tailored Plan for{" "}
              <span className="text-primary">{countryName}</span>
            </h3>
            <p className="text-sm text-muted-foreground">{doc}</p>
          </div>
        </div>

        {page === undefined ? (
          <p className="mt-5 text-sm text-muted-foreground">Loading steps…</p>
        ) : (
          <ol className="mt-5 list-decimal space-y-1 pl-5 text-sm text-foreground">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        )}

        <div className="mt-5 rounded-xl border border-border bg-[var(--surface)] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/70">
            <ClipboardList className="h-3.5 w-3.5 text-primary" />
            Required Documents
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {requirements.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {doc === "Degree from India" && (
          <Link to="/services/$slug" params={{ slug: "mea-apostille-india" }} className="mt-4 block text-sm font-semibold text-primary underline">
            Read about Indian degrees and MEA apostille
          </Link>
        )}
        {page && (
          <Link
            to="/destinations/$country/$document"
            params={{ country: page.country, document: page.document }}
            className="mt-4 block text-sm font-semibold text-primary underline"
          >
            Read the full rules for this document
          </Link>
        )}
        {country && <Link
          to="/destinations/$country"
          params={{ country: country.slug }}
          className="mt-4 inline-block text-sm font-semibold text-primary underline"
        >
          Open the {country.name} page
        </Link>}

        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="group mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-success px-4 py-3.5 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92"
        >
          <MessageCircle className="h-4 w-4" />
          Get a quote on WhatsApp
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Your document and destination are filled in for you.
        </p>
      </div>
    </div>
  );
}
