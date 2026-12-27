// Poland guide content. Sources are linked on the page.

export const CHECKED = "27 December 2026";

const S = {
  mos: {
    label: "Office for Foreigners (MOS): spouse of a non-EU foreigner",
    url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/staying-with-family/non-eu-spouse/",
  },
  eu: {
    label: "EU Immigration Portal",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-poland_en",
  },
  abroad: {
    label: "Wielkopolska Voivodeship: my spouse has a residence permit",
    url: "https://migrant.poznan.uw.gov.pl/en/procedury/my-spouse-has-residence-permit",
  },
  visa: {
    label: "Embassy of Poland, New Delhi: national visa",
    url: "https://www.gov.pl/web/india/d-type-national-visa",
  },
  legal: {
    label: "Embassy of Poland, New Delhi: legalisation",
    url: "https://www.gov.pl/web/india/legalisation",
  },
  fees: {
    label: "Embassy of Poland, New Delhi: consular fees",
    url: "https://www.gov.pl/web/india/consular-fees",
  },
  c: {
    label: "Embassy of Poland: Schengen visa for Nepali citizens",
    url: "https://www.gov.pl/web/india/c-type-schengen-visa",
  },
};

export const ALERT = {
  title: "Most work permit holders must first live two years in Poland",
  body: "A sponsor on ordinary temporary permits generally needs at least two years of consecutive permits, with the latest one valid for a year or more. Some permit types, such as highly qualified work, can apply sooner.",
  source: S.mos,
};

export const PROCESS = [
  { step: "Check the sponsor", detail: "Permit type, length of stay, income and housing." },
  { step: "Legalise the papers", detail: "Nepal MOFA, then the Polish Embassy in New Delhi." },
  { step: "Sponsor applies in Poland", detail: "On paper, with your written consent." },
  { step: "National (D) visa", detail: "After approval, apply through VFS in New Delhi." },
  { step: "Arrive and collect the card", detail: "Give fingerprints and apply for the card." },
];

export const SPONSOR = [
  { text: "A qualifying residence permit", detail: "See the two-year rule above." },
  { text: "Stable, regular income", detail: "See the monthly amounts below." },
  { text: "A place to live", detail: "Lease or other proof that you may use it." },
  {
    text: "Health insurance for the family",
    detail: "Public, or private covering treatment in Poland.",
  },
  { text: "The application, signed by you", detail: "Filed with the Voivodeship Office." },
  { text: "Stamp duty of PLN 340" },
];

export const APPLICANT = [
  { text: "Written consent", detail: "Allows your spouse or parent to apply for you." },
  { text: "Passport copy and photos" },
  { text: "Marriage or birth certificate", detail: "Legalised, with sworn Polish translation." },
  { text: "Visa form and checklist", detail: "Once the permit is approved." },
  { text: "Travel medical insurance", detail: "At least 30,000 euros." },
];

export const SOURCES = [S.mos, S.eu, S.abroad, S.visa];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names spelled exactly as in the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Embassy of Poland, New Delhi",
    detail:
      "Legalisation. Wednesdays and Fridays, 9:30 to 12:00, no appointment. INR 4,224 per document.",
  },
  { step: "Sworn Polish translation", detail: "For the residence permit file." },
];

export const INCOME: [string, string][] = [
  ["Sponsor and spouse", "PLN 1,646 a month"],
  ["Sponsor, spouse and one child", "PLN 2,469 a month"],
  ["Sponsor, spouse and two children", "PLN 3,292 a month"],
];

export const INCOME_SOURCE = [S.mos];

export const VISIT = [
  "A short Schengen visa allows up to 90 days. It does not give residence or a right to work.",
  "Nepali citizens apply at Poland's representation in Kathmandu, the Embassy of Switzerland, booking through VFS.",
  "Expect to need an invitation, proof of relationship, insurance, accommodation and money.",
  "The visitor must show they will return. A visa can be refused.",
];

export const VISIT_SOURCE = [S.c];

export const VERIFY = [
  "Whether your permit type and dates qualify, with your Voivodeship Office.",
  "Real waiting times in your voivodeship. The legal target is 60 days.",
  "Where you must file the visa: New Delhi is what the Embassy publishes for Nepal.",
  "Whether an insurer in Nepal is accepted, as the checklists are written for India.",
  "Current fees, which the Embassy collects in Indian rupees.",
];
