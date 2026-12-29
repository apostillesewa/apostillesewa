// Liechtenstein guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  cl: {
    label: "APA checklist: non-EEA, non-Swiss sponsors",
    url: "https://www.llv.li/serviceportal2/amtsstellen/auslaender-und-passamt/checkliste-familiennachzug-dritt_en.pdf",
  },
  eea: {
    label: "APA checklist: EEA and Swiss sponsors",
    url: "https://www.llv.li/serviceportal2/amtsstellen/auslaender-und-passamt/checkliste-familiennachzug-ewr_en.pdf",
  },
  law: {
    label: "Liechtenstein Foreign Nationals Act, English translation",
    url: "https://www.regierung.li/files/attachments/152-20-02-07-2024-en.pdf",
  },
  de: {
    label: "Foreign Nationals Act (German, official)",
    url: "https://www.gesetze.li/konso/pdf/2008.311",
  },
  apa: {
    label: "Migration and Passport Office (APA), Vaduz",
    url: "https://www.llv.li/en/national-administration/migration-and-passport-office",
  },
  nat: {
    label: "Swiss Embassy in Nepal: national visas",
    url: "https://www.schweiz-nepal.eda.admin.ch/en/where-to-apply-for-a-national-visa",
  },
  rep: {
    label: "Swiss Embassy in Nepal: Switzerland represents Liechtenstein",
    url: "https://www.eda.admin.ch/countries/nepal/en/home/visa/entry-ch/up-90-days/where-to-apply-schengen.html",
  },
};

export const ALERT = {
  title: "Two things to check first",
  body: "Your husband or wife usually needs basic German (A1) before joining, and the sponsor must normally apply within three years of getting the permit or of the marriage.",
  source: S.law,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "The APA checklist names B, C and D permits.",
  },
  {
    step: "Learn German to A1",
    detail: "The spouse in Nepal gets the certificate.",
  },
  {
    step: "Prepare certificates",
    detail: "Attest in Nepal and translate into German.",
  },
  {
    step: "Sponsor applies in Vaduz",
    detail: "To the Migration and Passport Office (APA), at least 4 weeks before the move.",
  },
  {
    step: "Wait in Nepal",
    detail: "Until the assurance or visa authorisation is given.",
  },
  {
    step: "Get the D visa",
    detail: "At the Swiss Embassy in Kathmandu, by email appointment.",
  },
  {
    step: "Arrive and register",
    detail: "Within 8 days, with the residents' office.",
  },
];

export const SPONSOR = [
  {
    text: "Residence or settlement permit",
    detail: "B, C or D on the APA checklist.",
  },
  {
    text: "Application form",
    detail: "One for each family member.",
  },
  {
    text: "Suitable home",
    detail: "Lease, or land registry extract if you own it.",
  },
  {
    text: "Stable income",
    detail: "Employment contract and, or, a Liechtenstein bank guarantee.",
  },
  {
    text: "Pay slips",
    detail: "Last 3 months, plus last year's payroll statement or monthly slips.",
  },
  {
    text: "Apply in time",
    detail: "Normally within 3 years of the permit or the marriage.",
  },
];

export const APPLICANT = [
  {
    text: "Passport",
    detail: "Valid, with copies.",
  },
  {
    text: "Permit card form and photo",
    detail: "Personal Information for the Issuance of a Residence Permit, signed.",
  },
  {
    text: "German A1 certificate",
    detail: "For a spouse joining a non-EEA, non-Swiss sponsor.",
  },
  {
    text: "Marriage certificate",
    detail: "Original.",
  },
  {
    text: "Parents' marriage certificates",
    detail: "Copies.",
  },
  {
    text: "Police certificate",
    detail: "Original, no older than 1 month, translated into German.",
  },
  {
    text: "Visa form",
    detail: "National (type D) visa form for the Swiss Embassy.",
  },
];

export const SOURCES = [S.cl, S.de, S.law];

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
    step: "German translation",
    detail:
      "Police certificate and court orders need a translation agency recognised in Liechtenstein.",
  },
  {
    step: "Ask APA about legalisation",
    detail: "The checklist does not say what further check Nepali documents need.",
  },
];

export const CIVIL_SOURCE = [S.cl, S.apa];

export const INCOME: [string, string][] = [
  ["Income amount", "No fixed figure on the checklist. The family must not need social assistance"],
  [
    "What counts",
    "The sponsor's job or a Liechtenstein bank guarantee. The family's own money is not counted",
  ],
  ["Home", "Large enough for the whole family"],
  ["Health insurance", "Proof is required after arrival"],
  ["Fees", "Not on the checklist. Ask APA and the Swiss Embassy before paying"],
];

export const INCOME_SOURCE = [S.law, S.cl];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "In Nepal, Switzerland handles Liechtenstein's visas. Short-stay applications go through VFS Global.",
  "Do not use a visit visa to move to Liechtenstein for family life.",
];

export const VISIT_SOURCE = [S.rep];

export const OFFICIAL_FORMS = [
  {
    label: "Family reunification online application (German)",
    url: "https://formulare.llv.li/formserver_APA/start.do?generalid=APA_FN",
  },
  {
    label: "Checklist: non-EEA, non-Swiss sponsors (PDF)",
    url: "https://www.llv.li/serviceportal2/amtsstellen/auslaender-und-passamt/checkliste-familiennachzug-dritt_en.pdf",
  },
  {
    label: "Checklist: EEA and Swiss sponsors (PDF)",
    url: "https://www.llv.li/serviceportal2/amtsstellen/auslaender-und-passamt/checkliste-familiennachzug-ewr_en.pdf",
  },
  {
    label: "National (type D) visa application form (SEM)",
    url: "https://www.sem.admin.ch/en/visa-application-form",
  },
  {
    label: "Swiss Embassy in Nepal: how to book",
    url: "https://www.schweiz-nepal.eda.admin.ch/en/where-to-apply-for-a-national-visa",
  },
];

export const VERIFY = [
  "That the sponsor's exact permit allows family today.",
  "Whether German A1 is waived for you, and which certificates APA accepts.",
  "How Nepali marriage, birth and police documents must be legalised.",
  "The current fees and processing time.",
  "The Swiss Embassy's document list for your D visa.",
];
