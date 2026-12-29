// Switzerland guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  docs: {
    label: "Swiss Embassy in Nepal: national visa documents",
    url: "https://www.schweiz-nepal.eda.admin.ch/en/documents-national-visa",
  },
  chk: {
    label: "Embassy checklist: family reunion D visa",
    url: "https://www.schweiz-nepal.eda.admin.ch/dam/en/eda-cms/pVn-pKiEdge7/131.3-023_Checklist_Family_reunion_D_visa.pdf",
  },
  law: {
    label: "Foreign Nationals and Integration Act",
    url: "https://www.fedlex.admin.ch/eli/cc/2007/758/en",
  },
  lang: {
    label: "Swiss FAQ on language proof",
    url: "https://www.eda.admin.ch/dam/countries/eda-all/en/faq-aufenthalt-und-niederlassung-sprachnachweis_EN.pdf",
  },
  fees: {
    label: "Swiss Embassy in Nepal: fee list from 1 January 2027",
    url: "https://www.schweiz-nepal.eda.admin.ch/dam/en/eda-cms/42DCd2ctYrnz/Consular-fees-Kathmandu-EN-01.01.2027.pdf",
  },
  visit: { label: "Swiss online visa platform", url: "https://www.swiss-visa.ch" },
};

export const ALERT = {
  title: "Do not miss the deadline for children",
  body: "For a non-EU permit holder, family must usually be brought within five years. For children over 12 it is only 12 months. It normally counts from the sponsor's permit or from when the family tie began.",
  source: S.law,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "Swiss citizen, C, B or L permit. The rules differ.",
  },
  {
    step: "Collect Nepali papers",
    detail: "Issued and verified locally, less than six months old.",
  },
  {
    step: "MOFA attestation",
    detail: "Then translate if not in an accepted language.",
  },
  {
    step: "Book the embassy",
    detail: "Email the Swiss Embassy in Kathmandu.",
  },
  {
    step: "Apply in person",
    detail: "Three forms, four photos and the full file.",
  },
  {
    step: "Canton decides",
    detail: "At least 8 to 12 weeks.",
  },
  {
    step: "Visa and travel",
    detail: "Hand in your passport once approved.",
  },
];

export const SPONSOR = [
  {
    text: "Status",
    detail: "Swiss citizen or holder of a residence permit.",
  },
  {
    text: "Home",
    detail: "Suitable housing for the family.",
  },
  {
    text: "No social assistance",
    detail: "The family must be able to live without it.",
  },
  {
    text: "Passport copies",
    detail: "Two copies of the photo, data and signature pages.",
  },
  {
    text: "Residence permit copies",
    detail: "Two copies, if not Swiss.",
  },
  {
    text: "Invitation letter",
    detail: "Signed. The checklist says it is not needed in the marriage case.",
  },
];

export const APPLICANT = [
  {
    text: "Application forms",
    detail: "Three D visa forms, each signed.",
  },
  {
    text: "Photos",
    detail: "Four identical photos, one on each form and one extra.",
  },
  {
    text: "Passport",
    detail: "Issued within 10 years, two blank pages, with two sets of copies.",
  },
  {
    text: "Citizenship certificate",
    detail: "Original, two copies and translation.",
  },
  {
    text: "Marriage and civil papers",
    detail: "Marriage, birth and residence certificates, and proof of status before marriage.",
  },
  {
    text: "Police clearance",
    detail: "Original and one copy.",
  },
  {
    text: "Language",
    detail: "For a spouse of a B or C holder: spoken A1, or a course registration.",
  },
];

export const SOURCES = [S.chk, S.law, S.lang];

export const CIVIL_STEPS = [
  {
    step: "Municipality or Local Registrar",
    detail: "Issues and verifies the certificate.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Adds its attestation stamp.",
  },
  {
    step: "Translation",
    detail: "Into German, French, Italian or English if needed.",
  },
  {
    step: "Check the age",
    detail: "Originals must be no more than six months old.",
  },
];

export const CIVIL_SOURCE = [S.chk];

export const INCOME: [string, string][] = [
  ["Income", "No single figure: the family must not need social assistance"],
  ["Visa fee, joining a Swiss or EU/EFTA national", "Free for spouse and children"],
  ["Visa fee, child under 6", "Free"],
  ["Visa fee, other adults", "About NPR 14,500 on the 2027 list. Confirm"],
  ["Visa fee, other children 6 to 12", "About NPR 7,500. Confirm"],
  ["Processing", "At least 8 to 12 weeks"],
  ["Extra costs", "Translation, photos and language course or test"],
];

export const INCOME_SOURCE = [S.chk, S.fees, S.law];

export const VISIT = [
  "A short visit of up to 90 days needs a Schengen visa, which is a different application.",
  "A visit visa does not give residence in Switzerland.",
  "Book the visit visa through the Swiss online visa platform.",
];

export const VISIT_SOURCE = [S.visit, S.docs];

export const OFFICIAL_FORMS = [
  {
    label: "National D visa form (official page)",
    url: "https://www.sem.admin.ch/en/visa-application-form",
  },
  {
    label: "Embassy checklist: family reunion",
    url: "https://www.schweiz-nepal.eda.admin.ch/dam/en/eda-cms/pVn-pKiEdge7/131.3-023_Checklist_Family_reunion_D_visa.pdf",
  },
  {
    label: "Kathmandu embassy: national visa documents",
    url: "https://www.schweiz-nepal.eda.admin.ch/en/documents-national-visa",
  },
  {
    label: "Cantonal migration offices",
    url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
  },
];

export const VERIFY = [
  "Which canton decides and what extra papers it wants.",
  "The visa fee on the day you apply.",
  "Whether the deadline for your family has started.",
  "Which language proof the canton accepts.",
  "Any rule change from 1 January 2027.",
];
