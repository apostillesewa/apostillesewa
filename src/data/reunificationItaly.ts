// Italy guide content. Sources are linked on the page.

export const CHECKED = "2 January 2027";

const S = {
  con: {
    label: "Consulate General of Italy in Kolkata: visas for Nepal",
    url: "https://conscalcutta.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/",
  },
  leg: {
    label: "Consulate General of Italy: legalising documents from Nepal",
    url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf",
  },
  vfs: {
    label: "VFS Global: Italy visas from Nepal, fees and time",
    url: "https://visa.vfsglobal.com/one-pager/italy/nepal/english/",
  },
  eu: {
    label: "EU Immigration Portal: family member in Italy",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-italy_en",
  },
  pre: {
    label: "Italian Prefecture (Belluno): two-year rule and income formula",
    url: "https://prefettura.interno.gov.it/it/prefetture/belluno/ricongiungimento-familiare",
  },
  fir: {
    label: "Italian Prefecture (Florence): Nulla Osta within 150 days",
    url: "https://prefettura.interno.gov.it/it/prefetture/firenze/nulla-osta-ricongiungimento-familiare",
  },
};

export const ALERT = {
  title: "Watch the 6-month clock on your Nulla Osta",
  body: "The Nulla Osta is valid for 6 months. The VFS page for Nepal lists 90 working days for a family visa. Legalise and translate your certificates early, and book VFS as soon as the Nulla Osta arrives.",
  source: S.vfs,
};

export const PROCESS = [
  {
    step: "Check the sponsor's conditions",
    detail: "Permit, usually 2 years of residence, income and housing.",
  },
  {
    step: "Sponsor applies for the Nulla Osta",
    detail: "Online in Italy. The legal time limit is 150 days.",
  },
  {
    step: "Legalise your certificates",
    detail: "Nepal MOFA, Italian translation, then Italy's Honorary Consulate in Kathmandu.",
  },
  {
    step: "Submit at VFS Kathmandu",
    detail: "The applicant goes in person, within the 6 months.",
  },
  {
    step: "Wait for the visa",
    detail: "The Consulate in Kolkata decides.",
  },
  {
    step: "Fly to Italy",
    detail: "Apply for the residence permit within 8 days of arrival.",
  },
];

export const SPONSOR = [
  {
    text: "Residence permit",
    detail: "At least one year, or long-term.",
  },
  {
    text: "Income",
    detail: "At least 10,992.54 euros a year (2027) to bring one family member.",
  },
  {
    text: "Suitable housing",
    detail: "Housing suitability certificate from the town hall.",
  },
  {
    text: "Nulla Osta",
    detail: "Applied for online on the Ministry's ALI portal.",
  },
  {
    text: "Attested passport copy",
    detail: "All pages, attested in Italy.",
  },
  {
    text: "Attested residence permit copy",
    detail: "Or also the renewal receipt.",
  },
  {
    text: "Sworn declaration",
    detail: "That the marriage exists and no divorce case is pending.",
  },
];

export const APPLICANT = [
  {
    text: "National visa (D) form",
    detail: "Signed when you submit.",
  },
  {
    text: "2 recent photos",
    detail: "White background, not older than 6 months.",
  },
  {
    text: "Passport",
    detail: "Issued within 10 years, 2 blank pages.",
  },
  {
    text: "Nulla Osta",
    detail: "The document or its reference number.",
  },
  {
    text: "Marriage certificate",
    detail: "Legalised, with Italian translation.",
  },
  {
    text: "Spouse name in passports",
    detail: "The consulate checklist asks for it in both passports.",
  },
  {
    text: "Photos of you together",
    detail: "Optional, but they help.",
  },
];

export const SOURCES = [S.pre, S.con, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Italian translation",
    detail: "By a translator known to the Italian Consulate.",
  },
  {
    step: "Honorary Consulate of Italy, Kathmandu",
    detail: "By appointment. It forwards the file to Kolkata.",
  },
];

export const CIVIL_SOURCE = [S.leg];

export const INCOME: [string, string][] = [
  ["Income to bring one relative", "10,992.54 euros a year (2027)"],
  ["Income to bring two relatives", "14,656.72 euros a year (2027)"],
  ["Visa fee", "116 euros (INR 12,410) by demand draft, not refunded"],
  ["Demand draft at the VFS bank counter", "About NPR 2,053 extra"],
  ["VFS service and courier", "NPR 855 and NPR 1,540, in cash"],
  ["Legalisation and translation", "Vary. The consulate tells you its fee at the appointment"],
  ["Residence permit in Italy", "Permit fee 40 to 100 euros, plus about 76 euros in charges"],
];

export const INCOME_SOURCE = [S.pre, S.vfs, S.leg, S.eu];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application with different papers.",
  "Do not use a visit visa to move to Italy for family life.",
  "Do not buy a ticket you cannot cancel before the visa is issued.",
];

export const VISIT_SOURCE = [S.vfs];

export const OFFICIAL_FORMS = [
  {
    label: "Consulate page: visas for people in Nepal",
    url: "https://conscalcutta.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/",
  },
  {
    label: "Legalising documents from Nepal (PDF)",
    url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf",
  },
  {
    label: "Translators in Nepal known to the Consulate (PDF)",
    url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/traduttori-conosciuti_eng_Nepal_2026.pdf",
  },
  {
    label: "VFS Global Nepal: fees and checklists",
    url: "https://visa.vfsglobal.com/one-pager/italy/nepal/english/",
  },
];

export const VERIFY = [
  "Today's visa processing time, against the date your Nulla Osta expires.",
  "The current spouse checklist. The copy here is dated 11 March 2022.",
  "How the Honorary Consulate legalises today. Its sheet also mentions an apostille, which Nepal does not issue.",
  "The visa fee and demand draft amount on the day you apply.",
  "Whether the two-year residence rule applies to the sponsor.",
  "Whether VFS asks for a flight reservation.",
];
