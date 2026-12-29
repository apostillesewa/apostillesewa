// Serbia guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  dv: {
    label: "Welcome to Serbia: D visa for family reunification",
    url: "https://welcometoserbia.gov.rs/d-visa-purpose-of-stay-family-reunification",
  },
  doc: {
    label: "Welcome to Serbia: invitation, money and insurance",
    url: "https://welcometoserbia.gov.rs/detailed-information-on-the-visa-d-documentation",
  },
  tr: {
    label: "Welcome to Serbia: temporary residence",
    url: "https://welcometoserbia.gov.rs/temporary-residence",
  },
  mup: {
    label: "Serbian Ministry of Interior: temporary residence",
    url: "https://www.mup.gov.rs/wps/portal/en/information/temporary+residence/temporary+residence",
  },
  faq: {
    label: "Embassy of Serbia, New Delhi: visa questions",
    url: "https://newdelhi.mfa.gov.rs/en/citizens/frequently-asked-questions",
  },
  price: {
    label: "Embassy of Serbia, New Delhi: consular price list",
    url: "https://newdelhi.mfa.gov.rs/en/citizens/services/price-list-consular-services",
  },
  leg: {
    label: "Serbian MFA: legalisation",
    url: "https://www.mfa.gov.rs/en/citizens/services/document-certification",
  },
  law: {
    label: "Serbian Law on Foreigners",
    url: "https://www.mup.gov.rs/wps/wcm/connect/9e10bf1d-79ad-4a50-a8c1-76b6afb0d6e9/Law+on+Foreigners+2023.pdf?MOD=AJPERES",
  },
};

export const ALERT = {
  title: "The D visa is only the first step",
  body: "A D visa lasts up to 180 days. To stay longer, apply for temporary residence in Serbia before the visa ends, on the same family reunification ground.",
  source: S.tr,
};

export const PROCESS = [
  {
    step: "Choose your case",
    detail: "Spouse, unmarried partner or child.",
  },
  {
    step: "Prepare papers",
    detail: "Nepali certificates, MOFA attestation, legalisation and translation.",
  },
  {
    step: "Sponsor sends papers",
    detail: "Invitation letter and proof from Serbia.",
  },
  {
    step: "Apply online",
    detail: "Register for an eID, then use the eVisa portal.",
  },
  {
    step: "Pay the fee",
    detail: "EUR 50 in dinars online, or EUR 52 at the embassy.",
  },
  {
    step: "Visit New Delhi",
    detail: "Hand in your passport and printed papers.",
  },
  {
    step: "Residence permit",
    detail: "After arrival, apply before the D visa ends.",
  },
];

export const SPONSOR = [
  {
    text: "Status",
    detail: "Serbian citizen, or a foreigner with temporary or permanent residence or asylum.",
  },
  {
    text: "Invitation letter",
    detail: "Verified by the competent authority, with a promise to cover costs.",
  },
  {
    text: "Money",
    detail:
      "Salary or contract proof, savings of at least the Serbian minimum salary, or a guarantee.",
  },
  {
    text: "Health insurance",
    detail: "A policy or other accepted proof for the applicant.",
  },
  {
    text: "Home address",
    detail: "Landlord's written consent or a lease, for registering the address.",
  },
  {
    text: "Residence proof",
    detail: "A copy of the residence permit or ID. Asylum cases add the asylum decision.",
  },
];

export const APPLICANT = [
  {
    text: "Online application",
    detail: "Filled in on the eVisa portal. A paper form is needed at the embassy.",
  },
  {
    text: "Passport",
    detail:
      "Issued within 10 years, two blank pages in a row, valid 90 days past your planned stay.",
  },
  {
    text: "Photo",
    detail: "Colour, under 6 months old, light background.",
  },
  {
    text: "Marriage certificate",
    detail: "For a husband or wife, translated by a certified court interpreter.",
  },
  {
    text: "Birth certificate",
    detail: "For a child, translated by a certified court interpreter.",
  },
  {
    text: "Unmarried partners",
    detail:
      "Single status of both, partner statements, two certified witness statements and address proof.",
  },
  {
    text: "Fee proof",
    detail: "Needed when you apply at the embassy.",
  },
];

export const SOURCES = [S.dv, S.doc, S.law];

export const CIVIL_STEPS = [
  {
    step: "Municipality or issuing office",
    detail: "Issues and verifies the certificate.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Adds its attestation stamp.",
  },
  {
    step: "Embassy of Serbia, New Delhi",
    detail:
      "Legalises the document. The list price is EUR 41. Ask first whether another stamp is needed before this.",
  },
  {
    step: "Court interpreter translation",
    detail: "Translation into Serbian by a certified court interpreter.",
  },
];

export const CIVIL_SOURCE = [S.leg, S.price, S.dv];

export const INCOME: [string, string][] = [
  ["Sponsor's money", "Savings of at least the Serbian minimum salary, or other accepted proof"],
  ["Close family of a Serbian citizen", "No money or insurance proof needed"],
  ["D visa fee online", "EUR 50, paid in Serbian dinars"],
  ["D visa fee at the embassy", "EUR 52 (about INR 5,222)"],
  ["Legalisation at the embassy", "EUR 41 on the price list. Confirm"],
  ["Visa decision", "15 days by law, up to 30 if needed"],
  ["Extra costs", "Translation, insurance, residence permit fee and travel to New Delhi"],
];

export const INCOME_SOURCE = [S.doc, S.faq, S.price, S.law];

export const VISIT = [
  "A short visit of up to 90 days uses a C visa. It is a different application.",
  "The embassy lists EUR 92 for a C visa, and EUR 47 for children under 12.",
  "The embassy says a valid multiple-entry US, UK or Schengen visa also allows entry. Check the current conditions before you book.",
];

export const VISIT_SOURCE = [S.faq];

export const OFFICIAL_FORMS = [
  {
    label: "Apply online: eVisa portal",
    url: "https://evisa.welcometoserbia.gov.rs",
  },
  {
    label: "Register for an eID account",
    url: "https://eid.gov.rs",
  },
  {
    label: "Paper visa application form",
    url: "https://www.mfa.gov.rs/sites/default/files/inline-files/visaform_lat3.pdf",
  },
  {
    label: "Invitation letter form (person)",
    url: "https://welcometoserbia.gov.rs/media/pozivno-pismo-fizicko-lice.docx",
  },
  {
    label: "Invitation letter form (company)",
    url: "https://welcometoserbia.gov.rs/media/pozivno-pismo-pravno-lice.docx",
  },
  {
    label: "Official family reunification checklist",
    url: "https://welcometoserbia.gov.rs/d-visa-purpose-of-stay-family-reunification",
  },
  {
    label: "Residence permit portal",
    url: "https://eforeigner.welcometoserbia.gov.rs",
  },
];

export const VERIFY = [
  "Which stamps the embassy wants on your Nepali papers.",
  "The visa and legalisation fees on the day you apply.",
  "The embassy's passport hours before you travel.",
  "Whether your sponsor's residence permit is still valid.",
  "The residence permit documents and fee shown on the portal.",
];
