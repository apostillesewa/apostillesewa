import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { Flag } from "@/components/site/Flag";
import { Scene } from "@/components/site/score/Scene";
import { ShareCheck } from "@/components/site/score/ShareCheck";
import { DESTINATIONS, HUB_PATH } from "@/data/reunificationDestinations";
import { CHECKS, CHECK_SLUGS, type CheckSlug } from "@/lib/score";
import type { Answers, Result } from "@/lib/score/common";
import { submitScore } from "@/lib/score.functions";
import { track } from "@/lib/analytics";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const PATH = `${HUB_PATH}/score`;
const FIELD = "rounded-xl border border-border bg-card px-3 py-3 text-base text-foreground";
const INPUT = `w-full ${FIELD}`;
const BUTTON = "min-h-11 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground disabled:opacity-50";
const CODES = [
  ["+977", "Nepal"], ["+370", "Lithuania"], ["+91", "India"], ["+880", "Bangladesh"], ["+94", "Sri Lanka"], ["+92", "Pakistan"],
  ["+63", "Philippines"], ["+234", "Nigeria"], ["+971", "UAE"], ["+974", "Qatar"], ["+966", "Saudi Arabia"], ["+965", "Kuwait"], ["+968", "Oman"], ["+973", "Bahrain"],
];
const NEXT = ["austria", "belgium", "sweden"];

export const Route = createFileRoute("/family-reunification/score")({
  validateSearch: (s: Record<string, unknown>): { country?: CheckSlug } =>
    CHECK_SLUGS.includes(s.country as CheckSlug) ? { country: s.country as CheckSlug } : {},
  head: () => ({
    ...pageMeta(
      pageTitle("Family Eligibility Check: Can They Join You?"),
      "Free check for non-EU families: answer simple questions and see which conditions you meet to bring your family to Denmark, France, Germany, Italy and more.",
      PATH,
    ),
    scripts: [breadcrumbs([["Home", "/"], ["Family Reunification", HUB_PATH], ["Eligibility check", PATH]])],
  }),
  component: ScorePage,
});

function ScorePage() {
  const [country, setCountry] = useState<CheckSlug | undefined>(Route.useSearch().country);
  const started = !!country;
  const check = CHECKS[country ?? "lithuania"];
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<Result | null>(null);

  const questions = check.visibleQuestions(answers);
  const q = questions[step];
  const finished = started && !q;

  function answer(id: string, value: string) {
    // Drop later answers so that a changed answer cannot leave old ones behind.
    const keep = new Set(questions.slice(0, step).map((x) => x.id));
    const next = { ...Object.fromEntries(Object.entries(answers).filter(([k]) => keep.has(k))), [id]: value };
    setAnswers(next);
    setStep(step + 1);
    if (id === "nationality" && value === "eu") setResult(check.assess(next));
  }

  const restart = () => {
    setAnswers({});
    setStep(0);
    setResult(null);
    setCountry(undefined);
  };

  const progress = result ? (result.total ? result.met / result.total : 0) : started ? (step / questions.length) * 0.75 : 0;

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">How close is your family to joining you?</h1>
        <p className="mt-1 text-foreground" lang="ne">तपाईंको परिवार सँगै बस्न कति नजिक छ?</p>
        <div className="mt-4">
          <Scene progress={progress} celebrate={result?.verdict === "ready"} />
        </div>

        {!started && (
          <section className="mt-6">
            <h2 className="text-lg font-bold text-foreground">Choose the country</h2>
            {CHECK_SLUGS.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => { setCountry(slug); track("eligibility_start", { country: slug }); }}
                className="mt-3 flex w-full items-center gap-4 rounded-2xl border-2 border-primary bg-card p-4 text-left"
              >
                <span className="flex h-10 w-14 overflow-hidden rounded-md border border-border"><Flag code={CHECKS[slug].flag} title={CHECKS[slug].name} /></span>
                <span>
                  <span className="block font-bold text-foreground">{CHECKS[slug].name}</span>
                  <span className="text-sm text-muted-foreground">About 2 minutes. Start now →</span>
                </span>
              </button>
            ))}
            <p className="mt-5 text-sm font-semibold text-foreground">More countries are coming. Read their guides now:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DESTINATIONS.filter((d) => NEXT.includes(d.slug)).map((d) => (
                <Link key={d.slug} to="/family-reunification/$country" params={{ country: d.slug }} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground">
                  <span className="flex h-4 w-6 overflow-hidden rounded-sm"><Flag code={d.code} title={d.name} /></span>
                  {d.name}
                </Link>
              ))}
            </div>
            <p className="mt-3 text-sm">
              <Link to="/family-reunification/check" className="font-semibold text-primary underline">
                Another country? Answer 3 quick questions
              </Link>
            </p>
            <p className="mt-5 text-xs text-muted-foreground">Free. You give your WhatsApp number and email to see your final result.</p>
          </section>
        )}

        {started && q && !result && (
          <section key={q.id} className="mt-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(step / questions.length) * 100}%` }} />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Question {step + 1} of {questions.length}</p>
            <h2 className="mt-1 text-xl font-bold text-foreground">{q.title}</h2>
            <p className="text-sm text-muted-foreground" lang="ne">{q.ne}</p>
            {check.helpFor(q, answers) && <p className="mt-2 text-sm text-foreground">{check.helpFor(q, answers)}</p>}
            {q.options ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.options.map((o) => (
                  <button key={o.id} type="button" onClick={() => answer(q.id, o.id)} className="min-h-12 rounded-xl border border-border bg-card px-4 py-2 text-left text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary">
                    {o.label}
                  </button>
                ))}
              </div>
            ) : (
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = String(new FormData(e.currentTarget).get("v") ?? "").trim();
                  if (v) answer(q.id, v);
                }}
              >
                <input name="v" className={INPUT} maxLength={60} required aria-label={q.title} placeholder="Type the country" />
                <button className={BUTTON}>Next</button>
              </form>
            )}
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="mt-4 text-sm font-semibold text-muted-foreground underline">← Back</button>
            )}
          </section>
        )}

        {finished && country && !result && (
          <LeadGate country={country} answers={answers} onBack={() => setStep(step - 1)} onDone={() => { setResult(check.assess(answers)); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        )}

        {result && country && <ResultView country={country} result={result} onRestart={restart} />}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileTabBar />
    </div>
  );
}

function LeadGate({ country, answers, onBack, onDone }: { country: CheckSlug; answers: Answers; onBack: () => void; onDone: () => void }) {
  const send = useServerFn(submitScore);
  const [f, setF] = useState({ name: "", code: "+977", other: "", number: "", email: "", website: "" });
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [problem, setProblem] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  return (
    <form
      className="mt-6 space-y-3 animate-in fade-in zoom-in-95 duration-500"
      onSubmit={async (e) => {
        e.preventDefault();
        const code = f.code === "other" ? `+${f.other.replace(/\D/g, "")}` : f.code;
        const number = f.number.replace(/\D/g, "").replace(/^0+/, "");
        if (!/^\+[1-9]\d{0,3}$/.test(code) || number.length < 6 || number.length > 14) {
          setProblem("Check your country code and WhatsApp number.");
          return;
        }
        setProblem("");
        setState("sending");
        try {
          await send({ data: { country, name: f.name.trim(), email: f.email.trim(), phone: `${code} ${number}`, answers, consent: true, website: f.website } });
          track("generate_lead", { source: "eligibility", country });
          onDone();
        } catch {
          setState("error");
        }
      }}
    >
      <h2 className="text-xl font-bold text-foreground">🎉 Your result is ready</h2>
      <p className="text-sm text-muted-foreground">Tell us where to reach you to see it.</p>
      <input className={INPUT} placeholder="Your name (optional)" aria-label="Your name" maxLength={100} value={f.name} onChange={set("name")} />
      <div className="flex gap-2">
        <select className={`${FIELD} w-32 shrink-0`} aria-label="Country code" value={f.code} onChange={set("code")}>
          {CODES.map(([c, n]) => <option key={c} value={c}>{c} {n}</option>)}
          <option value="other">Other</option>
        </select>
        {f.code === "other" && <input className={`${FIELD} w-20 shrink-0`} inputMode="tel" placeholder="+49" aria-label="Other country code" required value={f.other} onChange={set("other")} />}
        <input className={`${FIELD} min-w-0 flex-1`} type="tel" placeholder="WhatsApp number" aria-label="WhatsApp number" required value={f.number} onChange={set("number")} />
      </div>
      <input className={INPUT} type="email" placeholder="Email address" aria-label="Email address" required value={f.email} onChange={set("email")} />
      <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} />
      <label className="flex gap-2 text-sm text-foreground">
        <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>
          Apostille Sewa may save my answers and contact me on WhatsApp or email about my family case.{" "}
          <Link to="/privacy" className="underline">Privacy policy</Link>
        </span>
      </label>
      {problem && <p className="text-sm text-red-600">{problem}</p>}
      {state === "error" && <p className="text-sm text-red-600">Could not send. Please try again.</p>}
      <button className={`${BUTTON} w-full`} disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Show my result"}</button>
      <button type="button" onClick={onBack} className="text-sm font-semibold text-muted-foreground underline">← Back</button>
    </form>
  );
}

const MARK = { met: ["✓", "border-emerald-600/40 bg-emerald-600/10"], unmet: ["✕", "border-red-600/40 bg-red-600/10"], check: ["?", "border-amber-600/40 bg-amber-500/10"] } as const;

function ResultView({ country, result, onRestart }: { country: CheckSlug; result: Result; onRestart: () => void }) {
  return (
    <section className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500" aria-live="polite">
      {result.total > 0 && <p className="text-4xl font-extrabold text-primary">{result.met} <span className="text-lg text-foreground">of {result.total} conditions met</span></p>}
      <h2 className="text-xl font-bold text-foreground">{result.title}</h2>
      <p className="text-sm text-foreground">{result.summary}</p>
      <ul className="space-y-2">
        {result.conditions.map((c) => (
          <li key={c.label} className={`rounded-xl border p-3 text-sm text-foreground ${MARK[c.state][1]}`}>
            <strong>{MARK[c.state][0]} {c.label}</strong>
            <span className="block">{c.note}</span>
          </li>
        ))}
      </ul>
      {result.documents.length > 0 && result.verdict !== "no" && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <h3 className="font-bold text-foreground">Prepare these</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-foreground">{result.documents.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      )}
      {result.verdict !== "eu" && (
        <WhatsAppButton message={`Hi Apostille Sewa, I did the ${CHECKS[country].name} family check: ${result.met} of ${result.total} conditions met. Please help me.`} page={PATH} service="family-reunification" label="Get help on WhatsApp" />
      )}
      <ShareCheck country={country} />
      <p className="text-xs text-muted-foreground">
        A first check, not a decision or legal advice. Rules last checked {CHECKS[country].checked}.{" "}
        <Link to="/family-reunification/$country" params={{ country }} className="underline">Read the {CHECKS[country].name} guide</Link>
      </p>
      <button type="button" onClick={onRestart} className="text-sm font-semibold text-muted-foreground underline">Check again</button>
    </section>
  );
}
