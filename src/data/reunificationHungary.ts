// Hungary guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  oif: {
    label: "Hungarian immigration authority (OIF): family reunification",
    url: "https://oif.gov.hu/en/residence-permit-for-the-purpose-of-family-reunification",
  },
  emp: {
    label: "OIF: employment residence permit (no family reunification)",
    url: "https://oif.gov.hu/en/residence-permit-for-the-purpose-of-employment",
  },
  gw: {
    label: "OIF: guest worker residence permit (no family reunification)",
    url: "https://oif.gov.hu/en/residence-permit-for-guest-workers",
  },
  eu: {
    label: "EU Immigration Portal: family member in Hungary",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-hungary_en",
  },
  dvisa: {
    label: "Embassy of Hungary New Delhi: D visa and residence permit",
    url: "https://delhi.mfa.gov.hu/en/3-d-type-long-term-resident-permit-application",
  },
  legal: {
    label: "Embassy of Hungary New Delhi: diplomatic legalisation",
    url: "https://delhi.mfa.gov.hu/en/4_2_4-diplomatic-legalisation",
  },
  fees: {
    label: "Embassy of Hungary New Delhi: consular fees",
    url: "https://delhi.mfa.gov.hu/en/1_5-consular-fees",
  },
  vfs: {
    label: "VFS Global: Hungary visa from India",
    url: "https://visa.vfsglobal.com/ind/en/hun",
  },
  vfsf: {
    label: "VFS Global: Hungary visa categories and fees",
    url: "https://visa.vfsglobal.com/one-pager/hungary/India/english/",
  },
};

export const ALERT = {
  title: "First check the sponsor's permit. Many workers cannot bring family",
  body: "Family reunification is not allowed if the person in Hungary holds a guest worker, seasonal, ordinary employment, White Card, study or training permit. Check the permit card before you spend money on papers.",
  source: S.oif,
};

export const PROCESS = [
  {
    step: "Check the sponsor's permit",
    detail: "It decides whether you can apply at all.",
  },
  {
    step: "Prepare and legalise papers",
    detail: "Nepal MOFA first, then the Hungarian Embassy in New Delhi.",
  },
  {
    step: "Fill in two forms",
    detail: "The residence permit form and Appendix 9.23.",
  },
  {
    step: "Get approval for an appointment",
    detail: "Email the Embassy. Long-term applications need consular approval.",
  },
  {
    step: "Submit at VFS New Delhi",
    detail: "Fee and biometrics, then an Embassy interview.",
  },
  {
    step: "Wait for the decision",
    detail: "21 days on paper, or 70 days if work is included. Often longer.",
  },
  {
    step: "Travel and collect the card",
    detail: "Enter within 3 months of approval.",
  },
];

export const SPONSOR = [
  {
    text: "Permit that allows family",
    detail: "A copy of the residence permit or card.",
  },
  {
    text: "Proof of accommodation",
    detail: "Lease, property sheet or the landlord's written consent.",
  },
  {
    text: "Income and savings",
    detail: "Proof of job or business, pay and bank statements for 6 months.",
  },
  {
    text: "Notarised statement of support",
    detail: "A promise to house and support the family.",
  },
  {
    text: "Passport copy",
    detail: "All pages that show identity and stamps.",
  },
];

export const APPLICANT = [
  {
    text: "Residence permit application form",
    detail: "Latin block letters, signed inside the box.",
  },
  {
    text: "Appendix 9.23",
    detail: "Family reunification details.",
  },
  {
    text: "Passport and old passports",
    detail: "Issued within 10 years, 2 blank pages.",
  },
  {
    text: "2 recent photos",
    detail: "Not older than 3 months.",
  },
  {
    text: "Marriage or birth certificate",
    detail: "Legalised. English, or with a translation.",
  },
  {
    text: "Police clearance certificate",
    detail: "Often asked, though not on the authority's list. Ask the Embassy.",
  },
  {
    text: "Health insurance",
    detail: "Full cover for the stay.",
  },
];

export const SOURCES = [S.oif, S.eu, S.dvisa];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Recent, clear certificates with matching names.",
  },
  {
    step: "Translation",
    detail: "English or Hungarian for anything in Nepali.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Hungarian Embassy legalisation",
    detail: "In New Delhi, by appointment or by post. About 10 days.",
  },
];

export const CIVIL_SOURCE = [S.legal];

export const INCOME: [string, string][] = [
  [
    "Minimum income",
    "No fixed figure is published. The authority checks that the family can be supported",
  ],
  [
    "Application fee at the consulate",
    "110 euros. The visa centre's India page shows 123 euros (Rs 11,740), so confirm",
  ],
  ["Biometrics service charge", "Rs 1,920"],
  ["Legalisation at the Embassy", "Rs 2,280 (schedule of January 2024)"],
  ["Translation, insurance, travel to Delhi", "Vary"],
];

export const INCOME_SOURCE = [S.eu, S.vfsf, S.fees];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "Do not use a visit visa to move to Hungary for family life.",
  "Do not buy a non-refundable ticket before the visa is issued.",
];

export const VISIT_SOURCE = [S.dvisa];

export const OFFICIAL_FORMS = [
  {
    label: "Embassy page: how to apply for the D visa and residence permit",
    url: "https://delhi.mfa.gov.hu/en/3-d-type-long-term-resident-permit-application",
  },
  {
    label: "OIF information on family reunification",
    url: "https://oif.gov.hu/en/residence-permit-for-the-purpose-of-family-reunification",
  },
  {
    label: "Embassy page: legalising Nepali documents",
    url: "https://delhi.mfa.gov.hu/en/4_2_4-diplomatic-legalisation",
  },
];

export const VERIFY = [
  "That the sponsor's exact permit allows family reunification today.",
  "That the Embassy accepts your application from Nepal. Its page speaks of Nepali nationals staying legally in India.",
  "Which documents must be legalised or translated into Hungarian.",
  "The current fee and appointment method before you travel.",
  "Whether your family member may work, which can need a separate work appendix.",
];
