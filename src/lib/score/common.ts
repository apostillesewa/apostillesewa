// Parts shared by every country's eligibility check.
export type Answers = Record<string, string>;
export type Option = { id: string; label: string };
export type Question = {
  id: string;
  title: string;
  ne: string;
  help?: string;
  options?: Option[];
  input?: "text";
  /** Ask only when this is true. */
  when?: (a: Answers) => boolean;
};

export const YES_NO_UNSURE: Option[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: "I am not sure" },
];

export const PASSPORT_QUESTIONS: Question[] = [
  {
    id: "nationality",
    title: "Which passport does your family member hold?",
    ne: "परिवारको राहदानी कुन देशको हो?",
    options: [
      ...["Nepal", "India", "Bangladesh", "Sri Lanka", "Pakistan", "Philippines", "Nigeria"].map((c) => ({ id: c, label: c })),
      { id: "other", label: "Another non-EU country" },
      { id: "eu", label: "EU, EEA or Swiss" },
    ],
  },
  {
    id: "nationalityOther",
    title: "Which country?",
    ne: "कुन देश?",
    input: "text",
    when: (a) => a.nationality === "other",
  },
  { id: "livesIn", title: "Which country does your family member live in now?", ne: "अहिले कुन देशमा बस्नुहुन्छ?", input: "text" },
];

export const TIMING_QUESTION: Question = {
  id: "timing",
  title: "When do you want your family with you?",
  ne: "परिवार कहिले बोलाउन चाहनुहुन्छ?",
  options: ["As soon as possible", "In 3 to 6 months", "In 6 to 12 months", "Later, just checking"].map((t) => ({ id: t, label: t })),
};

export type Condition = { label: string; state: "met" | "unmet" | "check"; note: string };
export type Result = {
  verdict: "ready" | "later" | "no" | "check" | "eu";
  title: string;
  summary: string;
  conditions: Condition[];
  met: number;
  total: number;
  documents: string[];
};

export type CountryCheck = {
  checked: string;
  visibleQuestions: (a: Answers) => Question[];
  helpFor: (q: Question, a: Answers) => string | undefined;
  assess: (a: Answers) => Result;
};

// Anyone who has lived abroad for long usually needs a police clearance from there too.
export const ABROAD_QUESTIONS: Question[] = [
  {
    id: "abroad",
    title: "Has the family member joining you lived or worked in another country for more than 2 years?",
    ne: "आउने सदस्य २ वर्षभन्दा बढी अर्को देशमा बस्नु वा काम गर्नुभएको छ?",
    help: "For example, someone from Nepal who has worked in the Maldives.",
    options: YES_NO_UNSURE.slice(0, 2),
  },
  { id: "abroadCountry", title: "Which country was that?", ne: "कुन देश?", input: "text" },
];

/** Adds the police clearance line to the document list. */
export function withPolice(r: Result, a: Answers): Result {
  if (a.abroad !== "yes" || !r.documents.length) return r;
  const home = (a.nationality === "other" ? a.nationalityOther : a.nationality) || "your home country";
  const line = `Police clearance from ${home} and from ${a.abroadCountry || "the other country"}, each legalised twice: by that country's foreign ministry, then the embassy (an apostille can replace this where it is accepted)`;
  return { ...r, documents: [...r.documents, line] };
}

export function askable(questions: Question[], a: Answers) {
  // Stop early when there is no route to score.
  const list = questions.filter((q) => !q.when || q.when(a));
  if (a.nationality === "eu") return list.slice(0, 1);
  if (a.sponsor === "none") return list.filter((q) => ["nationality", "nationalityOther", "livesIn", "sponsor", "timing"].includes(q.id));
  // Ask about time abroad for adults only, just before the last question.
  const at = list.findIndex((q) => q.id === "timing");
  if (at < 0 || !a.joining || a.joining === "child") return list;
  const abroad = ABROAD_QUESTIONS.slice(0, a.abroad === "yes" ? 2 : 1);
  return [...list.slice(0, at), ...abroad, ...list.slice(at)];
}

export const EU_RESULT: Result = {
  verdict: "eu", title: "Different rules apply to you", met: 0, total: 0, conditions: [], documents: [],
  summary: "Family members with an EU, EEA or Swiss passport do not use family reunification. This check is for non-EU passports.",
};

const TEXT = {
  ready: ["Good news: you meet the main conditions", "Start preparing your documents. Only the authorities decide."],
  later: ["Not yet, but you have a path", "Fix the points marked below, then apply."],
  no: ["There is no route as things stand", "See the reason below. We can tell you about other options."],
  check: ["Almost there: a few points need checking", "Send us your permit and we will confirm them."],
} as const;

export function score(c: Condition[], noRoute: boolean, documents: string[]): Result {
  const met = c.filter((x) => x.state === "met").length;
  const unmet = c.filter((x) => x.state === "unmet").length;
  const verdict = noRoute ? "no" : unmet ? "later" : met === c.length ? "ready" : "check";
  return { verdict, title: TEXT[verdict][0], summary: TEXT[verdict][1], conditions: c, met, total: c.length, documents };
}

/** Text saved with the lead, shown in the admin panel. Built from known questions only. */
export function summarise(country: string, check: CountryCheck, a: Answers) {
  const r = check.assess(a);
  const lines = check.visibleQuestions(a).flatMap((q) => {
    const v = a[q.id];
    if (!v) return [];
    const label = q.options ? q.options.find((o) => o.id === v)?.label : v.slice(0, 60);
    return label ? [`${q.id}: ${label}`] : [];
  });
  return [`${country} check: ${r.met} of ${r.total} met (${r.title})`, ...lines].join("\n").slice(0, 2000);
}
