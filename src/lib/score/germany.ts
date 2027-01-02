// Germany family eligibility. Used in the browser (result) and on the server (lead summary).
// Sources: German Embassy Kathmandu, EU Immigration Portal, Make it in Germany, our Germany guide.
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
const YES_NO = YES_NO_UNSURE.slice(0, 2);
const SKILLED = ["bluecard", "skilled"];
const TEMPORARY = ["skilled", "student", "other"];
const NORMAL = [...SKILLED, "student", "other", "settlement", "german", "refugee"];
const couple = (a: Answers) => a.joining === "spouse" || a.joining === "both";
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
const parent = (a: Answers) => a.joining === "parent";
const nuclear = (a: Answers) => NORMAL.includes(a.sponsor) && (couple(a) || withChild(a));
const skilledParent = (a: Answers) => parent(a) && SKILLED.includes(a.sponsor);
// A1 is not needed for Blue Card spouses, or for skilled-worker and refugee marriages that already existed.
const askBefore = (a: Answers) => couple(a) && (a.sponsor === "skilled" || a.sponsor === "refugee");
const needsA1 = (a: Answers) =>
  couple(a) && NORMAL.includes(a.sponsor) && a.sponsor !== "bluecard" && !(askBefore(a) && a.before === "yes");
// No income test for German families or refugees who apply in time.
const needsIncome = (a: Answers) => (nuclear(a) && !["german", "refugee"].includes(a.sponsor)) || (skilledParent(a) && a.newPermit !== "no");
const needsHome = (a: Answers) => nuclear(a) && ["skilled", "student", "other", "settlement"].includes(a.sponsor);

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "What does the person in Germany hold?",
    ne: "जर्मनीमा हुनुहुनेसँग कुन अनुमति छ?",
    options: [
      { id: "bluecard", label: "EU Blue Card or ICT card" },
      { id: "skilled", label: "Skilled worker or researcher permit" },
      { id: "student", label: "Student residence permit" },
      { id: "other", label: "Another temporary residence permit" },
      { id: "settlement", label: "Permanent (settlement) permit" },
      { id: "german", label: "German citizenship" },
      { id: "eucitizen", label: "Another EU citizenship" },
      { id: "refugee", label: "Refugee or asylum status" },
      { id: "subsidiary", label: "Subsidiary protection" },
      { id: "none", label: "Nobody is in Germany yet" },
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
  { id: "validity", title: "Is their permit valid for 2 years or more, or did you marry before they got it and they will stay over a year?", ne: "पर्मिट २ वर्ष वा बढीको छ, वा पर्मिट पाउनुअघि नै विवाह भएको थियो?", options: YES_NO_UNSURE, when: (a) => TEMPORARY.includes(a.sponsor) && couple(a) },
  { id: "adults", title: "Are you both 18 or older?", ne: "दुवै जना १८ वर्ष पुगेको हो?", options: YES_NO, when: (a) => NORMAL.includes(a.sponsor) && couple(a) },
  { id: "before", title: "Were you already married when they moved to Germany?", ne: "जर्मनी जानुअघि नै विवाह भएको थियो?", options: YES_NO_UNSURE, when: askBefore },
  { id: "a1", title: "Does your husband or wife have the German A1 certificate?", ne: "जर्मन भाषा A1 प्रमाणपत्र छ?", options: YES_NO, when: needsA1 },
  { id: "age", title: "How old is your oldest child?", ne: "जेठो बच्चाको उमेर कति भयो?", options: [{ id: "under16", label: "Under 16" }, { id: "teen", label: "16 or 17" }, { id: "adult", label: "18 or older" }], when: (a) => NORMAL.includes(a.sponsor) && withChild(a) },
  { id: "teenRule", title: "Will the child move together with the parents, or have German C1?", ne: "बच्चा आमाबुबासँगै जाने हो, वा जर्मन C1 छ?", options: YES_NO_UNSURE, when: (a) => ["skilled", "student", "other", "settlement"].includes(a.sponsor) && withChild(a) && a.age === "teen" },
  { id: "newPermit", title: "Was their Blue Card or skilled-worker permit first issued on or after 1 March 2024?", ne: "पहिलो पटक १ मार्च २०२४ पछि पर्मिट पाएको हो?", options: YES_NO_UNSURE, when: skilledParent },
  { id: "income", title: "Can the family live on their income, without public money?", ne: "सरकारी सहायता बिना परिवार पाल्न सक्ने आम्दानी छ?", options: YES_NO_UNSURE, when: needsIncome },
  { id: "home", title: "Do they have a home with enough space for everyone?", ne: "सबैका लागि पर्याप्त ठूलो घर छ?", options: YES_NO_UNSURE, when: needsHome },
  { id: "insurance", title: "Can you arrange health insurance for the parents?", ne: "आमाबुबाको स्वास्थ्य बीमा गर्न सक्नुहुन्छ?", options: YES_NO_UNSURE, when: (a) => skilledParent(a) && a.newPermit !== "no" },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => couple(a) || withChild(a) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id === "income")
    return "Germany has no single figure. As a floor, a couple needs about €1,012 a month after tax, plus rent and insurance, and more for each child. The local office decides.";
  if (q.id === "home") return "A common guide is 12 m² for each person aged 6 or over, and 10 m² for a younger child.";
  if (q.id === "a1") return a.sponsor === "german" ? "Needed for spouses of German citizens too, with a few exceptions." : q.help;
  return q.help;
}

export function assess(a: Answers): Result {
  if (a.nationality === "eu") return EU_RESULT;
  const c: Condition[] = [];
  const add = (label: string, state: Condition["state"], note: string) => c.push({ label, state, note });
  const yn = (v: string | undefined, label: string, ok: string, bad: string, onNo: Condition["state"] = "unmet") => {
    if (v) add(label, v === "yes" ? "met" : v === "no" ? onNo : "check", v === "yes" ? ok : v === "no" ? bad : "We need to check this with you.");
  };

  const s = a.sponsor;
  const partner = a.joining === "partner";
  const noParents = parent(a) && NORMAL.includes(s) && !SKILLED.includes(s);
  if (s === "none") add("A sponsor in Germany", "unmet", "Someone must be living in Germany legally first.");
  else if (partner) add("Unmarried partner", "unmet", "The route is for a husband, wife or registered partner.");
  else if (noParents) add("Parents", "unmet", "Parents can join mainly Blue Card and skilled-worker holders. Otherwise only in hardship cases.");
  else if (s === "subsidiary") add("Subsidiary protection", "unmet", "Family reunification is suspended until 23 July 2027, except in hardship cases.");
  else if (s === "eucitizen") add("Family of an EU citizen", "check", "EU rules apply, which are easier. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit card decides this.");
  else if (s) add("A status that allows family", "met", s === "refugee" ? "Apply within 3 months of recognition to avoid the income and home tests." : "Your family has a route.");

  if (!partner && !noParents) {
    if (a.validity) yn(a.validity, "Permit long enough", "Fine.", "The permit usually has to meet this first.");
    yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18.");
    if (couple(a) && s === "bluecard") add("German language", "met", "No A1 needed before arrival.");
    else if (askBefore(a) && a.before === "yes") add("German language", "met", "Exempt, because you were married before the move.");
    else yn(a.a1, "German A1", "Certificate ready. It should be under a year old.", "Pass A1 first. It must be handed in with the application.");
    if (withChild(a) && a.age) {
      if (a.age === "under16") add("Child's age", "met", "Under 16 can join.");
      else if (a.age === "adult") add("Child's age", "unmet", "Adult children join only in hardship cases.");
      else if (["german", "refugee", "bluecard"].includes(s)) add("Child's age", "met", "No German test for this child.");
      else yn(a.teenRule, "Rule for ages 16 and 17", "Fine.", s === "skilled" ? "Some skilled-worker permits are exempt. We check yours." : "German C1 or moving together is normally needed.", s === "skilled" ? "check" : "unmet");
    }
    yn(a.newPermit, "Permit from 1 March 2024", "Parents can be included.", "Parents of holders of older permits cannot join this way.");
    yn(a.income, "Enough income", "Income is fine.", "Income must be enough before applying.");
    yn(a.home, "Enough living space", "Home is fine.", s === "skilled" ? "Some skilled-worker permits are exempt. We check yours." : "Arrange a larger home first.", s === "skilled" ? "check" : "unmet");
    yn(a.insurance, "Health insurance for parents", "Arranged.", "Insurance is required.");
  }

  const documents =
    partner || noParents || !a.joining
      ? []
      : [
          parent(a)
            ? "Birth certificate showing the relationship, with translation"
            : `${a.joining === "child" ? "Birth" : "Marriage"} certificate with German or English translation${a.certificate === "no" ? " (get this first)" : ""}`,
          ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
          ...(couple(a) && a.a1 ? ["German A1 certificate"] : []),
          "Passport, photo and VIDEX application form for each person",
          "Sponsor's permit, passport and residence registration",
          "Health insurance for the first months",
          "Join the German Embassy Kathmandu waiting list early",
        ];

  return score(c, s === "none" || partner || noParents, documents);
}
