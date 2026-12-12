import { useId, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import { NRN_SERVICES, RESIDENCE_COUNTRIES } from "@/lib/nrn-config";
import { submitInquiry } from "@/lib/inquiries.functions";
import { trackWhatsAppClick } from "@/lib/whatsapp-track";

type Fields = {
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  service: string;
  description: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", whatsapp: "", country: "", service: "", description: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  const digits = f.whatsapp.replace(/[^\d]/g, "");
  if (!/^\+/.test(f.whatsapp.trim()) || digits.length < 8 || digits.length > 15)
    e.whatsapp = "Include your country code, e.g. +1 555 123 4567.";
  if (!f.country) e.country = "Please choose your country of residence.";
  if (!f.service) e.service = "Please choose a service.";
  if (f.description.trim().length < 10) e.description = "Please add a short description (at least 10 characters).";
  return e;
}

function buildMessage(f: Fields) {
  return [
    "Hi Apostille Sewa, new NRN Desk request via website.",
    "",
    `• Name: ${f.name.trim()}`,
    `• Email: ${f.email.trim()}`,
    `• WhatsApp: ${f.whatsapp.trim()}`,
    `• Country of residence: ${f.country}`,
    `• Service: ${f.service}`,
    `• Details: ${f.description.trim()}`,
  ].join("\n");
}

export function NrnIntakeForm({ defaultService = "" }: { defaultService?: string }) {
  const uid = useId();
  const [f, setF] = useState<Fields>({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const msg = buildMessage(f);
    // Open WhatsApp synchronously so pop-up blockers allow it.
    trackWhatsAppClick("nrn-desk", `intake-form:${f.service}`);
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    // Also log the lead in the existing inquiries backend (admin dashboard).
    submitInquiry({
      data: {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.whatsapp.trim(),
        country: f.country,
        message: `[NRN Desk — ${f.service}] ${f.description.trim()}`.slice(0, 2000),
        source: "nrn-desk",
      },
    }).catch(() => {
      /* WhatsApp already opened — nothing else to do */
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-10 text-center shadow-card">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="h-8 w-8" strokeWidth={2.4} aria-hidden />
        </div>
        <h3 className="text-lg font-bold text-foreground">Request ready on WhatsApp</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          We've opened WhatsApp with your details filled in — just press send. If it didn't open, use the button below.
        </p>
        <a
          href={buildWhatsAppUrl(buildMessage(f))}
          target="_blank"
          rel="noreferrer"
          data-cta="whatsapp"
          data-cta-page="nrn-desk"
          data-cta-service={`intake-form-retry:${f.service}`}
          onClick={() => trackWhatsAppClick("nrn-desk", `intake-form-retry:${f.service}`)}
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-success px-5 py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Open WhatsApp
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
        >
          Edit my details
        </button>
      </div>
    );
  }

  const input =
    "w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/15";
  const cls = (k: keyof Fields) => `${input} ${errors[k] ? "border-destructive" : "border-input"}`;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Tell us what you need done in Nepal</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Submitting opens WhatsApp with your details pre-filled. A coordinator replies with a checklist and a fixed quote.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Full name" error={errors.name}>
          <input id={`${uid}-name`} type="text" autoComplete="name" maxLength={120} value={f.name} onChange={set("name")} className={cls("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
        </Field>
        <Field id={`${uid}-email`} label="Email" error={errors.email}>
          <input id={`${uid}-email`} type="email" autoComplete="email" maxLength={255} value={f.email} onChange={set("email")} className={cls("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} />
        </Field>
        <Field id={`${uid}-whatsapp`} label="WhatsApp number (with country code)" error={errors.whatsapp}>
          <input id={`${uid}-whatsapp`} type="tel" autoComplete="tel" inputMode="tel" maxLength={22} placeholder="+1 555 123 4567" value={f.whatsapp} onChange={set("whatsapp")} className={cls("whatsapp")} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? `${uid}-whatsapp-err` : undefined} />
        </Field>
        <Field id={`${uid}-country`} label="Country of residence" error={errors.country}>
          <div className="relative">
            <select id={`${uid}-country`} value={f.country} onChange={set("country")} className={`${cls("country")} appearance-none pr-9`} aria-invalid={!!errors.country} aria-describedby={errors.country ? `${uid}-country-err` : undefined}>
              <option value="">Select country…</option>
              {RESIDENCE_COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </Field>
      </div>

      <Field id={`${uid}-service`} label="Service" error={errors.service}>
        <div className="relative">
          <select id={`${uid}-service`} value={f.service} onChange={set("service")} className={`${cls("service")} appearance-none pr-9`} aria-invalid={!!errors.service} aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
            <option value="">Select a service…</option>
            {NRN_SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </Field>

      <Field id={`${uid}-description`} label="Short description" error={errors.description}>
        <textarea id={`${uid}-description`} rows={4} maxLength={1500} placeholder="e.g. I need to sell a plot in Bhaktapur in my name; my brother is in Nepal." value={f.description} onChange={set("description")} className={cls("description")} aria-invalid={!!errors.description} aria-describedby={errors.description ? `${uid}-description-err` : undefined} />
      </Field>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-success py-3 text-sm font-semibold text-success-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:bg-success/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-4 w-4" aria-hidden /> Send request via WhatsApp <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      <p className="text-center text-[11px] text-muted-foreground">We never share your information. Reviewed by a human coordinator.</p>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
