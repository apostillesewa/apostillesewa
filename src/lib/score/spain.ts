// Spain family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: Royal Decree 1155/2024, Spain's Migration Ministry, our Spain guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const NORMAL = ["residence", "qualified", "longterm"];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both" || a.joining === "partner";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const parent = (a: Answers) => a.joining === "parent";
const longtermParent = (a: Answers) => parent(a) && a.sponsor === "longterm";
const family = (a: Answers) => NORMAL.includes(a.sponsor) && (couple(a) || withChild(a) || longtermParent(a));
const relatives = (a: Answers) =>
  (couple(a) ? 1 : 0) + (withChild(a) ? Number(a.children || 1) : 0) + (parent(a) ? Number(a.parents || 1) : 0);

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Spain hold?",
    ne: "स्पेनमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "residence", label: "Residence permit (with or without work)" },
      { id: "qualified", label: "EU Blue Card, highly qualified, researcher or digital nomad permit" },
      { id: "longterm", label: "Long-term residence" },
      { id: "student", label: "Student stay" },
      { id: "spanish", label: "Spanish citizenship" },
      { id: "eucitizen", label: "Another EU citizenship" },
      { id: "refugee", label: "Refugee or asylum status" },
      { id: "none", label: "Nobody is in Spain yet" },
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
  { id: "stable", title: "Is your partnership registered, or have you lived together for 12 months, or do you have a child together?", ne: "पार्टनरसिप दर्ता छ, वा १२ महिना सँगै बसेको छ, वा साझा बच्चा छ?", options: YES_NO_UNSURE, when: (a) => family(a) && a.joining === "partner" },
  { id: "year", title: "Have they lived legally in Spain for 1 year, and applied to renew for at least another year?", ne: "स्पेनमा १ वर्ष बसेर थप १ वर्षको लागि नवीकरण आवेदन दिएको छ?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "residence" },
  { id: "children", title: "How many children should join?", ne: "कति जना बच्चा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4 or more" }], when: (a) => family(a) && withChild(a) },
  { id: "age", title: "Is every child under 18, or an adult child with a disability who depends on them?", ne: "सबै बच्चा १८ मुनिका, वा आश्रित अपाङ्गता भएका हुन्?", options: YES_NO, when: (a) => family(a) && withChild(a) },
  { id: "parents", title: "How many parents should join?", ne: "कति जना आमाबुबा?", options: [{ id: "1", label: "1" }, { id: "2", label: "2" }], when: (a) => family(a) && parent(a) },
  { id: "dependent", title: "Are the parents over 65 and supported by them?", ne: "आमाबुबा ६५ वर्ष नाघेका र उहाँमाथि आश्रित हुनुहुन्छ?", options: YES_NO_UNSURE, when: longtermParent },
  { id: "income", title: "Do they earn enough every month?", ne: "मासिक आम्दानी पुग्छ?", options: YES_NO_UNSURE, when: family },
  { id: "home", title: "Can they get a housing report showing the home is large enough?", ne: "घर पर्याप्त छ भन्ने हाउजिङ रिपोर्ट पाउन सकिन्छ?", help: "The region or town hall issues it. It is valid for six months.", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor !== "qualified" },
  { id: "insurance", title: "Will the family have health cover in Spain?", ne: "परिवारको स्वास्थ्य बीमा हुन्छ?", options: YES_NO_UNSURE, when: family },
  { id: "certificate", title: "Do you have the marriage, partnership or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) || longtermParent(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id !== "income") return q.help;
  if (a.sponsor === "qualified") return "This permit has its own income amounts. We confirm them for you.";
  const n = relatives(a);
  const amount = (600 + 300 * n).toLocaleString("en-US");
  return `About €${amount} a month to bring ${n} ${n === 1 ? "relative" : "relatives"}.${withChild(a) ? " A lower amount can apply where children are involved." : ""}`;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string, onNo: Condition["state"] = "unmet") => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? onNo : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const otherRules = s === "spanish" || s === "eucitizen" || s === "student" || s === "refugee" || s === "unsure";
  const noParents = parent(a) && s === "residence";
  const noRoute = s === "none" || noParents;
  if (s === "none") add("A sponsor in Spain", "unmet", "Someone must be living in Spain legally first.");
  else if (noParents) add("Parents", "unmet", "Parents can usually join only after long-term residence.");
  else if (s === "spanish" || s === "eucitizen") add("Family of a Spanish or EU citizen", "check", "Different, usually easier rules apply. We check them for you.");
  else if (s === "student") add("Family of a student", "check", "Students use different rules. We check whether family can come with you.");
  else if (s === "refugee") add("Family of a protected person", "check", "A separate procedure applies. We check it for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit decides this.");
  else if (parent(a) && s === "qualified") add("Parents", "check", "Possible in some cases on this permit. We check yours.");
  else if (s) add("A status that allows family", "met", s === "qualified" ? "No one-year wait on this permit." : "Your family has a route.");

  if (!noRoute && !otherRules) {
    yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18.");
    yn(a.stable, "Proof of partnership", "Partner can be included.", "An unregistered partner needs 12 months together or a child together.");
    yn(a.year, "One year and renewal requested", "Done.", "They need 1 year and a renewal request first.");
    if (a.age) add("Children", a.age === "yes" ? "met" : "unmet", a.age === "yes" ? "Age is fine." : "Adult children cannot usually join.");
    yn(a.dependent, "Parents over 65 and dependent", "Parents can be included.", "Other parents join only in exceptional cases.", "check");
    yn(a.income, "Enough income", "Income is fine.", withChild(a) ? "A lower amount can apply with children. We check it." : "Income must reach the minimum before applying.", withChild(a) ? "check" : "unmet");
    yn(a.home, "Suitable home", "Home is fine.", "Arrange a larger home first.");
    yn(a.insurance, "Health cover", "Fine.", "Health cover is required.");
  }

  const documents =
    noRoute || otherRules || !a.joining || (parent(a) && s !== "longterm")
      ? []
      : [
          `${parent(a) || a.joining === "child" ? "Birth" : a.joining === "partner" ? "Partnership or cohabitation" : "Marriage"} proof, legalised, with Spanish translation${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          "Passport and photo for each person",
          "Police and medical certificates for adults",
          s === "qualified" ? "Sponsor's permit, income and insurance proof" : "Sponsor's permit, income, housing and insurance proof",
          s === "qualified" ? "We confirm where to file for this permit" : "Sponsor applies in Spain first, then the visa",
        ];

  return score(c, noRoute, documents);
}
