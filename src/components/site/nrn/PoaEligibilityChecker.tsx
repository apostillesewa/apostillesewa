import { useId, useState } from "react";
import { AlertTriangle, CheckCircle2, HelpCircle, ShieldQuestion } from "lucide-react";
import { WhatsAppCTA } from "./Shared";

type YesNo = "yes" | "no" | "";
const PURPOSES = ["Property / land", "Court case", "Divorce", "Banking", "Other"] as const;
type Purpose = (typeof PURPOSES)[number] | "";

type Result = {
  tone: "ok" | "warn" | "info";
  title: string;
  body: string;
};

function evaluate(passport: YesNo, foreign: YesNo): Result | null {
  if (!passport || !foreign) return null;
  if (foreign === "yes") {
    return {
      tone: "warn",
      title: "Foreign citizen of Nepali origin",
      body:
        "Embassy POA attestation has been restricted for foreign nationals since 2023 — talk to us about lawful alternatives.",
    };
  }
  if (passport === "yes") {
    return {
      tone: "ok",
      title: "Nepali citizen with a Nepali passport",
      body:
        "Can usually be attested at a Nepali embassy — we prepare the draft and checklist.",
    };
  }
  return {
    tone: "info",
    title: "Nepali citizen without a valid Nepali passport",
    body:
      "Embassies usually ask for your Nepali citizenship certificate and passport. Talk to us — we'll check what your embassy accepts and whether a passport renewal comes first.",
  };
}

export function PoaEligibilityChecker() {
  const id = useId();
  const [passport, setPassport] = useState<YesNo>("");
  const [foreign, setForeign] = useState<YesNo>("");
  const [purpose, setPurpose] = useState<Purpose>("");
  const result = evaluate(passport, foreign);

  const message = [
    "Hi Apostille Sewa, I used the Power of Attorney eligibility checker on your NRN Desk.",
    "",
    `• Nepali passport holder: ${passport || "—"}`,
    `• NRN card / foreign citizen: ${foreign || "—"}`,
    `• Purpose: ${purpose || "—"}`,
    result ? `• Checker result: ${result.title}` : "",
    "",
    "Please confirm my case and next steps.",
  ]
    .filter((l) => l !== "")
    .join("\n");

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ShieldQuestion className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-foreground">POA eligibility checker</h2>
          <p className="text-xs text-muted-foreground">3 quick questions · takes 20 seconds</p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <RadioQuestion
          name={`${id}-passport`}
          legend="1. Do you hold a valid Nepali passport?"
          value={passport}
          onChange={(v) => setPassport(v as YesNo)}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
        />
        <RadioQuestion
          name={`${id}-foreign`}
          legend="2. Do you hold an NRN card or foreign citizenship?"
          hint="NRN cards for foreign citizens of Nepali origin count as “yes”."
          value={foreign}
          onChange={(v) => setForeign(v as YesNo)}
          options={[
            { value: "yes", label: "Yes — foreign citizen / NRN card holder" },
            { value: "no", label: "No — Nepali citizen only" },
          ]}
        />
        <RadioQuestion
          name={`${id}-purpose`}
          legend="3. What is the POA for?"
          value={purpose}
          onChange={(v) => setPurpose(v as Purpose)}
          options={PURPOSES.map((p) => ({ value: p, label: p }))}
          columns
        />
      </div>

      <div aria-live="polite" className="mt-6">
        {result ? (
          <div
            className={`rounded-xl border p-4 ${
              result.tone === "ok"
                ? "border-success/30 bg-success/5"
                : result.tone === "warn"
                  ? "border-amber-500/40 bg-amber-50"
                  : "border-primary/25 bg-primary/5"
            }`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              {result.tone === "ok" ? (
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden />
              ) : result.tone === "warn" ? (
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden />
              ) : (
                <HelpCircle className="h-4 w-4 text-primary" aria-hidden />
              )}
              {result.title}
              {purpose && <span className="font-normal text-muted-foreground">· {purpose}</span>}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{result.body}</p>
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
            Answer questions 1 and 2 to see your result.
          </p>
        )}
        <p className="mt-3 text-xs font-medium text-muted-foreground">
          Rules change; we confirm your case before you pay.
        </p>
      </div>

      <WhatsAppCTA
        message={message}
        page="nrn-desk/power-of-attorney"
        service="power-of-attorney-checker"
        className="mt-5 w-full"
      >
        Send my answers on WhatsApp
      </WhatsAppCTA>
    </div>
  );
}

function RadioQuestion({
  name,
  legend,
  hint,
  value,
  onChange,
  options,
  columns = false,
}: {
  name: string;
  legend: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  columns?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-foreground">{legend}</legend>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      <div className={`mt-3 grid gap-2 ${columns ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary/40 ${
                checked ? "border-primary bg-primary/5 font-semibold text-foreground" : "border-border text-foreground hover:bg-muted"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="h-4 w-4 accent-[var(--primary)]"
              />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
