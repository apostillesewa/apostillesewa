import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { WhatsAppButton } from "@/components/site/Shared";
import { DESTINATIONS, HUB_PATH } from "@/data/reunificationDestinations";
import { GUIDE_DATA, type GuideData } from "@/data/eligibilityGuides";
import {
  RELATIONS,
  assess,
  showsLists,
  sponsorChoices,
  type Choice,
  type Verdict,
} from "@/lib/eligibility";
import { CHECK_SLUGS, type CheckSlug } from "@/lib/score";
import { breadcrumbs, pageMeta, pageTitle } from "@/lib/seo";

const PATH = `${HUB_PATH}/check`;
const MESSAGE = "Hi Apostille Sewa, can my family join me? Country: ___ Sponsor's permit: ___";
const COUNTRIES = DESTINATIONS.filter((d) => d.hasGuide).sort((a, b) =>
  a.name.localeCompare(b.name),
);
const POPULAR = ["denmark", "japan", "portugal", "malaysia"];

const RESULT: Record<Verdict, { title: string; ne: string; box: string }> = {
  yes: {
    title: "A route exists, if you meet the conditions",
    ne: "बाटो छ, सर्त पूरा भए",
    box: "border-emerald-600/40 bg-emerald-600/10",
  },
  no: {
    title: "Usually not possible",
    ne: "सामान्यतया मिल्दैन",
    box: "border-red-600/40 bg-red-600/10",
  },
  check: {
    title: "Check first",
    ne: "पहिले जाँच गर्नुहोस्",
    box: "border-amber-600/40 bg-amber-500/10",
  },
};

export const Route = createFileRoute("/family-reunification/check")({
  validateSearch: (s: Record<string, unknown>): { country?: string } =>
    typeof s.country === "string" ? { country: s.country } : {},
  head: () => ({
    ...pageMeta(
      pageTitle("Can My Family Join Me Abroad?"),
      "Pick the country and your permit to see whether your husband, wife or child can join you from Nepal, and which documents to prepare.",
      PATH,
    ),
    scripts: [
      breadcrumbs([
        ["Home", "/"],
        ["Family Reunification", HUB_PATH],
        ["Can my family join me?", PATH],
      ]),
    ],
  }),
  component: CheckPage,
});

function Question({
  n,
  title,
  ne,
  choices,
  value,
  onPick,
}: {
  n: number;
  title: string;
  ne: string;
  choices: Choice[];
  value: string;
  onPick: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-base font-bold text-foreground">
        {n}. {title}{" "}
        <span className="block text-sm font-normal text-muted-foreground" lang="ne">
          {ne}
        </span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {choices.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={value === c.id}
            onClick={() => onPick(c.id)}
            className={`min-h-11 rounded-xl border px-4 py-2 text-left text-sm font-semibold ${
              value === c.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function List({ title, items }: { title: string; items: { text: string; detail?: string }[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.text}>
            <span className="font-semibold text-foreground">{i.text}</span>
            {i.detail && <span className="block text-muted-foreground">{i.detail}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CheckPage() {
  const search = Route.useSearch();
  const [country, setCountry] = useState(
    COUNTRIES.some((c) => c.slug === search.country) ? search.country! : "",
  );
  const [sponsor, setSponsor] = useState("");
  const [relation, setRelation] = useState("");
  const [guide, setGuide] = useState<{ slug: string; data: GuideData } | null>(null);

  useEffect(() => {
    let current = true;
    GUIDE_DATA[country]?.().then((data) => current && setGuide({ slug: country, data }));
    return () => {
      current = false;
    };
  }, [country]);

  const d = COUNTRIES.find((c) => c.slug === country);
  const answer = d && sponsor && relation ? assess(d.slug, sponsor, relation) : null;
  const data = guide && guide.slug === country ? guide.data : null;
  const sponsorLabel = sponsorChoices(country).find((c) => c.id === sponsor)?.label;
  const relationLabel = RELATIONS.find((r) => r.id === relation)?.label;
  const message = answer
    ? `Hi Apostille Sewa, please check my family case.\nCountry: ${d!.name}\nSponsor: ${sponsorLabel}\nWho is joining: ${relationLabel}\nResult shown: ${RESULT[answer.verdict].title}`
    : MESSAGE;

  function pickCountry(slug: string) {
    setCountry(slug);
    setSponsor("");
  }

  return (
    <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main>
        <section className="border-b border-border bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
            <Link
              to="/family-reunification"
              className="text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              ← All family reunification destinations
            </Link>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Can my family join me?
            </h1>
            <p className="mt-2 text-lg text-foreground" lang="ne">
              मेरो परिवार मसँग आउन सक्छ?
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Answer three questions. This is a first check from our country guides, not a decision.
              Only the authorities decide. Nothing you tap is saved.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6">
          {(!country || CHECK_SLUGS.includes(country as CheckSlug)) && (
            <Link
              to="/family-reunification/score"
              search={country ? { country: country as CheckSlug } : {}}
              className="block rounded-2xl border border-primary/40 bg-primary/5 p-4 text-sm font-semibold text-primary"
            >
              New: see your eligibility score, with a document list →
            </Link>
          )}
          <div>
            <label htmlFor="country" className="text-base font-bold text-foreground">
              1. Which country?{" "}
              <span className="block text-sm font-normal text-muted-foreground" lang="ne">
                कुन देश?
              </span>
            </label>
            <select
              id="country"
              value={country}
              onChange={(e) => pickCountry(e.target.value)}
              className="mt-3 h-12 w-full max-w-sm rounded-xl border border-border bg-card px-3 text-base text-foreground"
            >
              <option value="">Choose a country</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="mt-3 flex flex-wrap gap-2">
              {POPULAR.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => pickCountry(slug)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                >
                  {COUNTRIES.find((c) => c.slug === slug)?.name}
                </button>
              ))}
            </div>
          </div>

          {d && (
            <Question
              n={2}
              title="Who is already there?"
              ne="त्यहाँ हुनुहुने व्यक्तिसँग कुन अनुमति छ?"
              choices={sponsorChoices(d.slug)}
              value={sponsor}
              onPick={setSponsor}
            />
          )}
          {d && sponsor && (
            <Question
              n={3}
              title="Who wants to join?"
              ne="को जान चाहनुहुन्छ?"
              choices={RELATIONS}
              value={relation}
              onPick={setRelation}
            />
          )}

          <div aria-live="polite">
            {answer && d && (
              <div className="space-y-5">
                <div className={`rounded-2xl border p-5 ${RESULT[answer.verdict].box}`}>
                  <h2 className="text-xl font-bold text-foreground">
                    {RESULT[answer.verdict].title}
                  </h2>
                  <p className="text-sm text-muted-foreground" lang="ne">
                    {RESULT[answer.verdict].ne}
                  </p>
                  <p className="mt-2 text-sm text-foreground">{answer.reason}</p>
                </div>

                {data?.ALERT && (
                  <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                    <h3 className="text-sm font-bold text-foreground">
                      Also know for {d.name}: {data.ALERT.title}
                    </h3>
                    <p className="mt-2 text-sm text-foreground">{data.ALERT.body}</p>
                  </div>
                )}

                {answer.verdict !== "no" &&
                  showsLists(d.slug, sponsor, relation) &&
                  data?.SPONSOR &&
                  data.APPLICANT && (
                    <div className="grid gap-4 md:grid-cols-2">
                      <List title="The sponsor usually shows" items={data.SPONSOR} />
                      <List title="You usually prepare" items={data.APPLICANT} />
                    </div>
                  )}

                <p className="text-sm text-muted-foreground">
                  {data ? `Guide last checked ${data.CHECKED}. ` : ""}
                  <Link
                    to="/family-reunification/$country"
                    params={{ country: d.slug }}
                    className="font-semibold text-primary underline"
                  >
                    Read the full {d.name} guide with sources
                  </Link>
                </p>
                <WhatsAppButton
                  message={message}
                  page={`check:${d.slug}`}
                  service="family-reunification"
                  label="Ask us to check my case"
                />
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp waMessage={message} />
      <MobileTabBar waMessage={message} />
    </div>
  );
}
