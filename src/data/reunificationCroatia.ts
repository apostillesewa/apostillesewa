// Croatia guide content. Sources are linked on the page.

export const CHECKED = "27 December 2026";

const S = {
  law: {
    label: "Aliens Act amendment, NN 55/2026",
    url: "https://zakon.hr/c/nn/956779/nn-55-2026-(27.5.2026.),-zakon-o-izmjenama-i-dopunama-zakona-o-strancima",
  },
  means: {
    label: "Ministry of the Interior: means of subsistence",
    url: "https://mup.gov.hr/stranci-281595/281595",
  },
  mvep: {
    label: "Foreign Ministry: temporary residence",
    url: "https://mvep.gov.hr/consular-information-246396/temporary-residence-247155/247155",
  },
  eu: {
    label: "EU Immigration Portal",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-croatia_en",
  },
  vfs: {
    label: "VFS Global: Croatia from Nepal",
    url: "https://www.vfsglobal.com/one-pager/croatia/nepal/english/",
  },
};

export const ALERT = {
  title: "Most work permit holders must now wait two years",
  body: "Since 4 June 2026, a sponsor with a stay and work permit generally needs two years of continuous temporary stay. Some official English pages still say one year. A minor child may come earlier if both parents, or a single parent, hold such a permit. Families of seasonal and posted workers cannot use this route.",
  source: S.law,
};

export const PROCESS = [
  { step: "Check the dates", detail: "The sponsor's first residence date and permit type." },
  { step: "Legalise the papers", detail: "Marriage or birth certificates and police clearance." },
  {
    step: "Apply for temporary stay",
    detail: "Form 1a, usually at the Croatian Embassy for the applicant.",
  },
  { step: "Visa D", detail: "After approval, apply in person for the long-stay visa." },
  {
    step: "Arrive and register",
    detail: "Register the address, give biometrics and collect the card.",
  },
];

export const SPONSOR = [
  { text: "Two years of continuous temporary stay", detail: "Unless an exception applies." },
  { text: "Stay and work permit valid for at least a year", detail: "Issued or extended." },
  { text: "Enough income", detail: "See the monthly amounts below." },
  { text: "Proof of income", detail: "Such as the six latest payslips." },
  {
    text: "Enough living space",
    detail: "About 14 square metres for one person and 6 for each more.",
  },
  { text: "Copy of passport and residence permit" },
];

export const APPLICANT = [
  { text: "Form 1a and a colour photo", detail: "Ask which size: 30 x 45 or 35 x 45 mm." },
  { text: "Passport copy", detail: "Valid at least three months beyond the permit." },
  { text: "Marriage or birth certificate", detail: "Legalised and translated into Croatian." },
  { text: "Police clearance", detail: "Legalised, for the first application." },
  { text: "Health insurance" },
  { text: "Proof of fee payment" },
];

export const SOURCES = [S.mvep, S.eu];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  { step: "Embassy of Nepal, New Delhi", detail: "Attestation of the MOFA-attested paper." },
  {
    step: "Embassy of Croatia",
    detail: "Legalisation, submitted through VFS in Kathmandu for police certificates.",
  },
  { step: "Translation", detail: "Into Croatian, as the office requires." },
];

export const INCOME: [string, string][] = [
  ["Sponsor and spouse", "1,043.28 euros a month"],
  ["Sponsor, spouse and one child", "1,188.18 euros a month"],
  ["Sponsor, spouse and two children", "1,333.08 euros a month"],
];

export const INCOME_SOURCE = [S.means];

export const VISIT = [
  "A short visit visa allows up to 90 days. It does not give residence or a right to work.",
  "The sponsor can sign a Letter of Guarantee if their stay permit covers the whole visit.",
  "The guarantor's signature is certified by a notary, with proof of income or funds.",
  "The visitor must show they will return. A visa can be refused.",
];

export const VERIFY = [
  "The waiting period for your permit type, and the date your own stay began.",
  "The required papers for your case with the Embassy or police administration.",
  "Whether marriage and birth certificates follow the same legalisation route as police certificates.",
  "Where Nepali applicants hand in Form 1a, and the fees in rupees.",
  "The income figures, which change every year.",
];

export const VISIT_SOURCE = [S.vfs];
