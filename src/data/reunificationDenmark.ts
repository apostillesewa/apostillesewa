// Denmark guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const NI = "https://www.nyidanmark.dk/en-GB/You-want-to-apply/";
const S = {
  spouse: {
    label: "New to Denmark: family reunification of a spouse or partner",
    url: `${NI}Family/Family-reunification/Spouse-or-cohabiting-partner`,
  },
  child: {
    label: "New to Denmark: family reunification of a child",
    url: `${NI}Family/Family-reunification/Child`,
  },
  students: {
    label: "New to Denmark: family of PhD students and others (student rule)",
    url: `${NI}Family/Accompanying-family-members/Accompanying-family---study-and-PhD`,
  },
  work: {
    label: "New to Denmark: accompanying family of a worker",
    url: `${NI}Family/Accompanying-family-members/Accompanying-family---work`,
  },
  form: {
    label: "Official spouse application form (FA1)",
    url: "https://nyidanmark.dk/-/media/Files/US/Application-forms/Fam-sam-1-gang/fa1_en.pdf",
  },
  nepal: {
    label: "Danish Ministry of Foreign Affairs: applicants from Nepal",
    url: "https://indien.um.dk/en/travel-and-residence/information-for-bhutanese-maldivians-and-sri-lankans",
  },
  vfs: {
    label: "VFS Global: Denmark applications from Nepal",
    url: "https://www.vfsglobal.com/one-pager/denmark/nepal/english/",
  },
  mofa: {
    label: "Nepal Department of Consular Services: attestation",
    url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
  },
  fee: {
    label: "Danish Embassy in India: 2026 consular fee list",
    url: "https://um.dk/media/xhch5xaa/annex-1-list-of-fees-for-consular-services-and-other-matters-as-of-1st-of-january-2026-india.pdf",
  },
  marry: {
    label: "Agency of Family Law: certificate of marital status",
    url: "https://familieretshuset.dk/emner/internationale-aegteskaber/ansoeg-om-proevelsesattest/",
  },
};

export const ALERT = {
  title: "First check who your family member in Denmark is",
  body: "Citizens and people with permanent residence for more than 3 years use family reunification. Workers and PhD students use accompanying family. Bachelor's and master's students who applied on or after 1 October 2026 generally cannot bring a spouse or children.",
  source: S.students,
};

export const PROCESS = [
  { step: "Pick the route", detail: "It depends on the sponsor's status." },
  { step: "Prepare Nepali papers", detail: "MOFA, then the Danish Embassy." },
  { step: "Pay and fill in", detail: "Case order ID, fee and application form." },
  { step: "Submit at VFS Kathmandu", detail: "Originals, copies and biometrics." },
  { step: "Sponsor sends Part 2", detail: "Usually within 14 days." },
  { step: "Decision and arrival", detail: "Up to 10 months, then Danish tests." },
];

// The spouse route, for a Danish or Nordic citizen or permanent resident sponsor.
export const SPONSOR = [
  {
    text: "Danish or Nordic citizenship, or permanent residence",
    detail: "Permanent residence normally for more than 3 years. Refugees have their own form.",
  },
  {
    text: "Age 24 or older",
    detail: "Both spouses. You may apply when the younger is 23 and a half.",
  },
  {
    text: "Financial guarantee of DKK 61,709.34",
    detail: "2026 level. Provided when the Immigration Service asks.",
  },
  {
    text: "A home of reasonable size",
    detail: "At most 2 people per room, or 20 square metres each.",
  },
  {
    text: "Self-support and the integration points",
    detail: "Normally no public assistance for 3 years, and Danish level 3 or 5 years of work.",
  },
  { text: "Part 2 of the application", detail: "Including every earlier marriage." },
];

export const APPLICANT = [
  { text: "Application form and fee receipt", detail: "DKK 8,490 in 2026, not refunded." },
  { text: "Passport copy of all pages", detail: "Including the cover." },
  {
    text: "Legalised marriage certificate",
    detail: "With an authorised Danish or English translation.",
  },
  { text: "Divorce or death papers", detail: "For any earlier marriage." },
  { text: "Proof of your integration points", detail: "English B1, work or education papers." },
  { text: "One earlier visit to Denmark", detail: "Normally required. Ask early." },
  { text: "Biometrics", detail: "Photo and fingerprints at VFS." },
];

export const SOURCES = [S.spouse, S.form, S.work, S.child, S.nepal, S.vfs];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Ward office, court or police. Names must match." },
  { step: "MOFA, Nepal", detail: "Attestation, about NPR 500 per document." },
  { step: "Danish Embassy, New Delhi", detail: "Email for an appointment. About INR 3,490." },
  { step: "Translation", detail: "Danish, English or German, including the stamps." },
];

export const CIVIL_SOURCE = [S.mofa, S.fee, S.marry];

export const INCOME: [string, string][] = [
  ["Family reunification fee", "DKK 8,490 (2026)"],
  ["Financial guarantee", "DKK 61,709.34 (2026), lower after Danish tests"],
  ["Worker's family, per person", "DKK 3,080 in 2026 and DKK 2,805 from 1 January 2027"],
  ["Certificate to marry in Denmark", "DKK 2,100, valid 4 months"],
];

export const INCOME_SOURCE = [S.spouse, S.work, S.marry];

export const VISIT = [
  "For the spouse route the applicant normally needs to have visited Denmark at least once.",
  "For a short visit visa from Nepal, the Embassy of Sweden represents Denmark.",
  "Take an invitation, travel insurance, proof of the family link and proof of funds.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.spouse, S.nepal];

export const VERIFY = [
  "Which route fits the sponsor's permit or citizenship.",
  "The 2027 fee and guarantee amounts, which change on 1 January.",
  "The visit requirement in your own case.",
  "Whether your Nepali paper is issued in English or in both languages before legalisation.",
  "The Embassy appointment and legalisation fee before you travel to Delhi.",
];
