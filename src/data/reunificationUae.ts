// UAE guide content. Sources are linked on the page.

export const CHECKED = "27 December 2026";

const S = {
  family: {
    label: "UAE Government: family residence visa",
    url: "https://u.ae/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-family-members",
  },
  icp: {
    label: "ICP: issuing a residency permit",
    url: "https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e64",
  },
  gdrfa: {
    label: "GDRFA Dubai: family entry visa",
    url: "https://gdrfad.gov.ae/en/services/d551ce7b-52e8-11ea-0320-0050569629e8",
  },
  parents: {
    label: "GDRFA Dubai: sponsoring parents",
    url: "https://gdrfad.gov.ae/en/services/f52024ec-b812-11ed-5210-4cd98f768936",
  },
  visit: {
    label: "ICP: visit visa conditions",
    url: "https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e60",
  },
  attest: {
    label: "UAE Embassy Kathmandu: attestation",
    url: "https://www.mofa.gov.ae/en/Missions/Kathmandu/Services/Services-for-Individuals/Attestation-Information",
  },
};

export const ALERT = {
  title: "Check the salary before you spend on papers",
  body: "The sponsor generally needs a residence visa and at least AED 4,000 a month, or AED 3,000 plus accommodation. Your emirate may ask for more in some cases. Parents have stricter conditions.",
  source: S.family,
};

export const PROCESS = [
  { step: "Attest the certificates", detail: "Nepal MOFA, then the online UAE attestation." },
  { step: "Entry permit", detail: "The sponsor applies to GDRFA in Dubai, or ICP elsewhere." },
  { step: "Travel", detail: "The family member enters on the permit." },
  { step: "Medical and Emirates ID", detail: "Medical test for those 18 and over." },
  { step: "Residence permit", detail: "Finish within 60 days of entry." },
];

export const SPONSOR = [
  { text: "Valid residence visa and Emirates ID" },
  { text: "Salary that meets the rule", detail: "AED 4,000, or AED 3,000 plus accommodation." },
  { text: "Employment contract", detail: "And a salary certificate where asked." },
  { text: "Registered tenancy contract or other housing proof" },
  { text: "The application", detail: "Online, or through an Amer or typing centre." },
  { text: "Government fees and health insurance" },
];

export const APPLICANT = [
  { text: "Passport", detail: "Valid for at least six months." },
  { text: "Photo with white background" },
  { text: "Attested marriage or birth certificate", detail: "With Arabic translation if needed." },
  { text: "Medical fitness test", detail: "In the UAE, for those 18 and over." },
];

export const SOURCES = [S.family, S.icp, S.gdrfa];

export const CIVIL_STEPS = [
  { step: "Original certificate in Nepal", detail: "Not laminated. Names matching the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Online UAE attestation",
    detail: "On mofa.gov.ae with UAE Pass. No trip to New Delhi.",
  },
  { step: "Courier", detail: "An approved provider collects the original and returns it." },
  { step: "Arabic translation", detail: "Certified, where the certificate is not in Arabic." },
];

export const INCOME: [string, string][] = [
  ["Spouse and children", "AED 4,000 a month"],
  ["With accommodation from employer", "AED 3,000 a month"],
  ["Parents (GDRFA Dubai)", "AED 10,000 a month"],
];

export const INCOME_SOURCE = [S.family, S.parents];

export const CASES = [
  "Sons can be sponsored up to age 25. Unmarried daughters have no age limit.",
  "A mother or a wife sponsoring may need extra approval or a no objection letter.",
  "Stepchildren need a deposit and a no objection letter from the other parent.",
  "Parents are generally sponsored together, with insurance, a deposit and a one year visa.",
  "A visit visa for close family needs a sponsor salary of AED 4,000, other relatives AED 8,000, friends AED 15,000.",
];

export const CASES_SOURCE = [S.family, S.visit];

export const VERIFY = [
  "The salary and documents your emirate asks for today.",
  "Whether your certificate needs an Arabic translation, and who may make it.",
  "Government, medical, Emirates ID, insurance and courier fees.",
  "The grace period on your own permit if a job ends.",
];
