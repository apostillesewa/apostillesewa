// Poland family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: Office for Foreigners (MOS), EU Immigration Portal, our Poland guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const PER_PERSON = 823; // PLN net a month for each household member, sponsor included
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const NORMAL = ["permanent", "bluecard", "temporary", "visa", "refugee"];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const family = (a: Answers) => NORMAL.includes(a.sponsor) && (couple(a) || withChild(a));
// Refugees who apply within 6 months skip the income, home and insurance tests.
const tested = (a: Answers) => family(a) && !(a.sponsor === "refugee" && a.recent === "yes");

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Poland hold?",
    ne: "पोल्याण्डमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "temporary", label: "Temporary residence permit (karta pobytu)" },
      { id: "visa", label: "Only a work or study visa" },
      { id: "bluecard", label: "EU Blue Card, researcher or ICT permit" },
      { id: "permanent", label: "Permanent or EU long-term residence" },
      { id: "refugee", label: "Refugee or subsidiary protection" },
      { id: "eucitizen", label: "Polish or other EU citizenship" },
      { id: "none", label: "Nobody is in Poland yet" },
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
  { id: "years", title: "Have they held residence permits for 2 years or more, without a gap?", ne: "२ वर्ष वा बढीदेखि लगातार रेसिडेन्स पर्मिट छ?", help: "Time on a visa only is not the same as time on a residence permit.", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "temporary" },
  { id: "latest", title: "Was their latest permit issued for 1 year or more?", ne: "पछिल्लो पर्मिट १ वर्ष वा बढीको हो?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "temporary" },
  { id: "recent", title: "Did they get this protection in the last 6 months?", ne: "यो सुरक्षा पछिल्लो ६ महिनाभित्र पाएको हो?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "refugee" },
  { id: "children", title: "How many children should join?", ne: "कति जना बच्चा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4 or more" }], when: (a) => family(a) && withChild(a) },
  { id: "age", title: "Is every child under 18?", ne: "सबै बच्चा १८ वर्षभन्दा मुनिका छन्?", options: YES_NO, when: (a) => family(a) && withChild(a) },
  { id: "income", title: "Do they earn enough, regularly, for the whole household?", ne: "परिवार पाल्न पुग्ने नियमित आम्दानी छ?", options: YES_NO_UNSURE, when: tested },
  { id: "home", title: "Do they have a home in Poland for the family?", ne: "परिवार बस्ने घर छ?", help: "A rental agreement or another paper that gives the right to live there.", options: YES_NO_UNSURE, when: tested },
  { id: "insurance", title: "Can the family be covered by health insurance?", ne: "परिवारको स्वास्थ्य बीमा गर्न सकिन्छ?", options: YES_NO_UNSURE, when: tested },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id !== "income") return q.help;
  const people = 1 + (couple(a) ? 1 : 0) + (withChild(a) ? Number(a.children || 1) : 0);
  return `At least PLN ${(people * PER_PERSON).toLocaleString("en-US")} a month after tax for ${people} people.${a.joining === "child" ? " Add PLN 823 if a husband or wife already lives with them." : ""}`;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string) => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? "unmet" : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const noRoute = s === "none" || a.joining === "partner" || (a.joining === "parent" && NORMAL.includes(s));
  if (s === "none") add("A sponsor in Poland", "unmet", "Someone must be living in Poland legally first.");
  else if (a.joining === "partner") add("Unmarried partner", "unmet", "The route is for a husband or wife.");
  else if (a.joining === "parent" && NORMAL.includes(s)) add("Parents", "unmet", "Parents cannot join on this permit, except some protection cases.");
  else if (s === "eucitizen") add("Family of a Polish or EU citizen", "check", "Different, usually easier rules apply. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit decides this.");
  else if (s === "visa") add("A residence permit", "unmet", "A visa alone is not enough. A residence permit is needed first.");
  else if (s) add("A status that allows family", "met", "Your family has a route.");

  if (!noRoute) {
    yn(a.years, "Two years on permits", "Done.", "They need 2 years on permits before applying.");
    yn(a.latest, "Latest permit of 1 year or more", "Fine.", "The latest permit must be issued for at least 1 year.");
    if (a.recent === "yes") add("Income, home and insurance", "met", "Not tested if you apply within 6 months.");
    yn(a.age, "Children under 18", "Age is fine.", "Children aged 18 or over cannot join on this permit.");
    yn(a.income, "Enough income", "Income is fine.", "Income must reach the minimum before applying.");
    yn(a.home, "A home for the family", "Home is fine.", "Arrange a home first.");
    yn(a.insurance, "Health insurance", "Fine.", "Insurance is required.");
  }

  const documents =
    noRoute || a.joining === "parent" || !a.joining
      ? []
      : [
          `${a.joining === "child" ? "Birth" : "Marriage"} certificate, legalised, with sworn Polish translation${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          "Written consent of the family member in Nepal or abroad",
          "Passport copy and photos",
          "Sponsor's permit, income, home and insurance proof",
          "Sponsor applies on paper in Poland, then the visa",
        ];

  return score(c, noRoute, documents);
}
