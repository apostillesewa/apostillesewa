// Romania guide content. Sources are linked on the page.

export const CHECKED = "27 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-romania_en",
  },
  igi: {
    label: "IGI: family reunification",
    url: "https://igi.mai.gov.ro/en/family-reunification-2/",
  },
  visa: { label: "IGI: long-stay visa", url: "https://igi.mai.gov.ro/en/long-stay-visa/" },
  fees: { label: "eViza visa fees", url: "https://eviza.mae.ro/en/VisaFees" },
  pay: { label: "Embassy payment page", url: "https://newdelhi.mae.ro/en/node/988" },
  contact: { label: "Embassy contact page", url: "https://newdelhi.mae.ro/en/node/397" },
};

export const FEE_ALERT = {
  title: "Long-stay visa fee: €300",
  body: "Romania's eViza site and IGI give the long-stay visa fee as €300 from 27 April 2026. The Embassy's payment page in New Delhi still lists 12,000 rupees. Ask the Embassy for the exact amount before you transfer money.",
  source: S.fees,
};

export const PROCESS = [
  {
    step: "Legalise the papers",
    detail: "Marriage and birth certificates and, for the visa, a police clearance certificate.",
  },
  {
    step: "IGI approval in Romania",
    detail: "The sponsor applies in their county. IGI decides within three months.",
  },
  {
    step: "Visa in New Delhi",
    detail: "Apply with the approval within 60 days of the date it was issued.",
  },
  { step: "Travel", detail: "The first visa is valid for 90 days." },
  { step: "Residence permit", detail: "Apply to IGI before the visa expires." },
];

export const SPONSOR = [
  {
    text: "A valid right to sponsor",
    detail:
      "Temporary permit valid for one year, EU Blue Card, ICT permit, long-term residence or protection status.",
  },
  { text: "Application on the IGI portal", detail: "The portal creates the form." },
  { text: "Copy of your residence permit and the family member's passport" },
  { text: "Proof of relationship", detail: "Legalised and translated." },
  {
    text: "Authentic statements",
    detail:
      "That the family will live with you, and that there is no bigamy or polygamy. Parents and some children need more.",
  },
  { text: "Proof of legal housing" },
  {
    text: "Proof of means",
    detail:
      "The gross minimum wage (4,325 lei from 1 July 2026) for each family member, on top of your own needs.",
  },
  { text: "Social health insurance" },
  { text: "Family member's recent colour photo, 3/4" },
];

export const APPLICANT = [
  {
    text: "Legalised marriage or birth certificate",
    detail: "Translated. The sponsor also needs it for IGI.",
  },
  { text: "IGI approval", detail: "Used within 60 days of its date." },
  { text: "D visa form, photo and passport" },
  { text: "Travel medical insurance", detail: "At least €30,000 for the whole visa period." },
  { text: "Police clearance certificate", detail: "Legalised." },
  { text: "Visa fee", detail: "Confirm the amount with the Embassy." },
];

export const SOURCES = [S.eu, S.igi, S.visa];

export const CIVIL_STEPS = [
  {
    step: "Get the record in Nepal",
    detail: "In English, with names and dates matching the passports.",
  },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Embassy of Nepal, New Delhi",
    detail: "Ask the Embassy of Romania whether it needs this stamp first.",
  },
  { step: "Embassy of Romania, New Delhi", detail: "Legalisation." },
  {
    step: "Translation",
    detail: "Ask IGI which translation it accepts, usually Romanian by an authorised translator.",
  },
];

export const PAYMENT: [string, string][] = [
  ["Beneficiary name", "EMBASSY OF ROMANIA"],
  ["Account number", "409000454275"],
  ["Bank and branch", "RBL Bank, 23 Basant Lok, Community Centre, Vasant Vihar, New Delhi 110057"],
  ["IFSC code", "RATN0000182"],
  ["Enter with payment", "SE number, name, passport number"],
];

export const PAY_SOURCES = [S.pay, S.contact];

export const VERIFY = [
  "The visa fee in rupees: the Embassy page and the €300 figure do not match.",
  "The bank details on the Embassy page, on the day you pay.",
  "Whether the Embassy of Nepal stamp is needed before Romanian legalisation, and each fee.",
  "How many months of income IGI wants to see.",
  "Whether the applicant must attend in person, and the Embassy's current document list.",
];
