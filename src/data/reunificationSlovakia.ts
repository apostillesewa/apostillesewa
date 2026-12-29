// Slovakia guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  emb: {
    label: "Slovak Embassy New Delhi: residence and documents from Nepal",
    url: "https://www.mzv.sk/en/web/dilli-en/services/residence",
  },
  dv: {
    label: "Slovak Embassy New Delhi: booking a family D visa",
    url: "https://www.mzv.sk/en/web/dilli-en/services-and-services/national-visa/family-reunification",
  },
  mfa: {
    label: "Slovak Foreign Ministry: residence in Slovakia",
    url: "https://www.mzv.sk/en/web/en/visa-and-services/residence-of-foreign-nationals-in-slovakia",
  },
  eu: {
    label: "EU Immigration Portal: family member in Slovakia",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-slovakia_en",
  },
  iom: {
    label: "IOM Migration Information Centre: temporary residence",
    url: "https://mic.iom.sk/en/residence/temporary-residence/233-application-for-temporary-residence.html",
  },
};

export const ALERT = {
  title: "Legalise before you copy or translate",
  body: "Nepali documents go to Nepal's Ministry of Foreign Affairs, then to the Slovak Embassy in New Delhi. Only after that should they be copied or translated into Slovak. An apostille is not the route from Nepal.",
  source: S.emb,
};

export const PROCESS = [
  {
    step: "Check the sponsor's residence",
    detail: "A temporary or permanent residence in Slovakia.",
  },
  {
    step: "Collect certificates",
    detail: "Marriage or birth certificate and police report.",
  },
  {
    step: "Superlegalise",
    detail: "Nepal MOFA, then the Slovak Embassy in New Delhi.",
  },
  {
    step: "Translate into Slovak",
    detail: "By an official translator on the Slovak list.",
  },
  {
    step: "Choose your route",
    detail: "Residence at the embassy, or a D visa and then the Foreign Police.",
  },
  {
    step: "Attend in person",
    detail: "With originals, copies and passport.",
  },
  {
    step: "After arrival",
    detail: "Residence card, health insurance and medical report.",
  },
];

export const SPONSOR = [
  {
    text: "Residence",
    detail: "Temporary or permanent residence in Slovakia.",
  },
  {
    text: "Copy of residence document",
    detail: "For the family member's file.",
  },
  {
    text: "Support declaration",
    detail: "Officially certified signature.",
  },
  {
    text: "Money evidence",
    detail: "Work contract, salary confirmation or bank statement.",
  },
  {
    text: "Accommodation",
    detail: "Lease or declaration for the applicant, with certified signature.",
  },
  {
    text: "Recent papers",
    detail: "Most must be under 90 days old on the day of filing.",
  },
];

export const APPLICANT = [
  {
    text: "Application form",
    detail: "In Slovak, typed or in block letters.",
  },
  {
    text: "Passport and 2 photos",
    detail: "Photos 3 x 3.5 cm.",
  },
  {
    text: "Marriage certificate",
    detail: "Superlegalised, then translated.",
  },
  {
    text: "Police report",
    detail: "From Nepal and any country stayed in over 90 days.",
  },
  {
    text: "Accommodation proof",
    detail: "Given by the sponsor.",
  },
  {
    text: "For a D visa",
    detail: "90 days insurance, money and accommodation, and a flight booking.",
  },
  {
    text: "Interview",
    detail: "Attend yourself. Fingerprints are taken.",
  },
];

export const SOURCES = [S.emb, S.mfa, S.eu];

export const CIVIL_STEPS = [
  {
    step: "Original certificate in Nepal",
    detail: "Names and dates must match the passports.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Legalises the document.",
  },
  {
    step: "Slovak Embassy, New Delhi",
    detail: "Superlegalises it before anything else.",
  },
  {
    step: "Official Slovak translation",
    detail: "By a translator on the Slovak Ministry of Justice list.",
  },
];

export const CIVIL_SOURCE = [S.emb, S.mfa];

export const INCOME: [string, string][] = [
  [
    "Temporary residence for family reunion",
    "200 euros. Older pages show 132.50 or 135, so confirm",
  ],
  ["National D visa", "33 euros, paid in Indian rupees"],
  ["Residence card", "10 euros, or 39 euros for 2 working days"],
  ["Children under 18", "The EU portal says no application fee"],
  ["D visa decision", "Within 30 days"],
  ["Residence decision", "Within 90 days"],
  ["Extra costs", "Translation, superlegalisation, Delhi travel and insurance"],
];

export const INCOME_SOURCE = [S.iom, S.emb, S.eu];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "A visit visa does not give residence in Slovakia.",
  "The embassy says holders of a Schengen visa cannot apply for residence at the Foreign Police.",
];

export const VISIT_SOURCE = [S.emb];

export const OFFICIAL_FORMS = [
  {
    label: "National D visa application form (English)",
    url: "https://www.minv.sk/swift_data/source/policia/hranicna_a_cudzinecka_policia/ocp/ziadosti/viza/slovenske_viza/ziadost_o_narodne_vizum_eng.pdf",
  },
  {
    label: "Book a family D visa appointment",
    url: "https://www.mzv.sk/en/web/dilli-en/services-and-services/national-visa/family-reunification",
  },
  {
    label: "Residence applications at the New Delhi embassy",
    url: "https://www.mzv.sk/en/web/dilli-en/services/residence",
  },
  {
    label: "Current document list for family reunification",
    url: "https://www.mzv.sk/en/web/en/visa-and-services/residence-of-foreign-nationals-in-slovakia",
  },
];

export const VERIFY = [
  "The residence fee on the day you apply.",
  "How much money the police or embassy expect to see.",
  "Appointment dates, which can take a long time.",
  "That every paper will still be under 90 days old when filed.",
  "Whether the family member may work in the first year.",
];
