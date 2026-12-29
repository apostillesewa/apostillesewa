// Luxembourg guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal: family member in Luxembourg (before the D visa change)",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-luxembourg_en",
  },
  g: {
    label: "Guichet.lu: family reunification (French)",
    url: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/membre-famille/regroupement-familial.html",
  },
  mae: {
    label: "Luxembourg Foreign Ministry: long-stay visa",
    url: "https://mae.gouvernement.lu/en/services-aux-citoyens/visa-immigration.html",
  },
  nd: {
    label: "Embassy of Luxembourg, New Delhi: long-term visa",
    url: "https://newdelhi.mae.lu/en/service_citoyens/visa-immigration/long-term-national-visa.html",
  },
  note: {
    label: "Immigration Department note on family members (March 2024, sponsor conditions)",
    url: "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/tiers/regroupement-familial/autorisation-sejour-note-regroupement-familial/regroupement-familial-tiers-note-en.pdf",
  },
  ar: {
    label: "Arendt law firm: the new D visa",
    url: "https://www.arendt.com/news-insights/news/immigration-the-type-d-visa-is-the-new-path-to-luxembourg-for-third-country-nationals/",
  },
  wage: {
    label: "Luxrelo: minimum wage from January 2027",
    url: "https://www.luxrelo.lu/post/minimum-wage-luxembourg-1-january-2027",
  },
};

export const ALERT = {
  title: "New procedure since 1 October 2026",
  body: "Family members now apply for a long-stay D visa first. The old temporary authorisation to stay is no longer the first step. Many older checklists and websites still describe it.",
  source: S.mae,
};

export const PROCESS = [
  {
    step: "Check the sponsor",
    detail: "Residence, long-term prospect, income, home and insurance.",
  },
  {
    step: "Gather documents",
    detail: "Both sides. Translate what is not in English, French or German.",
  },
  {
    step: "Ask for an appointment",
    detail: "Email the Embassy in New Delhi for VFS Kathmandu.",
  },
  {
    step: "Lodge the D visa in Kathmandu",
    detail: "With the family documents and 50 euros.",
  },
  {
    step: "Wait for the decision",
    detail: "The Immigration Department decides. It can take up to 9 months.",
  },
  {
    step: "Travel and declare arrival",
    detail: "At the commune within 3 days.",
  },
  {
    step: "Medical check and residence permit",
    detail: "Apply before the six-month visa ends.",
  },
];

export const SPONSOR = [
  {
    text: "Legal residence",
    detail: "With a real prospect of long-term status.",
  },
  {
    text: "Stable income",
    detail: "At least the unskilled minimum wage.",
  },
  {
    text: "Suitable home",
    detail: "Lease or deed showing the floor area.",
  },
  {
    text: "Signed consent form",
    detail: "The sponsor agrees to you joining.",
  },
  {
    text: "Health insurance",
    detail: "For the sponsor and family.",
  },
  {
    text: "Passport and residence copies",
    detail: "As the checklist asks.",
  },
];

export const APPLICANT = [
  {
    text: "National visa form",
    detail: "Signed, with one photo pasted on it.",
  },
  {
    text: "Passport",
    detail: "Copy of all pages. 3 months beyond the stay, 2 blank pages.",
  },
  {
    text: "Marriage certificate",
    detail: "Spouse 18 or over. Legalised as the Embassy directs.",
  },
  {
    text: "Police certificate",
    detail: "Under 3 months old, or a sworn affidavit.",
  },
  {
    text: "Travel health insurance",
    detail: "Schengen-wide, for the whole visa period.",
  },
  {
    text: "Sponsor's documents",
    detail: "Income, home and consent form.",
  },
  {
    text: "Fee receipt",
    detail: "50 euros (INR 5,500).",
  },
];

export const SOURCES = [S.g, S.nd, S.note, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Translation",
    detail: "Sworn translation if not in English, French or German.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Ask the Embassy about legalisation",
    detail: "Nepal has no apostille. Ask what the New Delhi Embassy requires.",
  },
];

export const CIVIL_SOURCE = [S.note, S.nd];

export const INCOME: [string, string][] = [
  [
    "Sponsor's income",
    "2,771.33 euros gross a month now, 2,876.60 from January 2027. A larger family may need more",
  ],
  ["Long-stay visa fee", "50 euros (INR 5,500)"],
  ["Income period", "Looked at over 12 months"],
  ["Police certificate", "Under 3 months old"],
  ["VFS service charge", "Ask when you book"],
  ["Residence permit fee", "80 euros, paid in Luxembourg"],
];

export const INCOME_SOURCE = [S.note, S.wage, S.nd, S.g, S.eu];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "Ask the Embassy in New Delhi where to file a visit visa from Nepal.",
  "Do not use a visit visa to move to Luxembourg for family life.",
];

export const VISIT_SOURCE = [S.mae];

export const OFFICIAL_FORMS = [
  {
    label: "Guichet.lu: family reunification",
    url: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/membre-famille/regroupement-familial.html",
  },
  {
    label: "Embassy in New Delhi: long-term visa",
    url: "https://newdelhi.mae.lu/en/service_citoyens/visa-immigration/long-term-national-visa.html",
  },
  {
    label: "VFS Global: Luxembourg visas",
    url: "http://www.vfsglobal.com/luxembourg/india",
  },
  {
    label: "Foreign Ministry: long-stay visa",
    url: "https://mae.gouvernement.lu/en/services-aux-citoyens/visa-immigration.html",
  },
];

export const VERIFY = [
  "The current document list, including the sponsor consent form.",
  "Whether the sponsor's permit must still be valid for at least one year.",
  "How Nepali marriage, birth and police documents must be legalised.",
  "The income needed for your family size.",
  "The appointment method and VFS service charge in Kathmandu.",
];
