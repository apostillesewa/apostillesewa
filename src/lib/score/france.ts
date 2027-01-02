// France family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: Service-Public (F11166, F1764, F35792), our France guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const NORMAL = ["french", "talent", "permit"];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const family = (a: Answers) => NORMAL.includes(a.sponsor) && (couple(a) || withChild(a));
const reunification = (a: Answers) => family(a) && a.sponsor === "permit";
const household = (a: Answers) => 1 + (couple(a) ? 1 : 0) + (withChild(a) ? Number(a.children || 1) : 0);

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in France hold?",
    ne: "फ्रान्समा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "permit", label: "Residence permit of 1 year or more" },
      { id: "talent", label: "Talent card (including EU Blue Card)" },
      { id: "short", label: "A permit for less than 1 year" },
      { id: "french", label: "French citizenship" },
      { id: "eucitizen", label: "Another EU citizenship" },
      { id: "refugee", label: "Refugee or subsidiary protection" },
      { id: "none", label: "Nobody is in France yet" },
      { id: "unsure", label: "Something else, or not sure" },
    ],
  },
  {
    id: "joining",
    title: "Who should join?",
    ne: "को जान चाहनुहुन्छ?",
    options: [
      { id: "spouse", label: "Husband or wife" },
      { id: "child", label: "Children" },
      { id: "both", label: "Husband or wife and children" },
      { id: "parent", label: "Parents or parents-in-law" },
      { id: "partner", label: "Partner, not married" },
    ],
  },
  { id: "adults", title: "Are you both 18 or older?", ne: "दुवै जना १८ वर्ष पुगेको हो?", options: YES_NO, when: (a) => family(a) && couple(a) },
  { id: "transcribed", title: "Is your marriage registered in the French civil records?", ne: "विवाह फ्रान्सको अभिलेखमा दर्ता भएको छ?", help: "Needed when you married outside France. Also choose Yes if you married in France.", options: YES_NO_UNSURE, when: (a) => family(a) && couple(a) && a.sponsor === "french" },
  { id: "months", title: "Have they lived legally in France for 18 months or more?", ne: "फ्रान्समा १८ महिना वा बढीदेखि वैध रूपमा बस्नुभएको छ?", options: YES_NO_UNSURE, when: reunification },
  { id: "children", title: "How many children should join?", ne: "कति जना बच्चा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4 or more" }], when: (a) => family(a) && withChild(a) },
  { id: "age", title: "Is every child under 18?", ne: "सबै बच्चा १८ वर्षभन्दा मुनिका छन्?", options: YES_NO, when: (a) => family(a) && withChild(a) },
  { id: "income", title: "Has their income been enough over the last 12 months?", ne: "पछिल्लो १२ महिनाको आम्दानी पुग्छ?", options: YES_NO_UNSURE, when: reunification },
  { id: "home", title: "Do they have a home large enough for the family?", ne: "परिवारलाई पुग्ने घर छ?", options: YES_NO_UNSURE, when: reunification },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  const n = household(a);
  const extra = a.joining === "child" ? " Count a husband or wife already living with them too." : "";
  if (q.id === "income") {
    const pay = n <= 3 ? "1,897.35" : n <= 5 ? "2,087.09" : "2,276.82";
    return `At least €${pay} gross a month on average for a household of ${n}.${extra}`;
  }
  if (q.id === "home") {
    const more = Math.max(0, n - 2) * 10;
    return `About ${22 + more} to ${28 + more} m² for ${n} people, depending on the area.${extra}`;
  }
  return q.help;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string) => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? "unmet" : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const noParents = a.joining === "parent" && (s === "permit" || s === "talent" || s === "short");
  const noRoute = s === "none" || a.joining === "partner" || noParents;
  if (s === "none") add("A sponsor in France", "unmet", "Someone must be living in France legally first.");
  else if (a.joining === "partner") add("Unmarried partner", "unmet", "The route is for a married husband or wife.");
  else if (noParents) add("Parents", "unmet", "Parents cannot join this way. A visitor visa is a separate option.");
  else if (s === "refugee") add("Family of a protected person", "check", "A separate procedure applies. We check it for you.");
  else if (s === "eucitizen") add("Family of an EU citizen", "check", "EU rules apply, which are easier. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit decides this.");
  else if (s === "french" && a.joining === "parent") add("Parents of a French citizen", "check", "Possible in limited cases. We check yours.");
  else if (s === "short") add("A long enough permit", "unmet", "The permit must be for at least 1 year.");
  else if (s) add("A status that allows family", "met", s === "permit" ? "Family reunification is your route." : s === "talent" ? "Talent family route. No 18-month wait." : "Direct visa. No reunification needed.");

  if (!noRoute) {
    yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18.");
    yn(a.transcribed, "Marriage registered in France", "Done.", "Register the marriage first.");
    yn(a.months, "18 months in France", "Done.", "They need 18 months before applying.");
    if (a.age) add("Children under 18", a.age === "yes" ? "met" : s === "french" ? "check" : "unmet", a.age === "yes" ? "Age is fine." : s === "french" ? "Different rules apply. We check them." : "Children aged 18 or over cannot join this way.");
    yn(a.income, "Enough income", "Income is fine.", "Average income must reach the minimum.");
    yn(a.home, "Enough living space", "Home is fine.", "Arrange a larger home first.");
  }

  const documents =
    noRoute || a.joining === "parent" || !a.joining
      ? []
      : [
          `${a.joining === "child" ? "Birth" : "Marriage"} certificate, legalised, with French translation${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          "Passport for each person",
          ...(s === "permit" ? ["Sponsor's permit, 12 months of income and housing proof", "Sponsor files with OFII, then the visa"] : s === "talent" ? ["Copy of the sponsor's talent card", "Talent family visa application"] : ["Proof the sponsor is French", "Long-stay visa application"]),
        ];

  return score(c, noRoute, documents);
}
