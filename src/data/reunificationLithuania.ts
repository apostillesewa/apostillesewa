// Lithuania guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal: family member in Lithuania",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-lithuania_en",
  },
  nep: {
    label: "Migration Department: no permit applications in Nepal",
    url: "https://migracija.lrv.lt/en/news/residence-permits-can-no-longer-be-applied-for-at-the-external-service-provider-in-nepal/",
  },
  ind: {
    label: "Migration Department: service in India",
    url: "https://migracija.lrv.lt/en/structure-and-contacts/information-for-visitors/services-for-persons-abroad/temporary-residence-permit-and-national-visa-services/republic-of-india/",
  },
  fee: {
    label: "Migration Department: state fees",
    url: "https://migracija.lrv.lt/en/services/state-fees-for-services/residence-permits/",
  },
  fam: {
    label: "Migration Department: family documents",
    url: "https://www.migracija.lt/en/%C5%A1eima",
  },
  leg: {
    label: "Embassy of Lithuania in India: legalisation",
    url: "https://in.mfa.lt/en/travel-and-residence/consular-services/legalisation-of-documents-and-issuance-of-certificate-apostille/104",
  },
  wage: {
    label: "Ministry of Social Security: minimum wage 2027",
    url: "https://socmin.lrv.lt/en/news/minimum-monthly-wage-to-increase-in-2027-a3P",
  },
  memo: {
    label: "Lithuanian Government note on family rules for students (2025, Lithuanian)",
    url: "https://lrv.lt/media/viesa/saugykla/2025/11/kQcZ8lX2jGo.pdf",
  },
};

export const ALERT = {
  title: "You cannot apply in Nepal",
  body: "Lithuania stopped taking residence permit applications in Nepal on 2 September 2024. Family reunification is one of the grounds still accepted at VFS Global in India.",
  source: S.nep,
};

export const PROCESS = [
  {
    step: "Check the sponsor",
    detail: "Many sponsors must first have lived 2 years in Lithuania.",
  },
  {
    step: "Legalise your certificates",
    detail: "Nepal MOFA, then the Lithuanian Embassy in New Delhi.",
  },
  {
    step: "Apply online in MIGRIS",
    detail: "One application for each family member.",
  },
  {
    step: "Book VFS Global in New Delhi",
    detail: "Attend within 4 months of the online application.",
  },
  {
    step: "Submit and give biometrics",
    detail: "Take originals. Be in India legally.",
  },
  {
    step: "Wait for the decision",
    detail: "Up to 4 months, or 2 months with the urgent fee.",
  },
  {
    step: "Collect the card and travel",
    detail: "Then declare your address in Lithuania.",
  },
];

export const SPONSOR = [
  {
    text: "A status that allows family",
    detail: "Citizen, permanent resident or permit holder.",
  },
  {
    text: "Waiting conditions",
    detail: "Often 2 years lived, permit valid 1 year, prospect of permanent residence.",
  },
  {
    text: "Age 21",
    detail: "Both partners, if the sponsor holds a residence permit.",
  },
  {
    text: "Home",
    detail: "At least 7 square metres per adult.",
  },
  {
    text: "Money",
    detail: "Income or savings for each family member.",
  },
  {
    text: "Status papers",
    detail: "Copy of passport and residence permit.",
  },
];

export const APPLICANT = [
  {
    text: "MIGRIS application",
    detail: "Filled online, one per person.",
  },
  {
    text: "Passport",
    detail: "Valid 3 months longer than the permit.",
  },
  {
    text: "Photo",
    detail: "35 x 45 mm, white background.",
  },
  {
    text: "Marriage certificate",
    detail: "Legalised. Lithuanian, or English.",
  },
  {
    text: "Police certificate",
    detail: "Over 14. Recent: no older than 6 months.",
  },
  {
    text: "Health insurance",
    detail: "At least 6,000 euros for the permit.",
  },
  {
    text: "List of trips",
    detail: "Your stays abroad, as the form asks.",
  },
];

export const SOURCES = [S.eu, S.fam, S.ind];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Translation",
    detail: "Into Lithuanian or English by a certified translator.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Nepal Embassy in Germany, if asked",
    detail:
      "The Lithuanian Embassy asks for Nepal MOFA and/or Nepal's mission. Ask before you go on.",
  },
  {
    step: "Lithuanian Embassy, New Delhi",
    detail: "30 euros a document. You may send a representative.",
  },
];

export const CIVIL_SOURCE = [S.leg];

export const INCOME: [string, string][] = [
  ["Adult family member", "1 minimum wage a month: 1,153 euros in 2026, 1,245 from January 2027"],
  ["Child under 18", "Half: 576.50 euros in 2026, 622.50 from January 2027"],
  ["State fee", "220 euros, or 440 urgent"],
  ["Permit card", "75 euros, or 150 urgent"],
  ["VFS service charge in India", "110 euros"],
  ["Legalisation", "30 euros a document"],
  ["Health insurance", "At least 6,000 euros. A D visa needs 30,000"],
];

export const INCOME_SOURCE = [S.wage, S.fee, S.ind, S.leg, S.eu];

export const VISIT = [
  "A short visit needs a Schengen visa. It is a different application with its own checklist.",
  "Ask VFS Global or the Lithuanian Embassy in New Delhi where to file it from Nepal today.",
  "Do not use a visit visa to move to Lithuania for family life.",
];

export const VISIT_SOURCE = [S.nep];

export const OFFICIAL_FORMS = [
  {
    label: "MIGRIS: apply online",
    url: "https://www.migracija.lt/",
  },
  {
    label: "Migration Department: family documents",
    url: "https://www.migracija.lt/en/%C5%A1eima",
  },
  {
    label: "VFS Global India: Lithuania",
    url: "https://visa.vfsglobal.com/ind/en/ltr/",
  },
  {
    label: "Embassy in New Delhi: legalisation",
    url: "https://in.mfa.lt/en/travel-and-residence/consular-services/legalisation-of-documents-and-issuance-of-certificate-apostille/104",
  },
  {
    label: "State fees",
    url: "https://migracija.lrv.lt/en/services/state-fees-for-services/residence-permits/",
  },
];

export const VERIFY = [
  "That the sponsor's permit allows family now, or after how long.",
  "That VFS Global in New Delhi will accept you as a Nepali citizen, and the Indian entry rules for you.",
  "Which documents must be legalised and in which language.",
  "The money amount on the day you apply.",
  "Whether a police certificate is asked from you.",
];
