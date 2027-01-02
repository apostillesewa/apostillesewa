// Romania family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: IGI "Family reunification", EU Immigration Portal (family member in Romania).
// When a rule changes, change it here and in the guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
/** Gross minimum wage in lei. A rise to 4,600 from 1 July 2027 is announced: recheck then. */
export const WAGE = 4325;

// Permits that may sponsor although valid for less than one year.
const ANY_LENGTH = ["bluecard", "ict", "researcher"];
const NEEDS_YEAR = ["work", "student", "business"];
const joiningFamily = (a: Answers) => ["spouse", "child", "both"].includes(a.joining);
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
// Refugee and protection holders do not prove housing, money or insurance.
const proves = (a: Answers) => [...ANY_LENGTH, ...NEEDS_YEAR, "permanent"].includes(a.sponsor) && (joiningFamily(a) || a.joining === "parent");

export const people = (a: Answers) => a.joining === "parent" ? 1 : (a.joining === "spouse" || a.joining === "both" ? 1 : 0) + (withChild(a) ? Number(a.children || 1) : 0);
const lei = (n: number) => `${n.toLocaleString("en-US")} lei`;

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Romania hold?",
    ne: "रोमानियामा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "work", label: "Work residence permit" },
      { id: "bluecard", label: "EU Blue Card" },
      { id: "ict", label: "Intra-company transfer" },
      { id: "researcher", label: "Researcher permit" },
      { id: "student", label: "Student residence permit" },
      { id: "business", label: "Business residence permit" },
      { id: "seasonal", label: "Seasonal work, or only a visa so far" },
      { id: "permanent", label: "Long-term residence" },
      { id: "refugee", label: "Refugee or protection status" },
      { id: "citizen", label: "Romanian citizenship" },
      { id: "none", label: "Nobody is in Romania yet" },
      { id: "unsure", label: "Something else, or not sure" },
    ],
  },
  { id: "validity", title: "Is their residence permit valid for one year or more?", ne: "अनुमति १ वर्ष वा बढीको छ?", options: YES_NO_UNSURE, when: (a) => NEEDS_YEAR.includes(a.sponsor) },
  {
    id: "joining",
    title: "Who should join?",
    ne: "को जान चाहनुहुन्छ?",
    options: [
      { id: "spouse", label: "Husband or wife" },
      { id: "child", label: "Children under 18" },
      { id: "both", label: "Husband or wife and children" },
      { id: "parent", label: "Parents" },
      { id: "partner", label: "Partner, not married" },
    ],
  },
  { id: "children", title: "How many children?", ne: "कति जना बच्चा?", options: [1, 2, 3, 4].map((n) => ({ id: String(n), label: n === 4 ? "4 or more" : String(n) })), when: withChild },
  { id: "income", title: "Do they earn at least this much extra, every month?", ne: "मासिक यति थप आम्दानी छ?", options: YES_NO_UNSURE, when: proves },
  { id: "home", title: "Do they have a suitable home, with a contract or other proof?", ne: "उपयुक्त घर र त्यसको कागजात छ?", options: YES_NO_UNSURE, when: proves },
  { id: "insurance", title: "Do they have Romanian social health insurance?", ne: "रोमानियाको स्वास्थ्य बीमा छ?", options: YES_NO_UNSURE, when: proves },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO_UNSURE.slice(0, 2), when: joiningFamily },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id === "income")
    return `About ${lei(people(a) * WAGE)} a month before tax, on top of what the sponsor needs for themself (${lei(WAGE)} for each ${a.joining === "parent" ? "parent" : "person joining"}).`;
  return q.help;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string, label: string, ok: string, bad: string) =>
    add(label, v === "yes" ? "met" : v === "no" ? "unmet" : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");

  const s = a.sponsor;
  if (s === "none") add("A sponsor in Romania", "unmet", "Someone must hold a residence permit in Romania first.");
  else if (s === "seasonal") add("A status that allows family", "unmet", "A residence permit valid for one year, or a listed card, is needed.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit card decides this.");
  else if (s === "citizen") add("Family of a Romanian citizen", "check", "Different rules apply. We check them for you.");
  else add("A status that allows family", "met", "This kind of sponsor has a family route.");

  if (s && !["none", "seasonal", "unsure", "citizen"].includes(s)) {
    if (a.validity) yn(a.validity, "Permit valid for one year", "Valid long enough.", "Wait until the permit is valid for one year.");
    if (a.joining === "parent") add("Dependent parents", "check", "Possible only if they cannot support themselves and have no proper support at home.");
    if (a.joining === "partner") add("Unmarried partner", "unmet", "The route is for a husband or wife.");
    if (a.income) yn(a.income, `${lei(people(a) * WAGE)} a month extra`, "Enough income.", "Income must rise before applying.");
    if (a.home) yn(a.home, "Suitable home with proof", "Home is fine.", "Arrange a suitable home with a contract.");
    if (a.insurance) yn(a.insurance, "Health insurance", "Insured.", "The sponsor must be insured first.");
  }

  const documents = joiningFamily(a)
    ? [
        `${a.joining === "child" ? "Birth" : "Marriage"} certificate, legalised or apostilled, and translated${a.certificate === "no" ? " (get this first)" : ""}`,
        ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
        "Passport for each person",
        "Police clearance certificate for the visa",
        "Travel medical insurance of at least €30,000 for the visa",
        "Sponsor's permit, income, home and insurance proof",
      ]
    : a.joining === "parent"
      ? [
          "Birth or marriage certificate showing the relationship, legalised or apostilled, and translated",
          "Proof the parent cannot support themselves and has no proper family support at home",
          "Passport and police clearance certificate for each parent",
          "Travel medical insurance of at least €30,000 for the visa",
          "Sponsor's permit, income, home and insurance proof",
        ]
      : [];

  return score(c, a.joining === "partner" || s === "none", documents);
}
