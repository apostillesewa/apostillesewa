// Latvia guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  law: {
    label: "Latvia Immigration Law, in force 15 September 2026 (Latvian)",
    url: "https://likumi.lv/ta/id/370622",
  },
  new: {
    label: "OCMA: what changed in the new law",
    url: "https://www.pmlp.gov.lv/en/article/new-immigration-law-takes-effect-key-changes-and-regulations",
  },
  sub: {
    label: "OCMA: required subsistence from April 2026",
    url: "https://www.pmlp.gov.lv/en/necessary-subsistence-0",
  },
  doc: {
    label: "OCMA: documents for a spouse",
    url: "https://www.pmlp.gov.lv/en/spouse-citizen-latvia-non-citizen-latvia-or-foreigner-holding-permanent-residence-permit-0",
  },
  eu: {
    label: "EU Immigration Portal: family member in Latvia",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-latvia_en",
  },
  emb: {
    label: "Latvian Ministry of Foreign Affairs: Embassy in New Delhi",
    url: "https://www.mfa.gov.lv/en/latvias-embassies-and-consulates#embassy-latvia-india",
  },
  fee: {
    label: "Latvian Ministry of Foreign Affairs: mission fees from May 2026",
    url: "https://www.mfa.gov.lv/en/article/1-may-increased-remuneration-will-take-effect-latvias-diplomatic-missions-abroad",
  },
  leg: {
    label: "Latvian Ministry of Foreign Affairs: legalisation",
    url: "https://www.mfa.gov.lv/en/legalisation-documents",
  },
  vfs: {
    label: "VFS Global India: Latvia residence permit visa",
    url: "https://visa.vfsglobal.com/one-pager/latvia/india/english/index.html",
  },
};

export const ALERT = {
  title: "New law since 15 September 2026",
  body: "Latvia replaced its Immigration Law. Nepalis studying a bachelor's or master's in Latvia cannot bring family. Older web pages, including some official ones, still show the old rules and amounts.",
  source: S.law,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "Bachelor's and master's students cannot bring family.",
  },
  {
    step: "Sponsor gets the call approved",
    detail: "At the Office of Citizenship and Migration Affairs (OCMA) in Latvia.",
  },
  {
    step: "Legalise your certificates",
    detail: "Nepal MOFA, then the Latvian Embassy in New Delhi.",
  },
  {
    step: "Submit in New Delhi",
    detail: "At the Latvian Embassy, by online appointment.",
  },
  {
    step: "Wait for the decision",
    detail: "The legal maximum is 4 months. Faster review costs more.",
  },
  {
    step: "Get the visa",
    detail: "At a Latvian visa application centre, after a positive decision.",
  },
  {
    step: "Arrive in Latvia",
    detail: "Declare your address, do the chest X-ray and collect the permit.",
  },
];

export const SPONSOR = [
  {
    text: "A permit that allows family",
    detail: "Work, Blue Card and several others. Permanent residents and citizens too.",
  },
  {
    text: "Approved call",
    detail: "Approved by OCMA before the applicant submits.",
  },
  {
    text: "Money",
    detail: "The sponsor's own required income, plus the family's amounts.",
  },
  {
    text: "Papers in Latvian",
    detail: "The inviter's documents are accepted only in Latvian.",
  },
  {
    text: "Child consent",
    detail: "For a child, the other parent's signed or notarised permission.",
  },
];

export const APPLICANT = [
  {
    text: "Residence permit application",
    detail: "The OCMA form, one per person.",
  },
  {
    text: "Passport",
    detail: "Issued within 10 years, 2 blank pages.",
  },
  {
    text: "Photo",
    detail: "35 x 45 mm.",
  },
  {
    text: "Marriage certificate",
    detail: "Legalised. Latvian or English.",
  },
  {
    text: "Police certificate",
    detail: "If over 14 and lived in that country more than 12 months.",
  },
  {
    text: "Proof of money",
    detail: "820 euros a month for an adult, 246 for a child.",
  },
  {
    text: "Fee receipt",
    detail: "Proof that the state duty is paid.",
  },
  {
    text: "Health insurance",
    detail: "At least 42,600 euros, including repatriation.",
  },
];

export const SOURCES = [S.law, S.doc, S.sub, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "English translation",
    detail: "If the original is not in English. English or Latvian is accepted.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Latvian Embassy, New Delhi",
    detail: "Legalisation. Ask what to send and how.",
  },
];

export const CIVIL_SOURCE = [S.law, S.leg, S.emb];

export const INCOME: [string, string][] = [
  ["Adult family member", "820 euros a month"],
  ["Minor child", "246 euros a month"],
  ["State duty for review", "100 euros (30 days), 200 (10 working days), 400 (5 working days)"],
  ["Mission fee to forward documents", "180 or 252 euros, by purpose. Ask which applies"],
  ["Visa after approval", "90 euros (INR 9,996), free for children up to 12"],
  ["VFS service charge in India", "Rs. 2,999"],
  ["Legalisation", "About 30 euros a document. Confirm with the embassy"],
];

export const INCOME_SOURCE = [S.sub, S.eu, S.fee, S.vfs, S.leg];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "In Nepal, Switzerland handles Latvia's short-stay visas. Ask the Swiss Embassy in Kathmandu where to submit.",
  "Do not use a visit visa to move to Latvia for family life.",
];

export const VISIT_SOURCE = [S.emb];

export const OFFICIAL_FORMS = [
  {
    label: "Residence permit application form (PDF)",
    url: "https://pmlp.gov.lv/en/media/8828/download?attachment=",
  },
  {
    label: "Long-stay visa online form",
    url: "https://epak.pmlp.gov.lv/NVIS.EService001.WebSite/",
  },
  {
    label: "OCMA: document lists",
    url: "https://www.pmlp.gov.lv/en/document-list",
  },
  {
    label: "Latvian Embassy in New Delhi: contacts",
    url: "https://www.mfa.gov.lv/en/latvias-embassies-and-consulates#embassy-latvia-india",
  },
  {
    label: "VFS Global: Latvia visas in India",
    url: "https://visa.vfsglobal.com/one-pager/latvia/india/english/index.html",
  },
];

export const VERIFY = [
  "That the sponsor's exact permit allows family today.",
  "The money amounts for your family, above all if the sponsor is a citizen or permanent resident.",
  "How the Embassy in New Delhi legalises Nepali documents, and whether you must go in person.",
  "Which mission fee applies, and whether it is paid on top of the state duty.",
  "Whether Hello Verify document checking applies to you.",
  "Whether you may work, under the sponsor's permit.",
];
