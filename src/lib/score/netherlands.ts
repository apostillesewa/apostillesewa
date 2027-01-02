// Netherlands family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: IND requirement and amount pages, our Netherlands guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const ASYLUM = ["refugee", "subsidiary"];
const NORMAL = ["dutch", "work", "student", "permanent", ...ASYLUM];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both" || a.joining === "partner";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
// After asylum only a married partner and minor children qualify.
const family = (a: Answers) =>
  NORMAL.includes(a.sponsor) && (couple(a) || withChild(a)) && !(a.joining === "partner" && ASYLUM.includes(a.sponsor));
const needsIncome = (a: Answers) => family(a) && !(a.sponsor === "refugee" && a.recent === "yes");
const needsExam = (a: Answers) => family(a) && couple(a) && (a.sponsor === "dutch" || a.sponsor === "permanent");

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in the Netherlands hold?",
    ne: "नेदरल्याण्डमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "work", label: "Work, highly skilled migrant, Blue Card or researcher permit" },
      { id: "student", label: "Study permit" },
      { id: "permanent", label: "Permanent, long-term or family-based permit" },
      { id: "temporary", label: "Au pair, seasonal, working holiday or internship permit" },
      { id: "dutch", label: "Dutch citizenship" },
      { id: "eucitizen", label: "Another EU citizenship" },
      { id: "refugee", label: "Refugee status" },
      { id: "subsidiary", label: "Subsidiary protection" },
      { id: "none", label: "Nobody is in the Netherlands yet" },
      { id: "unsure", label: "Something else, or not sure" },
    ],
  },
  {
    id: "joining",
    title: "Who should join?",
    ne: "को जान चाहनुहुन्छ?",
    options: [
      { id: "spouse", label: "Husband, wife or registered partner" },
      { id: "child", label: "Children" },
      { id: "both", label: "Partner and children" },
      { id: "parent", label: "Parents or parents-in-law" },
      { id: "partner", label: "Partner, not married or registered" },
    ],
  },
  { id: "ages", title: "How old are you both?", ne: "दुवै जनाको उमेर कति छ?", options: [{ id: "adult21", label: "Both 21 or older" }, { id: "married18", label: "18 or older, and married before both lived in the Netherlands" }, { id: "no", label: "Neither of these" }], when: (a) => family(a) && couple(a) },
  { id: "real", title: "Can you show the relationship is real, and will you live at the same address?", ne: "सम्बन्ध वास्तविक हो भनी देखाउन सकिन्छ, र एउटै ठेगानामा बस्ने हो?", options: YES_NO_UNSURE, when: (a) => family(a) && a.joining === "partner" },
  { id: "age", title: "Is every child under 18?", ne: "सबै बच्चा १८ वर्षभन्दा मुनिका छन्?", options: YES_NO, when: (a) => family(a) && withChild(a) },
  { id: "recent", title: "Did they get refugee status less than 3 months ago?", ne: "रिफ्युजी स्टाटस पाएको ३ महिना भएको छैन?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "refugee" },
  { id: "waited", title: "Have they held subsidiary protection for 2 years or more?", ne: "यो सुरक्षा पाएको २ वर्ष भयो?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "subsidiary" },
  { id: "income", title: "Do they earn enough, and will it continue?", ne: "आम्दानी पुग्छ र निरन्तर रहन्छ?", options: YES_NO_UNSURE, when: needsIncome },
  { id: "home", title: "Do they have suitable housing for the family?", ne: "परिवारलाई उपयुक्त घर छ?", options: YES_NO_UNSURE, when: (a) => family(a) && a.sponsor === "subsidiary" },
  { id: "exam", title: "Has your partner passed the Dutch exam abroad in the last year?", ne: "डच भाषाको परीक्षा पास गर्नुभएको छ?", help: "Some people are exempt. Choose Not sure and we will check.", options: YES_NO_UNSURE, when: needsExam },
  { id: "certificate", title: "Do you have the marriage or birth certificate, or relationship proof?", ne: "विवाह, जन्म दर्ता वा सम्बन्धको प्रमाण छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id !== "income") return q.help;
  const base = "About €2,385 gross a month, without holiday pay (January to June 2027).";
  if (a.sponsor === "work") return `${base} Highly skilled migrants who meet their own salary level usually qualify.`;
  if (a.joining === "child") return `${base} A single parent may have a different amount, which we confirm.`;
  return base;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string, onNo: Condition["state"] = "unmet") => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? onNo : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const parents = a.joining === "parent" && NORMAL.includes(s);
  const asylumPartner = a.joining === "partner" && ASYLUM.includes(s);
  const noRoute = s === "none" || s === "temporary" || parents || asylumPartner;
  if (s === "none") add("A sponsor in the Netherlands", "unmet", "Someone must be living in the Netherlands legally first.");
  else if (s === "temporary") add("A permit that allows family", "unmet", "This type of permit does not allow family to join.");
  else if (parents) add("Parents", "unmet", "Parents can join only in rare hardship cases.");
  else if (asylumPartner) add("Unmarried partner", "unmet", "After asylum, only a married partner and minor children can join.");
  else if (s === "eucitizen") add("Family of an EU citizen", "check", "EU rules apply, which are easier. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit decides this.");
  else if (s) add("A status that allows family", "met", "Your family has a route.");

  if (!noRoute) {
    if (a.ages) add("Age of both partners", a.ages === "no" ? "unmet" : "met", a.ages === "no" ? "Both usually need to be 21." : "Age is fine.");
    yn(a.real, "A real relationship at one address", "Fine.", "The IND must see a real relationship and one address.");
    if (a.age) add("Children under 18", a.age === "yes" ? "met" : "unmet", a.age === "yes" ? "Age is fine." : "Adult children cannot usually join.");
    if (a.recent === "yes") add("Income", "met", "Not tested on the refugee route if you apply within 3 months.");
    yn(a.waited, "Two-year wait", "Done.", "They must wait 2 years first.");
    yn(a.income, "Enough income", "Income is fine.", a.joining === "child" ? "The amount for your case may differ. We check it." : "Income must reach the amount before applying.", a.joining === "child" ? "check" : "unmet");
    yn(a.home, "Suitable housing", "Home is fine.", "Arrange a home first.");
    if (a.exam) yn(a.exam, "Dutch exam", "Passed.", "Pass it before the sponsor applies, unless exempt.");
    else if (family(a) && couple(a) && (s === "work" || s === "student")) add("Dutch exam", "met", "Partners on your route are usually exempt.");
  }

  const documents =
    noRoute || a.joining === "parent" || !a.joining || (ASYLUM.includes(s) && !family(a))
      ? []
      : [
          `${a.joining === "child" ? "Birth certificate" : a.joining === "partner" ? "Relationship proof" : "Marriage certificate"}, legalised and translated${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          "Passport copies",
          "Declaration about past offences, and a TB test if needed",
          "Sponsor's income and permit papers",
          "Sponsor applies to the IND first, then you collect the entry visa",
        ];

  return score(c, noRoute, documents);
}
