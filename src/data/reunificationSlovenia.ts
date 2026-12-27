// Slovenia guide content. Sources are linked on the page.
// A bill (ZTuj-2J) was before parliament on the checked date. Update when it passes or fails.

export const CHECKED = "27 December 2026";

const S = {
  info: {
    label: "Information for Foreigners: family reunification",
    url: "https://infotujci.si/en/third-country-nationals/purposes-of-residence/purpose-of-residence-family-reunification/",
  },
  eu: {
    label: "EU Immigration Portal",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-slovenia_en",
  },
  bill: {
    label: "Government of Slovenia: proposed amendment, 22 October 2026",
    url: "https://www.gov.si/en/news/2026-10-22-17th-regular-session-of-the-government-of-the-republic-of-slovenia/",
  },
  vote: {
    label: "STA: bill passes first reading (in Slovene)",
    url: "https://www.sta.si/3625118/predlagana-novela-zakona-o-tujcih-primerna-za-nadaljnjo-obravnavo",
  },
  consular: {
    label: "Embassy of Slovenia, New Delhi: consular information",
    url: "https://www.gov.si/en/representations/embassy-new-delhi/consular-information-of-the-embassy-new-delhi/",
  },
  visa: {
    label: "Embassy of Slovenia, New Delhi: visa information",
    url: "https://www.gov.si/en/representations/embassy-new-delhi/visa-information/",
  },
  base: {
    label: "Ministry guide to social rights 2026 (in Slovene)",
    url: "https://www.gov.si/assets/ministrstva/MDDSZ/sociala/Vodnik-po-socialnih-pravicah_2026.pdf",
  },
};

export const ALERT = {
  title: "The law may change soon: 1 year could become 3 years",
  body: "Today the sponsor generally needs one year of residence. A bill before parliament would raise this to three years and double the basic income figure. It passed its first vote on 20 November 2026. Check whether it has passed before you prepare or pay for anything.",
  source: S.bill,
};

export const PROCESS = [
  { step: "Check the current law", detail: "Waiting period and income, today." },
  {
    step: "Legalise the papers",
    detail: "Nepal MOFA, then the Nepal and Slovenian Embassies in New Delhi.",
  },
  { step: "Apply for a residence permit", detail: "The sponsor files at the Administrative Unit." },
  { step: "Collect the permit card", detail: "At the Embassy in New Delhi, by appointment." },
  { step: "Arrive and register", detail: "Register the address within eight days." },
];

export const SPONSOR = [
  {
    text: "One year of residence on a temporary permit",
    detail: "Or permanent residence. Exceptions apply.",
  },
  { text: "Permit valid for at least one more year" },
  { text: "Enough income", detail: "For the last six months and the month of applying." },
  { text: "The application", detail: "Form 14/1 at the Administrative Unit." },
  { text: "Health insurance for the family", detail: "If they are not in the compulsory scheme." },
];

export const APPLICANT = [
  { text: "Passport", detail: "Valid at least three months beyond the stay." },
  { text: "Personal photo" },
  { text: "Police certificate", detail: "Legalised and translated." },
  { text: "Marriage or birth certificate", detail: "Legalised and translated." },
  { text: "Card collection in New Delhi", detail: "After approval." },
];

export const SOURCES = [S.info, S.eu, S.consular];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names spelled exactly as in the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Embassy of Nepal, New Delhi",
    detail: "Counter-legalisation of the MOFA-attested paper.",
  },
  {
    step: "Embassy of Slovenia, New Delhi",
    detail: "Verification, by confirmed appointment. 14 euros.",
  },
  {
    step: "Slovene translation",
    detail: "Ask the Administrative Unit which translators it accepts.",
  },
];

export const INCOME: [string, string][] = [
  ["Sponsor and non-working spouse", "about 797 euros a month"],
  ["Sponsor, spouse and one child", "about 1,096 euros a month"],
  ["Sponsor, spouse and two children", "about 1,395 euros a month"],
];

export const INCOME_SOURCE = [S.info, S.base, S.bill];

export const VISIT = [
  "A short Schengen visa allows up to 90 days. It does not give residence or a right to work.",
  "For Nepal, the Slovenian Embassy names the German Embassy in Kathmandu for visa procedures.",
  "The fee is 90 euros, or 45 euros for a child of 6 to 12.",
  "The visitor must show they will return. A visa can be refused.",
];

export const VISIT_SOURCE = [S.visa];

export const VERIFY = [
  "Whether the amendment has passed, and from what date it applies.",
  "The income figure for your family today.",
  "Which translators and how old a police certificate the Administrative Unit accepts.",
  "Where your family will give fingerprints and collect the card.",
  "Current fees and Embassy appointment dates.",
];
