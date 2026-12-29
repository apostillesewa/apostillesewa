// Netherlands guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  p: {
    label: "IND: partner requirements",
    url: "https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner/check-the-requirements",
  },
  f: {
    label: "IND form B07001E: married or registered partner",
    url: "https://ind.nl/en/forms/b07001e.pdf",
  },
  ex: {
    label: "IND: civic integration exam abroad",
    url: "https://ind.nl/en/civic-integration-exam-abroad",
  },
  nep: {
    label: "NetherlandsWorldwide: exam and Nepal",
    url: "https://www.netherlandsworldwide.nl/civic-integration-exam-abroad/nepal",
  },
  ind: {
    label: "NetherlandsWorldwide: exam in India",
    url: "https://www.netherlandsworldwide.nl/civic-integration-exam-abroad/india",
  },
  mn: {
    label: "NetherlandsWorldwide: MVV and Nepal",
    url: "https://www.netherlandsworldwide.nl/visa-the-netherlands/mvv-long-stay/apply-nepal",
  },
  mi: {
    label: "NetherlandsWorldwide: MVV in India",
    url: "https://www.netherlandsworldwide.nl/visa-the-netherlands/mvv-long-stay/apply-india",
  },
  leg: {
    label: "NetherlandsWorldwide: documents from Nepal",
    url: "https://www.netherlandsworldwide.nl/legalisation/foreign-documents/nepal",
  },
  inc: {
    label: "IND: required income amounts",
    url: "https://ind.nl/en/required-amounts-income-requirements",
  },
  y: {
    label: "IND: amounts for 2027",
    url: "https://ind.nl/en/news/fees-and-required-amounts-for-2027-known",
  },
  fee: { label: "IND: fees", url: "https://ind.nl/en/fees-costs-of-an-application" },
  oth: {
    label: "IND form 7518: other relatives (lists TB-exempt countries)",
    url: "https://ind.nl/en/forms/7518.pdf",
  },
  asy: {
    label: "IND: family reunification after asylum",
    url: "https://ind.nl/en/family-reunification",
  },
};

export const ALERT = {
  title: "No Dutch exam and no MVV sticker in Nepal",
  body: "Both are done outside Nepal, usually in India. Many partners must pass a Dutch exam before the sponsor applies. Partners of many workers and students are exempt.",
  source: S.nep,
};

export const PROCESS = [
  {
    step: "Check if the exam applies",
    detail: "It depends on the sponsor's permit and your situation.",
  },
  {
    step: "Pass the Dutch exam, if needed",
    detail: "Register and pay with DUO, then sit it in India.",
  },
  {
    step: "Legalise your certificates",
    detail: "Nepal Ministry of Foreign Affairs, with translation.",
  },
  {
    step: "Sponsor applies to the IND",
    detail: "In the Netherlands, for your MVV and residence permit together.",
  },
  {
    step: "Wait for the decision",
    detail: "Usually 90 days.",
  },
  {
    step: "Collect the MVV",
    detail: "At the Dutch mission named in the letter, within 3 months.",
  },
  {
    step: "Travel and register",
    detail: "Municipality registration and a TB test.",
  },
];

export const SPONSOR = [
  {
    text: "Status",
    detail: "Dutch citizen or holder of a residence permit that allows family.",
  },
  {
    text: "Age 21",
    detail: "18 if you married before the sponsor left to live in the Netherlands.",
  },
  {
    text: "Income",
    detail: "At least the IND amount, lasting long enough.",
  },
  {
    text: "Application",
    detail: "Partner form B07001E, or the employer's route.",
  },
  {
    text: "ID copies",
    detail: "Passport or residence permit.",
  },
  {
    text: "Same address",
    detail: "You will live and register together.",
  },
];

export const APPLICANT = [
  {
    text: "Passport",
    detail: "All pages with travel stamps copied.",
  },
  {
    text: "Marriage certificate",
    detail: "Legalised at Nepal MOFA, translated if in Nepali.",
  },
  {
    text: "Dutch exam result",
    detail: "No more than 1 year old, unless exempt.",
  },
  {
    text: "Antecedents certificate",
    detail: "A declaration about offences, from age 12.",
  },
  {
    text: "TB test declaration",
    detail: "Nepal is not on the exempt list.",
  },
  {
    text: "For the MVV",
    detail: "Passport valid 6 months with 2 empty pages, and a photo.",
  },
  {
    text: "IND approval letter",
    detail: "Copy of the positive decision.",
  },
];

export const SOURCES = [S.p, S.f, S.ex, S.mi, S.oth];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Complete, with names matching the passports.",
  },
  {
    step: "Translation",
    detail: "Sworn translation into Dutch, English, French or German.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Legalise the original and the translation.",
  },
  {
    step: "No Dutch embassy stamp listed",
    detail: "NetherlandsWorldwide says the Ministry step is enough for use in the Netherlands.",
  },
];

export const CIVIL_SOURCE = [S.leg];

export const INCOME: [string, string][] = [
  [
    "Sponsor income, applications up to 31 December 2026",
    "2,337.00 euros gross a month without holiday allowance",
  ],
  [
    "Sponsor income, January to June 2027",
    "2,385.00 euros gross a month without holiday allowance",
  ],
  [
    "IND application fee",
    "254 euros in 2026. It rises 3.6% on 1 January 2027, to about 263 euros. Check IND before you pay",
  ],
  ["Dutch exam fee", "150 euros, paid to DUO"],
  ["MVV processing", "Up to 10 working days"],
  ["Nepal and India costs", "Translation, travel, stay and courier are extra"],
];

export const INCOME_SOURCE = [S.inc, S.y, S.fee, S.ind, S.mi];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "A visit visa does not replace the MVV for living together.",
  "Ask the Dutch mission or its visa provider where to file a visit visa from Nepal.",
];

export const VISIT_SOURCE = [S.mn];

export const OFFICIAL_FORMS = [
  {
    label: "IND partner form B07001E (married or registered)",
    url: "https://ind.nl/en/forms/b07001e.pdf",
  },
  {
    label: "IND: check the partner requirements",
    url: "https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner/check-the-requirements",
  },
  {
    label: "Register for the exam and study",
    url: "https://www.naarnederland.nl/en/the-exam",
  },
  {
    label: "MVV appointment in India",
    url: "https://www.netherlandsworldwide.nl/visa-the-netherlands/mvv-long-stay/apply-india",
  },
];

export const VERIFY = [
  "Whether your partner is exempt from the Dutch exam.",
  "The fee and income amount on the day the IND receives the application.",
  "That the embassy in New Delhi will take your exam and MVV as a Nepali not living in India.",
  "The latest form on ind.nl.",
];
