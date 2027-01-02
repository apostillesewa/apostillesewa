// Denmark family eligibility. Used in the browser (result) and on the server (lead summary).
// Two routes: family reunification (Danish/Nordic citizen, permanent residence over 3 years)
// and accompanying family (work permit, PhD). Sources: New to Denmark (nyidanmark.dk).
import { EU_RESULT, PASSPORT_QUESTIONS, TIMING_QUESTION, YES_NO_UNSURE, askable, score, type Answers, type Condition, type Question, type Result } from "./common";

export const CHECKED = "2 January 2027";
/** 2026 level. The 2027 figure changes on 1 January: recheck on the official page. */
export const GUARANTEE = "DKK 61,709";

const YES_NO = YES_NO_UNSURE.slice(0, 2);
const NATIONAL = ["citizen", "pr3"];
const ACCOMPANY = ["work", "phd"];
const couple = (a: Answers) => ["spouse", "both", "partner"].includes(a.joining);
const withChild = (a: Answers) => a.joining === "child" || a.joining === "both";
// Couples of a citizen or long-term resident: the strict spouse rules.
const strict = (a: Answers) => NATIONAL.includes(a.sponsor) && couple(a);
const abroad = (a: Answers) => ACCOMPANY.includes(a.sponsor) && !!a.joining && a.joining !== "parent";

const POINTS = ["sWork", "sSchool", "aLanguage", "aWork", "aStudy"];

export const QUESTIONS: Question[] = [
  ...PASSPORT_QUESTIONS,
  {
    id: "sponsor",
    title: "Who is the person in Denmark?",
    ne: "डेनमार्कमा हुनुहुनेको स्थिति के हो?",
    options: [
      { id: "work", label: "On a work permit" },
      { id: "phd", label: "PhD student" },
      { id: "studentNew", label: "Bachelor's or master's student, applied from 1 October 2026" },
      { id: "studentOld", label: "Bachelor's or master's student, applied before 1 October 2026" },
      { id: "pr3", label: "Permanent residence for more than 3 years" },
      { id: "pr", label: "Permanent residence for 3 years or less" },
      { id: "citizen", label: "Danish or Nordic citizen" },
      { id: "refugee", label: "Refugee or protection status" },
      { id: "eucitizen", label: "Another EU citizen" },
      { id: "none", label: "Nobody is in Denmark yet" },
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
  { id: "age24", title: "How old are you both?", ne: "तपाईं दुवैको उमेर कति भयो?", options: [{ id: "yes", label: "Both 24 or older" }, { id: "soon", label: "The younger one is between 23½ and 24" }, { id: "no", label: "One of us is under 23½" }], when: strict },
  { id: "adults", title: "Are you both 18 or older?", ne: "दुवै जना १८ वर्ष पुगेको हो?", options: YES_NO, when: (a) => ACCOMPANY.includes(a.sponsor) && couple(a) },
  { id: "kids", title: "Are all the children under 15?", ne: "सबै बच्चा १५ वर्ष मुनिका छन्?", options: YES_NO, when: (a) => [...NATIONAL, "pr"].includes(a.sponsor) && withChild(a) },
  { id: "kidsAcc", title: "Are all the children under 18?", ne: "सबै बच्चा १८ वर्ष मुनिका छन्?", options: YES_NO, when: (a) => ACCOMPANY.includes(a.sponsor) && withChild(a) },
  { id: "shared", title: "Have you lived at the same address for at least 18 months?", ne: "१८ महिनादेखि एउटै ठेगानामा बस्नुभएको छ?", options: YES_NO_UNSURE, when: (a) => (NATIONAL.includes(a.sponsor) || ACCOMPANY.includes(a.sponsor)) && a.joining === "partner" },
  { id: "visit", title: "Has your family member visited Denmark at least once?", ne: "परिवारको सदस्य पहिले डेनमार्क गएको छ?", options: YES_NO, when: strict },
  { id: "danish", title: "Has the person in Denmark passed Prøve i Dansk 3, or worked 5 years full-time using Danish?", ne: "डेनिश भाषा (PD3) पास, वा डेनिश प्रयोग गरी ५ वर्ष काम गर्नुभएको?", options: YES_NO_UNSURE, when: strict },
  { id: "sWork", title: "Has the person in Denmark worked full-time there for at least 5 years?", ne: "डेनमार्कमा ५ वर्ष पूर्णकालीन काम गर्नुभएको?", options: YES_NO_UNSURE, when: strict },
  { id: "sSchool", title: "Did the person in Denmark study at least 6 years, including 1 year after primary school?", ne: "कम्तीमा ६ वर्ष पढ्नुभएको (१ वर्ष प्राथमिक तहभन्दा माथि)?", options: YES_NO_UNSURE, when: strict },
  { id: "aLanguage", title: "Has the family member passed an English B1 test, or Prøve i Dansk 1?", ne: "आउने व्यक्तिले अंग्रेजी B1 वा डेनिश टेस्ट १ पास गर्नुभएको?", options: YES_NO_UNSURE, when: strict },
  { id: "aWork", title: "Has the family member worked full-time for 3 of the last 5 years?", ne: "पछिल्लो ५ वर्षमा ३ वर्ष पूर्णकालीन काम गर्नुभएको?", options: YES_NO_UNSURE, when: strict },
  { id: "aStudy", title: "Has the family member completed at least 1 year of vocational or higher education?", ne: "कम्तीमा १ वर्षको व्यावसायिक वा उच्च शिक्षा पूरा गर्नुभएको?", options: YES_NO_UNSURE, when: strict },
  { id: "support", title: "Has the person in Denmark lived without public assistance for the last 3 years?", ne: "पछिल्लो ३ वर्षमा सरकारी सहायता लिनुभएको छैन?", options: YES_NO_UNSURE, when: strict },
  { id: "guarantee", title: `Can they set aside about ${GUARANTEE} as a bank guarantee?`, ne: "बैंक ग्यारेन्टीको रकम राख्न सक्नुहुन्छ?", options: YES_NO_UNSURE, when: strict },
  { id: "funds", title: "Can they show DKK 7,426 a month for each family member, for up to 12 months?", ne: "परिवारका लागि आवश्यक रकम देखाउन सक्नुहुन्छ?", options: YES_NO_UNSURE, when: (a) => a.sponsor === "phd" && abroad(a) },
  { id: "home", title: "Do they have their own home that is big enough?", ne: "ठूलो र आफ्नै (वा भाडाको) घर छ?", options: YES_NO_UNSURE, when: strict },
  { id: "together", title: "Will the family live at the same address in Denmark?", ne: "डेनमार्कमा परिवार एउटै घरमा बस्ने हो?", options: YES_NO_UNSURE, when: abroad },
  { id: "certificate", title: "Do you have the marriage or birth certificate?", ne: "विवाह वा जन्म दर्ता प्रमाणपत्र छ?", options: YES_NO, when: (a) => ["spouse", "child", "both"].includes(a.joining) },
  TIMING_QUESTION,
];

export const visibleQuestions = (a: Answers) => askable(QUESTIONS, a);

export function helpFor(q: Question, a: Answers) {
  if (q.id === "home") return "Normally no more than 2 people per room, or 20 m² for each person, and not in a listed area.";
  if (q.id === "guarantee") return "This is the 2026 level. The amount changes each January, and you pay it only when asked.";
  if (q.id === "funds") return a.joining === "spouse" ? "For one family member, at most DKK 89,112." : q.help;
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
  const parent = a.joining === "parent";
  if (s === "none") add("A sponsor in Denmark", "unmet", "Someone must be living in Denmark legally first.");
  else if (s === "studentNew") add("A status that allows family", "unmet", "Bachelor's and master's students who applied from 1 October 2026 generally cannot bring family.");
  else if (parent) add("Parents", "unmet", "Denmark lets parents join only in very special situations. A visit visa is usually the realistic choice.");
  else if (s === "studentOld") add("Old student rules", "check", "Older rules may still apply. We check your application date.");
  else if (s === "refugee") add("Family of a refugee", "check", "Special rules apply. We check them for you.");
  else if (s === "eucitizen") add("Family of an EU citizen", "check", "EU rules apply, which are different. We check them for you.");
  else if (s === "unsure") add("A status that allows family", "check", "The exact permit card decides this.");
  else if (s === "pr") {
    if (couple(a)) add("Permanent residence for more than 3 years", "unmet", "A husband, wife or partner normally waits until the sponsor has had it for more than 3 years.");
    else if (a.joining) add("A status that allows family", "check", "Children have their own rules. We check yours.");
  } else if (s) add("A status that allows family", "met", ACCOMPANY.includes(s) ? "Your family can apply as accompanying family." : "Your family has a reunification route.");

  if (!parent) {
    yn(a.age24 === "soon" ? "yes" : a.age24, "Both 24 or older", a.age24 === "soon" ? "You may already send the application." : "Age is fine.", "Wait until the younger one is 23½.");
    yn(a.adults, "Both 18 or older", "Age is fine.", "Both must be 18.");
    yn(a.kids, "Children under 15", "Age is fine. If they live with another carer abroad, apply within 3 months.", "Older children are accepted only in limited cases.");
    yn(a.kidsAcc, "Children under 18", "Age is fine.", "Children must be under 18.");
    yn(a.shared, "Shared address for 18 months", "Keep rent papers and letters as proof.", "A shared home, or a marriage, is needed.");
    yn(a.visit, "Visited Denmark once", "Visit done.", "A visit is normally needed first. A visa can be refused, so plan early.");
    yn(a.danish, "Sponsor's Danish (compulsory)", "Compulsory point met.", "Prøve i Dansk 3, or 5 years of work using Danish, is compulsory.");
    if (a.danish) {
      const yes = POINTS.filter((k) => a[k] === "yes").length;
      const maybe = POINTS.filter((k) => a[k] === "unsure").length;
      add("3 of 5 integration points", yes >= 3 ? "met" : yes + maybe >= 3 ? "check" : "unmet", `You have ${yes} of the 3 points needed.`);
    }
    yn(a.support, "No public assistance for 3 years", "Fine.", "This normally has to be met first.");
    yn(a.guarantee, `Bank guarantee of about ${GUARANTEE}`, "Ready when asked.", "This money is normally needed.");
    yn(a.funds, "Money for the family", "Enough to show.", "The funds must be shown.");
    yn(a.home, "Home big enough", "Home is fine.", "Arrange a large enough home first.");
    yn(a.together, "Living together in Denmark", "Fine.", "The family is expected to live together.");
  }

  const certificate =
    a.joining === "partner"
      ? "Proof of a shared address, such as rent papers and letters"
      : `${a.joining === "child" ? "Birth" : "Marriage"} certificate, attested by MOFA and the Danish Embassy${a.certificate === "no" ? " (get this first)" : ""}`;
  const documents = a.joining && !parent
    ? [
        certificate,
        ...(a.joining === "both" ? ["Birth certificate for each child"] : []),
        "Passport copy of all pages, for each person",
        "Application form and fee receipt",
        "Sponsor's residence permit or citizenship proof, and home papers",
      ]
    : [];

  return score(c, s === "none" || s === "studentNew" || parent, documents);
}
