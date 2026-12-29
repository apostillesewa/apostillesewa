// "Can my family join me?" rules. They only repeat what the country guides already say.
// When a guide changes, update the matching line here.

export type Verdict = "yes" | "no" | "check";
export type Answer = { verdict: Verdict; reason: string };
export type Choice = { id: string; label: string };

export const RELATIONS: Choice[] = [
  { id: "spouse", label: "Husband or wife" },
  { id: "child", label: "Child" },
  { id: "partner", label: "Unmarried partner" },
  { id: "parent", label: "Parent" },
];

const BASE: Choice[] = [
  { id: "citizen", label: "Citizen of that country" },
  { id: "permanent", label: "Permanent resident" },
  { id: "work", label: "Work permit or work visa" },
  { id: "student", label: "Student" },
  { id: "unsure", label: "Something else, or not sure" },
];

const check = (reason: string): Answer => ({ verdict: "check", reason });
const no = (reason: string): Answer => ({ verdict: "no", reason });
const yes = (reason: string): Answer => ({ verdict: "yes", reason });

/** Extra permit types that a guide treats differently. */
const EXTRA: Record<string, (Choice & { answer: Answer })[]> = {
  japan: [
    {
      id: "ssw1",
      label: "Specified Skilled Worker (i) or Technical Intern",
      answer: no("These two statuses cannot bring family on the Dependent status."),
    },
  ],
  malaysia: [
    {
      id: "plks",
      label: "Foreign worker pass (PLKS): factory, security, construction",
      answer: no("Holders of the foreign worker pass cannot bring family to live in Malaysia."),
    },
  ],
  hungary: [
    {
      id: "guest",
      label: "Guest worker, seasonal, ordinary employment or White Card",
      answer: no("These Hungarian permits do not allow family reunification."),
    },
  ],
  croatia: [
    {
      id: "seasonal",
      label: "Seasonal or posted worker",
      answer: no("Families of seasonal and posted workers cannot use this route."),
    },
  ],
};

const STUDENT: Record<string, Answer> = {
  japan: yes("Students are among the statuses that can bring a husband, wife or child."),
  denmark: check("PhD students use accompanying family. Ask which rules fit your studies."),
  latvia: check(
    "Bachelor's and master's students from Nepal cannot bring family. Other study levels need checking.",
  ),
  hungary: no("A Hungarian study or training permit does not allow family reunification."),
  estonia: check(
    "A student who is not a doctoral student must first have lived in Estonia on a permit for 2 years.",
  ),
  finland: check(
    "For applications from 5 April 2027, the student must have lived in Finland on a permit for a year.",
  ),
  norway: yes(
    "Students can sponsor if they have the required income and at least one year of study left.",
  ),
  austria: yes("A student residence permit is listed among the permits that allow family."),
  malaysia: check("Only some students can bring family. Ask your university."),
};

/** Waiting times and limits the guides give for a sponsor on a work permit. */
const WORK_NOTE: Record<string, string> = {
  belgium: "Your permit type decides which conditions apply.",
  "bosnia-and-herzegovina":
    "The sponsor usually needs temporary residence of a year or more, with good prospects.",
  bulgaria:
    "The sponsor usually needs one year of permitted residence first. EU Blue Card and intra-company transfer holders do not.",
  croatia: "Most work permit holders must first have 2 years of continuous temporary stay.",
  "czech-republic":
    "An employee card holder usually needs more than 6 months in Czechia, most others more than 15 months. Blue Card holders do not wait.",
  france:
    "Most workers must first live in France for 18 months. Talent card holders have a simpler route.",
  greece: "The sponsor generally needs 2 years of legal residence first.",
  italy: "The sponsor's permit must be for at least one year, or long-term.",
  lithuania: "Waiting conditions apply, often 2 years lived in Lithuania.",
  luxembourg: "The sponsor needs a real prospect of long-term status.",
  poland:
    "Most work permit holders must first have 2 years of permits. Some highly qualified workers can apply sooner.",
  portugal:
    "The sponsor generally needs 2 years with a residence permit. There is no wait for children under 18, or for families of EU Blue Card holders.",
  romania:
    "The temporary permit must be valid for one year, or be an EU Blue Card or intra-company permit.",
  slovenia:
    "The sponsor generally needs one year of residence first. A change to 3 years is before parliament.",
  spain: "The sponsor needs one year in Spain and another year applied for.",
  sweden:
    "With a temporary permit, the sponsor usually needs 2 years with a permit in Sweden first.",
  uae: "The sponsor generally needs at least AED 4,000 a month, or AED 3,000 plus accommodation.",
};

/** Minimum ages for a husband or wife. */
const SPOUSE_AGE: Record<string, string> = {
  austria: "Both must be at least 21.",
  belgium: "Both must normally be 21.",
  denmark: "Both must be 24. You may apply when the younger is 23 and a half.",
  lithuania: "Both may need to be 21.",
  netherlands: "Usually both must be 21.",
  norway: "Both are usually expected to be 24.",
  sweden: "Both must usually be over 21.",
};

const RELABEL: Record<string, Record<string, string>> = {
  denmark: { student: "PhD or other student" },
  malaysia: { work: "Employment Pass" },
  hungary: { work: "Another work permit, such as EU Blue Card" },
};

export function sponsorChoices(slug: string): Choice[] {
  const base = BASE.map((c) => ({ ...c, label: RELABEL[slug]?.[c.id] ?? c.label }));
  const extra: Choice[] = [...(EXTRA[slug] ?? [])];
  if (slug === "denmark") extra.push({ id: "bachelor", label: "Bachelor's or master's student" });
  return [...base.slice(0, -1), ...extra, base[base.length - 1]];
}

export function assess(slug: string, sponsor: string, relation: string): Answer {
  const answer = assessPermit(slug, sponsor, relation);
  const age = relation === "spouse" && answer.verdict !== "no" ? SPOUSE_AGE[slug] : undefined;
  return age ? { ...answer, reason: `${answer.reason} ${age}` } : answer;
}

/** The sponsor and applicant lists in a guide do not fit every case. */
export function showsLists(slug: string, sponsor: string, relation: string): boolean {
  if (relation !== "spouse" && relation !== "child") return false;
  // Denmark's lists are for family reunification; Japan's are for the Dependent status.
  if (slug === "denmark") return sponsor === "citizen" || sponsor === "permanent";
  if (slug === "japan") return sponsor === "work" || sponsor === "student";
  if (sponsor === "citizen")
    return ["estonia", "malaysia", "mexico", "netherlands", "switzerland"].includes(slug);
  return true;
}

function assessPermit(slug: string, sponsor: string, relation: string): Answer {
  if (slug === "malta")
    return check(
      "Our Malta guide covers the documents, not who can sponsor. Ask us about the sponsor's permit.",
    );
  const blocked = EXTRA[slug]?.find((c) => c.id === sponsor);
  if (blocked) return blocked.answer;
  if (slug === "denmark" && sponsor === "bachelor")
    return no(
      "Bachelor's and master's students who applied on or after 1 October 2026 generally cannot bring a husband, wife or child. If you applied earlier, ask us to check.",
    );
  if (slug === "japan" && relation === "parent")
    return no(
      "Parents cannot come on Japan's Dependent status. Ask an immigration specialist if you have special circumstances.",
    );

  if (sponsor === "student" && STUDENT[slug] && STUDENT[slug].verdict === "no")
    return STUDENT[slug];
  if (relation === "parent")
    return check(
      "Rules for parents are usually stricter or different, and many routes do not include them.",
    );
  if (relation === "partner")
    return check(
      "Unmarried partners are treated differently in each country, often with proof of years together.",
    );
  if (sponsor === "unsure")
    return check("The sponsor's exact permit decides this. Send us a photo of it.");
  if (sponsor === "student")
    return (
      STUDENT[slug] ??
      check("Students have extra limits in many countries. Confirm your permit allows family.")
    );
  if (slug === "denmark" && (sponsor === "citizen" || sponsor === "permanent"))
    return yes(
      "This is the family reunification route. Permanent residence normally has to be more than 3 years old.",
    );
  if (slug === "mexico" && (sponsor === "citizen" || sponsor === "permanent"))
    return yes("Mexican nationals and permanent residents can sponsor family.");
  if (slug === "japan" && (sponsor === "citizen" || sponsor === "permanent"))
    return yes(
      "Family of Japanese nationals and permanent residents use a spouse or child status.",
    );
  if (sponsor === "citizen")
    return check(
      "Families of citizens often follow different rules from the ones below. There is usually a route.",
    );
  if (slug === "denmark" && sponsor === "work")
    return yes("Workers use the accompanying family route.");
  if (slug === "hungary")
    return check("It depends on the exact permit. Check the card before you spend money.");
  if (slug === "belgium" && sponsor === "permanent")
    return yes(
      "A sponsor with a permanent right to stay usually waits 2 years, or 1 year if the family already existed.",
    );
  const note = sponsor === "work" ? WORK_NOTE[slug] : undefined;
  return yes(note ?? "A family route exists for this kind of sponsor, if the conditions are met.");
}
