// Estonia guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  spouse: {
    label: "Police and Border Guard Board: residence permit for a spouse",
    url: "https://www.politsei.ee/en/instructions/residence-permit-for-a-family-member/for-a-spouse",
  },
  apply: {
    label: "Police and Border Guard Board: applying for a residence permit",
    url: "https://www.politsei.ee/en/instructions/applying-for-a-residence-permit/applying-for-a-residence-permit",
  },
  proc: {
    label: "Police and Border Guard Board: processing",
    url: "https://www.politsei.ee/en/instructions/applying-for-a-residence-permit/processing",
  },
  fees: {
    label: "Police and Border Guard Board: state fees",
    url: "https://www.politsei.ee/en/instructions/state-fee-amounts/residence-permit-and-rights-of-residence",
  },
  act: {
    label: "Aliens Act (English, in force from 1 January 2026)",
    url: "https://www.riigiteataja.ee/public-api/api/v1/en/akt/506012026003/blob-html",
  },
  delhi: {
    label: "Estonian Embassy New Delhi: booking rules",
    url: "https://newdelhi.mfa.ee/rules-how-to-use-the-booking-calendar/",
  },
  leg: {
    label: "Estonian Ministry of Foreign Affairs: legalisation",
    url: "https://vm.ee/en/consular-visa-and-travel-information/consular-information-and-services/legalisation-public-document",
  },
  mofa: {
    label: "Nepal Department of Consular Services: attestation",
    url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
  },
  eu: {
    label: "EU Immigration Portal: family member in Estonia",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-estonia_en",
  },
  dvisa: {
    label: "Estonian Ministry of Foreign Affairs: long-stay visa",
    url: "https://vm.ee/en/consular-visa-and-travel-information/visa-information/application-long-stay-d-visa",
  },
  subs: {
    label: "Eesti.ee: subsistence level",
    url: "https://www.eesti.ee/eraisik/en/artikkel/subsistence-and-social-assistance/financial-assistance-and-subsistence/subsistence-level-and-subsistence-benefit",
  },
};

export const ALERT = {
  title: "A husband or wife normally needs a residence permit, not just a visa",
  body: "The online visa form is for visas. To settle with a spouse you apply for a temporary residence permit, which has its own official forms. If the sponsor is a student (not a doctoral student), they must first have lived in Estonia on a residence permit for 2 years.",
  source: S.act,
};

export const PROCESS = [
  {
    step: "Check the sponsor",
    detail: "Citizenship or permit, and the student rule.",
  },
  {
    step: "Legalise Nepali papers",
    detail: "MOFA, then Estonian legalisation.",
  },
  {
    step: "Fill the forms",
    detail: "Three forms plus the spouse's invitation.",
  },
  {
    step: "Book New Delhi",
    detail: "Online, in the applicant's own name.",
  },
  {
    step: "Apply in person",
    detail: "Originals, fee and fingerprints.",
  },
  {
    step: "Decision and card",
    detail: "Up to 90 days, then up to 30 for the card.",
  },
];

export const SPONSOR = [
  {
    text: "Estonian citizen or residence permit holder",
    detail: "A short-term employment permit does not qualify.",
  },
  {
    text: "Two years first, if a student",
    detail: "Not needed for doctoral students.",
  },
  {
    text: "Permanent legal income",
    detail: "Enough for the family. The couple's joint income can count.",
  },
  {
    text: "Registered home in Estonia",
    detail: "Some employment and study permits are exempt.",
  },
  {
    text: "Spouse invitation form",
    detail: "Official form, signed by the sponsor.",
  },
];

export const APPLICANT = [
  {
    text: "Residence permit application",
    detail:
      "Plus the relatives and biographical data forms. An additional form for military or security service.",
  },
  {
    text: "Passport and photo",
    detail: "Digital photo meeting the official rules.",
  },
  {
    text: "Legalised marriage certificate",
    detail: "Translated into Estonian or English.",
  },
  {
    text: "Police certificate",
    detail: "Age 14 and over, issued within 6 months.",
  },
  {
    text: "Proof of income",
    detail: "At least double the subsistence level: 440 euros a month in 2026.",
  },
  {
    text: "Health insurance",
    detail: "At least 6,000 euros of cover a year.",
  },
  {
    text: "State fee",
    detail: "255 euros, or 145 if the spouse is an Estonian citizen.",
  },
];

export const SOURCES = [S.spouse, S.apply, S.act, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Names and dates matching the passports.",
  },
  {
    step: "MOFA, Nepal",
    detail: "Attestation, about NPR 500 per document.",
  },
  {
    step: "Estonian legalisation",
    detail: "Embassy in New Delhi, or the Ministry in Tallinn. 30 euros per document.",
  },
  {
    step: "Translation",
    detail: "Estonian or English.",
  },
];

export const CIVIL_SOURCE = [S.leg, S.mofa, S.dvisa];

export const INCOME: [string, string][] = [
  ["Income for a spouse", "440 euros a month in 2026 (double the subsistence level)"],
  [
    "Residence permit fee at an embassy",
    "255 euros, or 145 euros for the spouse of an Estonian citizen",
  ],
  ["Residence permit card at an embassy", "100 euros for an adult"],
  ["Legalisation", "30 euros per document"],
];

export const INCOME_SOURCE = [S.spouse, S.subs, S.fees, S.leg];

export const VISIT = [
  "For a short Schengen visit from Nepal, apply at the Embassy of Sweden visa centre in Kathmandu.",
  "A visit visa does not give the right to settle or work.",
  "Take an invitation, travel insurance, proof of the family link and proof of funds.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [
  {
    label: "Estonian Embassy New Delhi: visas for Nepal residents",
    url: "https://newdelhi.mfa.ee/for-bangladesh-nepal-sri-lanka-citizens/",
  },
];

export const OFFICIAL_FORMS = [
  {
    label: "1. Application for a temporary residence permit",
    url: "https://www.politsei.ee/files/2026-01/te-taotlus-eng-01.01.2026.pdf?d97151340b",
  },
  {
    label: "2. Close relatives and family members",
    url: "https://www.politsei.ee/files/2026-01/pereliikmed-en-20.01.2026.pdf?675725bc93",
  },
  {
    label: "3. Biographical data",
    url: "https://www.politsei.ee/files/dokumendid/ankeedid/2023/eluloolised-andmed-eng-2023-03-18.pdf?019fe0ee4a",
  },
  {
    label: "4. Spouse invitation (the sponsor's part)",
    url: "https://www.politsei.ee/files/2026-01/abikaasa-kutse-eng-01.01.2026.pdf?a4208eec45",
  },
  {
    label: "Additional form 1: only for military or security service",
    url: "https://www.politsei.ee/files/dokumendid/ankeedid/2023/lisaankeet-1-eng-2023-04-17.pdf?e01c82c2a5",
  },
];

export const VERIFY = [
  "The sponsor's permit type and whether the student rule applies.",
  "The newest version of each official form.",
  "Where the Embassy wants your Nepali documents legalised before you travel.",
  "The 2027 subsistence level, which changes the income figure.",
  "Whether the card fee is paid with the application.",
];
