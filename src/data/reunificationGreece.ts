// Greece guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  visa: {
    label:
      "Greek visa centre (official service provider): long-stay D visa and family reunification",
    url: "https://in-gr.gvcworld.eu/en/long-term-national-d-visa",
  },
  c1: {
    label: "Stage 1 checklist: family verification (PDF)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/checklist_family_opinion.pdf",
  },
  c2: {
    label: "Stage 2 checklist: family decision and visa (PDF)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/checklist_family_decision_2nd_stage.pdf",
  },
  att: {
    label: "Embassy of Greece in New Delhi: attestation of Nepali documents",
    url: "https://www.mfa.gr/missionsabroad/en/india-en/visas/procedure-for-attestation-of-documents-issued-by-the-authorities-of-bangladeshnepalsri-lanka.html",
  },
  eu: {
    label: "EU Immigration Portal: family member in Greece",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-greece_en",
  },
  permit: {
    label: "Greek government services (Mitos): family residence permit fee example",
    url: "https://en.mitos.gov.gr/index.php/%CE%94%CE%94:Residence_permit_for_family_members_of_a_highly_qualified_residence_permit_holder_(%E2%80%98E.1%E2%80%99)_%E2%80%93_Initial_granting",
  },
  wage: {
    label: "Greek minimum wage from 1 April 2026",
    url: "https://globallawexperts.com/greece-minimum-wage/",
  },
};

export const ALERT = {
  title: "Family visas for Greece are handled in New Delhi",
  body: "Nepali families lodge the long-stay family visa at the Greek visa centre (GVCW) in New Delhi and are interviewed at the Embassy of Greece. A visa centre in Kathmandu for short visits is not this route.",
  source: S.visa,
};

export const PROCESS = [
  {
    step: "Sponsor applies in Greece",
    detail: "Usually after 2 years of legal residence.",
  },
  {
    step: "Embassy contacts the family",
    detail: "Often about 3 months after the Greek authority writes to the Embassy.",
  },
  {
    step: "Stage 1: verification",
    detail: "Submit the verification form and papers. About 1 month.",
  },
  {
    step: "Embassy interview",
    detail: "In New Delhi. Bring original passports.",
  },
  {
    step: "Greece decides",
    detail: "The decision reaching the Embassy can take about 3 months.",
  },
  {
    step: "Stage 2: visa",
    detail: "Apply for the D visa through the visa centre.",
  },
  {
    step: "Travel and apply",
    detail: "Apply for the residence permit before the visa ends.",
  },
];

export const SPONSOR = [
  {
    text: "Residence permit",
    detail: "Generally 2 years of legal residence before applying.",
  },
  {
    text: "Stable income",
    detail: "At least a minimum-wage yearly income, plus 20% for a spouse and 15% per child.",
  },
  {
    text: "Accommodation",
    detail: "Adequate housing for the whole family, with rent agreement or proof.",
  },
  {
    text: "Medical cover",
    detail: "Full cover for all family members.",
  },
  {
    text: "Passport copies",
    detail: "All pages of current and old passports.",
  },
  {
    text: "Employment proof",
    detail: "Contract or other proof, and the Greek approval when issued.",
  },
];

export const APPLICANT = [
  {
    text: "Verification application",
    detail: "Stage 1 form, signed. Parents sign for children.",
  },
  {
    text: "Visa application form",
    detail: "Stage 2. Typed, not handwritten, then signed.",
  },
  {
    text: "Passports and photos",
    detail: "All passports. Valid at least 18 months when you apply.",
  },
  {
    text: "Marriage certificate and proof",
    detail: "Recent and attested, with photos or marriage card.",
  },
  {
    text: "Birth certificate",
    detail: "For children, attested.",
  },
  {
    text: "Police clearance",
    detail: "Under 3 months old and attested. Not needed under 12.",
  },
  {
    text: "Travel insurance",
    detail: "Mandatory at the decision stage.",
  },
];

export const SOURCES = [S.visa, S.c1, S.c2, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Recent, clear certificates with matching names.",
  },
  {
    step: "English translation",
    detail: "For anything not already in Greek or English.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Second attestation",
    detail: "Greek Honorary Consulate in Kathmandu, or Nepal Embassy in New Delhi.",
  },
];

export const CIVIL_SOURCE = [S.c1, S.c2, S.att];

export const INCOME: [string, string][] = [
  ["Sponsor alone (reference)", "12,880 euros a year (920 euros x 14)"],
  ["With husband or wife", "About 15,456 euros a year"],
  ["With spouse and one child", "About 17,388 euros a year"],
  ["Family reunion visa fee", "90 euros, not refunded"],
  ["Visa centre service fee", "30 euros, paid in local currency"],
  [
    "Residence permit in Greece",
    "150 euros plus 16 euros for the card. Children may be exempt from the 150",
  ],
];

export const INCOME_SOURCE = [S.eu, S.wage, S.visa, S.permit];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application with different papers.",
  "A visit visa does not lead to a family residence permit, so do not use it to move.",
  "Do not buy a non-refundable ticket before the visa is issued.",
];

export const VISIT_SOURCE = [S.visa];

export const OFFICIAL_FORMS = [
  {
    label: "Stage 1: application for verification of family relationship (PDF)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/application_for_verification_of_family_relationship.pdf",
  },
  {
    label: "Stage 1 checklist (PDF)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/checklist_family_opinion.pdf",
  },
  {
    label: "Stage 2: long-stay visa application form (PDF, fill on computer)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/national_visa_form_all_types.pdf",
  },
  {
    label: "Stage 2 checklist (PDF)",
    url: "https://in-gr.gvcworld.eu/sites/default/files/paragraph/files/checklist_family_decision_2nd_stage.pdf",
  },
  {
    label: "Official page for long-stay D visas",
    url: "https://in-gr.gvcworld.eu/en/long-term-national-d-visa",
  },
];

export const VERIFY = [
  "Which attestation route applies now. The checklists name MOFA plus the Greek Honorary Consulate or Nepal Embassy, while an Embassy page describes verification through a visa centre with 30-euro fees.",
  "Where Nepali applicants submit and how they pay, before you travel to New Delhi.",
  "Whether the sponsor's permit type has a shorter waiting period.",
  "The current minimum wage and how the authority counts income.",
  "Whether your translations also need attestation.",
];
