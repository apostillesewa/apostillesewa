// Lithuania family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: EU Immigration Portal (family member in Lithuania), Lithuanian Government note on
// students (2025), 2027 minimum wage. When a rule changes, change it here and in the guide.

export const CHECKED = "2 January 2027";
export const PER_ADULT = 1245; // euros a month, from January 2027
export const PER_CHILD = 622.5;

import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Option, type Question, type Result } from "./common";

// Sponsors who do not have to wait 2 years.
const NO_WAIT = ["bluecard", "researcher", "ict", "research-student", "business", "refugee", "permanent", "citizen"];
const TEMPORARY = ["work", "bluecard", "researcher", "ict", "research-student", "other-student", "business"];
const waits = (a: Answers) => !!a.sponsor && !NO_WAIT.includes(a.sponsor) && a.sponsor !== "none";
const temporary = (a: Answers) => TEMPORARY.includes(a.sponsor);
const withSpouse = (a: Answers) => a.joining === "spouse" || a.joining === "both";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
// Money and home are scored only where the ordinary conditions clearly apply.
const ordinary = (a: Answers) => temporary(a) || a.sponsor === "permanent";
const nuclear = (a: Answers) => ["spouse", "child", "both"].includes(a.joining);

export const kids = (a: Answers) => (withChild(a) ? Number(a.children || 1) : 0);
export const moneyNeeded = (a: Answers) => (withSpouse(a) ? PER_ADULT : 0) + kids(a) * PER_CHILD;
export const homeNeeded = (a: Answers) => (withSpouse(a) ? 14 : 7);
const euro = (n: number) => `€${n.toLocaleString("en-US")}`;

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Lithuania hold?",
    ne: "लिथुआनियामा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "work", label: "Ordinary work permit" },
      { id: "bluecard", label: "EU Blue Card" },
      { id: "ict", label: "Intra-company transfer" },
      { id: "researcher", label: "Researcher or lecturer" },
      { id: "research-student", label: "Master's or doctoral student" },
      { id: "other-student", label: "Bachelor's or other student" },
      { id: "business", label: "Business owner (share of €14,000 or more)" },
      { id: "permanent", label: "Permanent residence" },
      { id: "citizen", label: "Lithuanian citizenship" },
      { id: "refugee", label: "Refugee status" },
      { id: "none", label: "Nobody is in Lithuania yet" },
      { id: "unsure", label: "Something else, or not sure" },
    ],
  },
  {
    id: "months",
    title: "How long has that person lived legally in Lithuania?",
    ne: "लिथुआनियामा कति समय भयो?",
    options: [
      { id: "0", label: "Less than 6 months" },
      { id: "6", label: "6 to 11 months" },
      { id: "12", label: "1 year to 18 months" },
      { id: "18", label: "18 to 23 months" },
      { id: "24", label: "2 years or more" },
    ],
    when: (a) => waits(a) && a.sponsor !== "unsure",
  },
  { id: "validity", title: "Is their permit valid for at least 1 more year?", ne: "अनुमति अझै १ वर्ष बाँकी छ?", options: YES_NO_UNSURE, when: temporary },
  {
    id: "prospect",
    title: "Can their permit lead to permanent residence?",
    ne: "स्थायी बसोबासको सम्भावना छ?",
    help: "For example, a long-term job that you expect to renew.",
    options: YES_NO_UNSURE,
    when: (a) => waits(a) && a.sponsor !== "unsure",
  },
  {
    id: "joining",
    title: "Who should join?",
    ne: "को जान चाहनुहुन्छ?",
    options: [
      { id: "spouse", label: "Husband, wife or registered partner" },
      { id: "child", label: "Children under 18" },
      { id: "both", label: "Partner and children" },
      { id: "parent", label: "Parents" },
      { id: "partner", label: "Partner, not married or registered" },
    ],
  },
  {
    id: "children",
    title: "How many children?",
    ne: "कति जना बच्चा?",
    options: [1, 2, 3, 4].map((n) => ({ id: String(n), label: n === 4 ? "4 or more" : String(n) })),
    when: withChild,
  },
  {
    id: "age",
    title: "Are husband and wife both 21 or older?",
    ne: "श्रीमान र श्रीमती दुवै २१ वर्ष पुगेका?",
    options: YES_NO_UNSURE.slice(0, 2),
    when: (a) => withSpouse(a) && a.sponsor !== "citizen" && a.sponsor !== "none",
  },
  { id: "income", title: "Is there at least this much for the family, every month?", ne: "मासिक यति आम्दानी वा बचत छ?", options: YES_NO_UNSURE, when: (a) => ordinary(a) && nuclear(a) },
  { id: "home", title: "Is the home big enough?", ne: "घर पर्याप्त ठूलो छ?", options: YES_NO_UNSURE, when: (a) => ordinary(a) && nuclear(a) },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO_UNSURE.slice(0, 2), when: nuclear },
  TIMING_QUESTION,
];

/** The wording of the money and home questions depends on who is joining. */
export function helpFor(q: Question, a: Answers) {
  if (q.id === "income") return `About ${euro(moneyNeeded(a))} a month, as income or savings.`;
  if (q.id === "home") return `At least ${homeNeeded(a)} square metres in total for the adults (7 for each).`;
  return q.help;
}

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

const WAIT_LEFT: Record<string, string> = {
  "0": "more than 18 months",
  "6": "about 13 to 18 months",
  "12": "about 6 to 12 months",
  "18": "up to 6 months",
};

export function assess(a: Answers): Result {
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string, label: string, ok: string, bad: string) =>
    add(label, v === "yes" ? "met" : v === "no" ? "unmet" : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");

  if (a.nationality === "eu") return EU_RESULT;

  if (a.sponsor === "none") add("A sponsor in Lithuania", "unmet", "Someone must hold a status in Lithuania first.");
  else if (a.sponsor === "unsure") add("A status that allows family", "check", "The exact permit card decides this.");
  else add("A status that allows family", "met", "This kind of sponsor has a family route.");

  if (a.sponsor && !["none", "unsure"].includes(a.sponsor)) {
    if (!waits(a)) add("2-year waiting rule", "met", "It does not apply to this sponsor.");
    else if (a.months === "24") add("2 years in Lithuania", "met", "Completed.");
    else add("2 years in Lithuania", "unmet", `Still to wait: ${WAIT_LEFT[a.months] ?? "check the date of arrival"}.`);
    if (temporary(a)) yn(a.validity, "Permit valid 1 more year", "Valid long enough.", "Renew or extend the permit first.");
    if (waits(a)) yn(a.prospect, "Prospect of permanent residence", "Looks possible.", "Without this, the ordinary route is not open.");
    if (a.joining === "parent") add("Parents", "check", "Parents are accepted only in limited cases.");
    if (a.joining === "partner") add("Unmarried partner", "unmet", "The route is for a husband, wife or registered partner.");
    if (a.age) yn(a.age, "Both aged 21 or over", "Age is fine.", "Both must be 21 when the sponsor holds a residence permit.");
    if (a.income) yn(a.income, `${euro(moneyNeeded(a))} a month`, "Enough money.", "Raise income or savings before applying.");
    if (a.home) yn(a.home, "Large enough home", "Home is fine.", "Find a larger home before applying.");
    if (a.sponsor === "citizen" || a.sponsor === "refugee")
      add("Money, home and other conditions", "check", "Families of citizens and refugees follow different rules. We check them for you.");
  }

  const documents = nuclear(a)
    ? [
        `${withSpouse(a) ? "Marriage" : "Birth"} certificate, legalised${a.certificate === "no" ? " (get this first)" : ""}`,
        ...(a.joining === "both" ? ["Birth certificate for each child, legalised"] : []),
        "Passport for each person",
        "Health insurance of at least €6,000",
        "Sponsor's permit or ID, income and housing proof",
      ]
    : [];

  return score(c, a.joining === "partner" || a.sponsor === "none", documents);
}
