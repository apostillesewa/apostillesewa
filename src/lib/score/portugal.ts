// Portugal family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: Law 23/2007 arts. 98-101 as amended by Law 61/2025; AIMA; EU Immigration Portal.
// Income follows Portaria 1563/2007 until the new order under Law 61/2025 is published.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
/** Minimum wage in euros from 1 January 2027. */
export const WAGE = 970;

const NEEDS_WAIT = ["work", "student", "other"];
const HAS_ROUTE = [...NEEDS_WAIT, "highqual", "longterm", "refugee"];
const couple = (a: Answers) => ["spouse", "both", "partner"].includes(a.joining);
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const routed = (a: Answers) => HAS_ROUTE.includes(a.sponsor);
const proves = (a: Answers) => routed(a) && a.sponsor !== "refugee" && !!a.joining;
// The two-year clock only matters for couples of sponsors who have held a permit for less than that.
const coupleWaits = (a: Answers) => couple(a) && NEEDS_WAIT.includes(a.sponsor) && a.months !== "24";

/** Sponsor 100%, each further adult 50%, each child 30%. */
export const monthlyIncome = (a: Answers) =>
  Math.round(WAGE * (1 + (couple(a) || a.joining === "parent" ? 0.5 : 0) + (withChild(a) ? 0.3 * Number(a.children || 1) : 0)));
const euro = (n: number) => `€${n.toLocaleString("en-US")}`;

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Portugal hold?",
    ne: "पोर्चुगलमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "work", label: "Work residence permit" },
      { id: "highqual", label: "EU Blue Card, highly qualified or investment permit" },
      { id: "student", label: "Student residence permit" },
      { id: "other", label: "Another residence permit (D7, business and so on)" },
      { id: "longterm", label: "Permanent or long-term residence" },
      { id: "refugee", label: "Refugee or protection status" },
      { id: "visa", label: "Only a visa, or still waiting for the permit" },
      { id: "citizen", label: "Portuguese citizenship" },
      { id: "none", label: "Nobody is in Portugal yet" },
      { id: "unsure", label: "Something else, or not sure" },
    ],
  },
  {
    id: "months",
    title: "How long have they held a Portuguese residence permit?",
    ne: "रेसिडेन्स पर्मिट पाएको कति भयो?",
    options: [
      { id: "0", label: "Less than 15 months" },
      { id: "15", label: "15 to 23 months" },
      { id: "24", label: "2 years or more" },
    ],
    when: (a) => NEEDS_WAIT.includes(a.sponsor),
  },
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
  { id: "together", title: "Do you two have a child under 18 together?", ne: "तपाईंहरूको १८ वर्ष मुनिको साझा सन्तान छ?", options: YES_NO_UNSURE.slice(0, 2), when: coupleWaits },
  { id: "cohabit", title: "Did you live together for 18 months or more, just before they moved to Portugal?", ne: "पोर्चुगल जानु अघि १८ महिना सँगै बस्नुभएको थियो?", options: YES_NO_UNSURE, when: (a) => coupleWaits(a) && a.together !== "yes" },
  { id: "adults", title: "Are you both 18 or older?", ne: "दुवै जना १८ वर्ष पुगेको हो?", options: YES_NO_UNSURE.slice(0, 2), when: (a) => routed(a) && couple(a) },
  { id: "union", title: "Can you prove you have lived as partners for more than two years?", ne: "२ वर्षभन्दा बढी सँगै बसेको प्रमाण छ?", options: YES_NO_UNSURE, when: (a) => routed(a) && a.joining === "partner" },
  { id: "lived", title: "Have you lived together, or does your family depend on the person in Portugal?", ne: "सँगै बस्नुभएको थियो, वा उहाँमा आश्रित हुनुहुन्छ?", options: YES_NO_UNSURE, when: (a) => routed(a) && !!a.joining && a.joining !== "parent" && a.joining !== "partner" },
  { id: "dependent", title: "Do the parents depend on the person in Portugal?", ne: "आमाबुबा उहाँमा आश्रित हुनुहुन्छ?", options: YES_NO_UNSURE, when: (a) => routed(a) && a.joining === "parent" },
  { id: "income", title: "Does the person in Portugal earn this much, every month?", ne: "मासिक यति आम्दानी छ?", options: YES_NO_UNSURE, when: proves },
  { id: "home", title: "Do they have a suitable home, owned or rented?", ne: "उपयुक्त घर (आफ्नै वा भाडाको) छ?", options: YES_NO_UNSURE, when: proves },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO_UNSURE.slice(0, 2), when: (a) => ["spouse", "child", "both"].includes(a.joining) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id === "income")
    return `About ${euro(monthlyIncome(a))} a month for the whole family, the sponsor included${a.joining === "parent" ? ` (add ${euro(WAGE / 2)} for a second parent)` : ""}. Social benefits do not count.`;
  return q.help;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string, label: string, ok: string, bad: string, onNo: Condition["state"] = "unmet") =>
    add(label, v === "yes" ? "met" : v === "no" ? onNo : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");

  const s = a.sponsor;
  if (s === "none") add("A sponsor in Portugal", "unmet", "Someone must hold a residence permit in Portugal first.");
  else if (s === "visa") add("A residence permit", "unmet", "The sponsor needs the residence permit itself, not only a visa or a pending request.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit card decides this.");
  else if (s === "citizen") add("Family of a Portuguese citizen", "check", "Different rules apply. We check them for you.");
  else if (s === "refugee") add("Family of a protected person", "check", "Asylum rules apply. We check them for you.");
  else add("A status that allows family", "met", "A residence permit holder can apply for family.");

  if (routed(a)) {
    const later = "The government can shorten the wait in exceptional cases.";
    if (NEEDS_WAIT.includes(s) && a.months && a.joining) {
      if (a.joining === "child") add("Waiting period", "met", "No wait for children under 18.");
      else if (a.months === "24") add("Waiting period", "met", "Two years completed.");
      else if (a.joining === "parent") add("Two years with a residence permit", "unmet", `Parents wait until two years are complete. ${later}`);
      else if (a.together === "yes") add("Waiting period", "met", "No wait for a husband, wife or partner who shares a child under 18 with the sponsor.");
      else if (a.cohabit === "yes" && a.months === "15") add("Waiting period", "met", "15 months are enough because you lived together for 18 months before.");
      else if (a.cohabit === "unsure" && a.months === "15") add("Waiting period", "check", "15 months are enough only if you can show 18 months of living together before.");
      else
        add(
          "Waiting period",
          "unmet",
          `${a.cohabit === "yes" ? "Apply once the permit is 15 months old." : "Apply once the permit is 2 years old."}${a.joining === "both" ? " The children under 18 can apply now." : ""} ${later}`,
        );
    } else if (s === "highqual" && a.joining) add("Waiting period", "met", "No wait for this kind of permit.");

    if (a.adults) yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18 when applying.");
    if (a.union) yn(a.union, "Partnership of more than two years", "Partnership can be shown.", "A proven partnership, or a marriage, is needed.");
    if (a.lived) yn(a.lived, "Lived together or dependent", "Family tie fits the rule.", "AIMA asks for this. We check your case.", "check");
    if (a.dependent) yn(a.dependent, "Dependent parents", "Keep proof of money you send.", "Only dependent parents can come.");
    if (a.income) yn(a.income, `${euro(monthlyIncome(a))} a month`, "Enough income.", "Income must rise before applying.");
    if (a.home) yn(a.home, "Suitable home", "Home is fine.", "Arrange a suitable home first.");
  }

  const proof =
    a.joining === "partner"
      ? "Proof of the partnership, legalised and translated"
      : a.joining === "parent"
        ? "Birth certificate showing the relationship, legalised and translated, and proof of dependency"
        : `${a.joining === "child" ? "Birth" : "Marriage"} certificate, legalised and translated${a.certificate === "no" ? " (get this first)" : ""}`;
  const documents = a.joining
    ? [
        proof,
        ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
        "Passport for each person",
        "Legalised police clearance, under three months old",
        "Travel insurance of at least €30,000 for the visa",
        "Sponsor's residence permit, income and home proof",
      ]
    : [];

  return score(c, s === "none", documents);
}
