// Norway guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  sk: {
    label: "UDI: family of a skilled worker (Nepali citizens)",
    url: "https://www.udi.no/en/want-to-apply/family-immigration/family-immigration-with-a-citizen-of-a-country-outside-the-eueea/?o=f&c=npl&f=npl",
  },
  st: {
    label: "UDI: family of a student (Nepali citizens)",
    url: "https://www.udi.no/en/want-to-apply/family-immigration/family-immigration-with-a-citizen-of-a-country-outside-the-eueea/?o=s&c=npl&f=npl",
  },
  age: {
    label: "UDI: the 24-year rule",
    url: "https://www.udi.no/en/word-definitions/requirement-to-be-at-least-24-years-old-in-applications-for-family-immigration/",
  },
  ap: {
    label: "UDI: legalising documents from Nepal",
    url: "https://www.udi.no/en/word-definitions/apostille-and-legalisation/?c=npl",
  },
  fee: { label: "UDI: fees", url: "https://www.udi.no/en/word-definitions/fees/" },
  inc: {
    label: "UDI: income requirement",
    url: "https://www.udi.no/en/important-messages/changed-income-requirement-in-family-immigration-cases/",
  },
  nw: {
    label: "Norway in India: residence permits, Nepal residents",
    url: "https://www.norway.no/en/india/services-info/visitors-visa-res-permit/res-permit/",
  },
  wt: {
    label: "UDI: waiting time",
    url: "https://www.udi.no/en/word-definitions/guide-to-case-processing-times-in-family-immigration-cases/?go=2&c=npl",
  },
  fm: { label: "UDI: forms", url: "https://www.udi.no/en/word-definitions/forms/" },
  cl: {
    label: "UDI: checklists",
    url: "https://www.udi.no/en/word-definitions/checklists-which-explain-which-documents-you-must-hand-in-with-your-application/",
  },
};

export const ALERT = {
  title: "Both of you are usually expected to be 24",
  body: "UDI applies a 24-year age rule to many spouse cases. It does not apply to some couples who were married, or lived together over two years, before either moved to Norway. Check this before you pay the fee.",
  source: S.age,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "Skilled worker, student or other. The rules differ.",
  },
  {
    step: "Legalise your certificates",
    detail: "Nepal Ministry of Foreign Affairs, with translation.",
  },
  {
    step: "Apply online and pay",
    detail: "On UDI's Application Portal. You get a cover letter.",
  },
  {
    step: "Book VFS in Kathmandu",
    detail: "Sign the cover letter and collect the checklist papers.",
  },
  {
    step: "Hand in documents",
    detail: "Originals, stamped copies and passport.",
  },
  {
    step: "Wait for UDI",
    detail: "Do not travel until the permit is granted.",
  },
  {
    step: "Travel and meet the police",
    detail: "Book within 7 days of arriving.",
  },
];

export const SPONSOR = [
  {
    text: "Permit that allows family",
    detail: "Or an application for one.",
  },
  {
    text: "Age 24",
    detail: "Unless the couple is exempt.",
  },
  {
    text: "Income",
    detail: "NOK 436,957 a year, or NOK 368,683 for students.",
  },
  {
    text: "Study time left",
    detail: "Students need at least one year left.",
  },
  {
    text: "Income documents",
    detail: "As your checklist asks.",
  },
  {
    text: "Passport copy",
    detail: "All used pages.",
  },
];

export const APPLICANT = [
  {
    text: "Signed cover letter",
    detail: "From the online application.",
  },
  {
    text: "Passport",
    detail: "Original, with copies of used pages.",
  },
  {
    text: "Photos",
    detail: "As the checklist asks.",
  },
  {
    text: "Marriage certificate",
    detail: "Original, legalised at Nepal MOFA.",
  },
  {
    text: "Translation",
    detail: "Norwegian or English, by a certified translator.",
  },
  {
    text: "Stamped copies",
    detail: "By the authorities or a notary public.",
  },
  {
    text: "Fees",
    detail: "UDI fee online, and the VFS service fee.",
  },
];

export const SOURCES = [S.sk, S.st, S.nw, S.ap];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "UDI asks for legalisation in the country of issue.",
  },
  {
    step: "Translation",
    detail: "Into Norwegian or English. The translator's name and date must show.",
  },
  {
    step: "Copies",
    detail: "Have them stamped by the authorities or a notary public.",
  },
];

export const CIVIL_SOURCE = [S.ap];

export const INCOME: [string, string][] = [
  ["Income: sponsor is a skilled worker", "NOK 436,957 a year before tax"],
  [
    "Income: sponsor is a student",
    "NOK 368,683 a year before tax. Loans, grants and savings can count",
  ],
  ["UDI fee, adult", "NOK 11,900"],
  ["UDI fee, child under 18", "NOK 5,950"],
  ["VFS service fee in Nepal", "27 euros per applicant"],
  ["Income amount changes", "UDI adjusts it in May"],
];

export const INCOME_SOURCE = [S.sk, S.st, S.inc, S.fee, S.nw];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "Some spouses may apply for an entry visa while UDI decides. The conditions are strict.",
  "Nepalis can ask VFS in Kathmandu about visit visas.",
];

export const VISIT_SOURCE = [S.nw];

export const OFFICIAL_FORMS = [
  {
    label: "UDI: apply for family immigration",
    url: "https://www.udi.no/en/want-to-apply/family-immigration/family-immigration-with-a-citizen-of-a-country-outside-the-eueea/",
  },
  {
    label: "UDI: checklists",
    url: "https://www.udi.no/en/word-definitions/checklists-which-explain-which-documents-you-must-hand-in-with-your-application/",
  },
  {
    label: "UDI: forms (declaration, consent, guarantee)",
    url: "https://www.udi.no/en/word-definitions/forms/",
  },
  {
    label: "Norway in India: how Nepalis hand in",
    url: "https://www.norway.no/en/india/services-info/visitors-visa-res-permit/res-permit/",
  },
];

export const VERIFY = [
  "Your own UDI checklist, shown after you register.",
  "Whether the 24-year rule applies to you.",
  "The fee and income amount on the day you pay.",
  "How long you have to hand in papers after registering.",
  "The VFS appointment and service fee in Kathmandu.",
];
