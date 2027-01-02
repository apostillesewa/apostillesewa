// Italy family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: Italian Prefectures, Law 218/2026, INPS circular 134/2026, our Italy guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const ALLOWANCE = 7328.36; // assegno sociale 2027, euros a year
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const NORMAL = ["permit", "bluecard", "longterm", "protection"];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const parent = (a: Answers) => a.joining === "parent";
const family = (a: Answers) => NORMAL.includes(a.sponsor) && (couple(a) || withChild(a) || parent(a));
// Refugees and subsidiary protection holders are not tested on income or housing.
const tested = (a: Answers) => family(a) && a.sponsor !== "protection";
const relatives = (a: Answers) =>
  (couple(a) ? 1 : 0) + (withChild(a) ? Number(a.children || 1) : 0) + (parent(a) ? Number(a.parents || 1) : 0);

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Italy hold?",
    ne: "इटालीमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "permit", label: "Work, study or family permit of 1 year or more" },
      { id: "bluecard", label: "EU Blue Card, ICT or researcher permit" },
      { id: "longterm", label: "EU long-term residence permit" },
      { id: "short", label: "A permit for less than 1 year" },
      { id: "protection", label: "Refugee or subsidiary protection" },
      { id: "eucitizen", label: "Italian or other EU citizenship" },
      { id: "none", label: "Nobody is in Italy yet" },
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
      { id: "parent", label: "Parents" },
      { id: "partner", label: "Partner, not married" },
    ],
  },
  { id: "adults", title: "Are you both 18 or older?", ne: "दुवै जना १८ वर्ष पुगेको हो?", options: YES_NO, when: (a) => family(a) && couple(a) },
  { id: "years", title: "Have they lived legally in Italy for 2 years or more, without a gap?", ne: "इटालीमा २ वर्षदेखि लगातार वैध रूपमा बस्नुभएको छ?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "permit" && (couple(a) || parent(a)) },
  { id: "children", title: "How many children should join?", ne: "कति जना बच्चा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4 or more" }], when: (a) => family(a) && withChild(a) },
  { id: "age", title: "Is every child under 18 and not married?", ne: "सबै बच्चा १८ वर्षभन्दा मुनिका र अविवाहित छन्?", options: YES_NO, when: (a) => family(a) && withChild(a) },
  { id: "parents", title: "How many parents should join?", ne: "कति जना आमाबुबा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }], when: (a) => family(a) && parent(a) },
  { id: "dependent", title: "Do the parents depend on them, and have no other child in the home country who can support them?", ne: "आमाबुबा उहाँमाथि आश्रित छन्, र हेरचाह गर्ने अर्को सन्तान देशमा छैन?", help: "Parents over 65 also qualify if their other children cannot support them for serious health reasons.", options: YES_NO_UNSURE, when: (a) => family(a) && parent(a) },
  { id: "income", title: "Do they earn enough in a year?", ne: "वार्षिक आम्दानी पुग्छ?", options: YES_NO_UNSURE, when: tested },
  { id: "home", title: "Do they have a suitable home in Italy?", ne: "इटालीमा उपयुक्त घर छ?", help: "The town hall issues a certificate that the home is suitable.", options: YES_NO_UNSURE, when: tested },
  { id: "insurance", title: "Can you arrange health cover for the parents?", ne: "आमाबुबाको स्वास्थ्य बीमा गर्न सक्नुहुन्छ?", help: "Parents over 65 need private insurance or paid registration with the health service.", options: YES_NO_UNSURE, when: (a) => family(a) && parent(a) },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) || parent(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id !== "income") return q.help;
  const n = relatives(a);
  const amount = Math.round(ALLOWANCE * (1 + 0.5 * n)).toLocaleString("en-US");
  return `About €${amount} a year or more to bring ${n} ${n === 1 ? "relative" : "relatives"} (2027 figure). Income of family already living with them can count.`;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string) => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? "unmet" : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const noRoute = s === "none" || a.joining === "partner";
  if (s === "none") add("A sponsor in Italy", "unmet", "Someone must be living in Italy legally first.");
  else if (a.joining === "partner") add("Unmarried partner", "unmet", "The route is for a husband or wife, or a same-sex civil union.");
  else if (s === "eucitizen") add("Family of an Italian or EU citizen", "check", "Different, usually easier rules apply. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit decides this.");
  else if (s === "short") add("A long enough permit", "unmet", "The permit must be for at least 1 year.");
  else if (s) add("A status that allows family", "met", "Your family has a route.");

  if (!noRoute) {
    yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18.");
    if (s === "bluecard" || s === "protection" || s === "longterm") {
      if (couple(a) || parent(a)) add("Two-year wait", "met", s === "longterm" ? "Already passed." : "Not needed for your permit.");
    } else yn(a.years, "Two years in Italy", "Done.", "They need 2 years before applying. Minor children can join earlier.");
    if (a.age) add("Children under 18", a.age === "yes" ? "met" : "check", a.age === "yes" ? "Age is fine." : "Adult children join only if totally disabled and dependent.");
    yn(a.dependent, "Dependent parents", "Parents can be included.", "Parents join only if they depend on them in this way.");
    yn(a.income, "Enough income", "Income is fine.", "Income must reach the minimum before applying.");
    yn(a.home, "Suitable home", "Home is fine.", "Arrange a suitable home first.");
    yn(a.insurance, "Health cover for parents", "Arranged.", "Health cover is required.");
  }

  const documents =
    noRoute || !a.joining
      ? []
      : [
          `${parent(a) || a.joining === "child" ? "Birth" : "Marriage"} certificate, legalised, with Italian translation${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          "Passports and photos",
          "Sponsor's permit, income and housing certificate",
          "Sponsor applies online for the Nulla Osta",
          "Apply for the visa within 6 months of the Nulla Osta",
        ];

  return score(c, noRoute, documents);
}
