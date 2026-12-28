// Bulgaria guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal: family member in Bulgaria",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-bulgaria_en",
  },
  law: {
    label: "State Gazette: Foreigners Act amendments 2025, Art. 33f (Bulgarian)",
    url: "https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=235575",
  },
  visa: {
    label: "Bulgarian MFA: long-stay visa D",
    url: "https://www.mfa.bg/upload/99380/2_Visa_D.pdf",
  },
  nepal: {
    label: "Bulgarian MFA: Nepal page",
    url: "https://www.mfa.bg/en/embassyinfo/nepal",
  },
  fees: {
    label: "Bulgarian MFA: consular fees",
    url: "https://www.mfa.bg/en/services-travel/consular-services/fees",
  },
  wage: {
    label: "Radio Bulgaria: minimum wage for 2027",
    url: "https://bnrnews.bg/en/post/553086/minimum-monthly-wage-in-bulgaria-for-2027-set-at-euro660-hourly-wage-at-euro398",
  },
  vfs: {
    label: "VFS Global: Bulgaria short-stay visa from India",
    url: "https://visa.vfsglobal.com/one-pager/Bulgaria/India/english/",
  },
};

export const ALERT = {
  title: "The sponsor applies in Bulgaria first",
  body: "For most sponsors the family cannot start in New Delhi. The sponsor needs at least one year of permitted residence and applies to the Migration Directorate. Holders of an EU Blue Card and intra-company transferees do not need to wait one year. After approval, the family member has 6 months to apply for the D visa.",
  source: S.law,
};

export const PROCESS = [
  { step: "Sponsor applies in Bulgaria", detail: "At the Migration Directorate." },
  { step: "Decision", detail: "The law gives one month." },
  { step: "Legalise the papers", detail: "MOFA, Nepal Embassy, then Bulgarian Embassy." },
  { step: "Visa D in New Delhi", detail: "In person, with an interview." },
  { step: "Travel and apply for the permit", detail: "At least 14 days before the visa ends." },
];

export const SPONSOR = [
  {
    text: "At least one year of permitted residence",
    detail: "Not needed for EU Blue Card holders or intra-company transferees.",
  },
  { text: "Family reunification application", detail: "One for each family member." },
  { text: "Suitable accommodation", detail: "Proof of the home the family will live in." },
  {
    text: "Stable income without social assistance",
    detail: "At least the minimum wage or minimum pension.",
  },
  { text: "Copy of the family member's passport", detail: "Valid at least 6 months." },
  { text: "Marriage or birth certificate", detail: "Legalised and in Bulgarian." },
];

export const APPLICANT = [
  { text: "Visa D application form", detail: "Signed, with a recent colour photo." },
  { text: "Passport valid 18 months", detail: "With 2 empty pages, and copies." },
  { text: "Marriage or birth certificate", detail: "Legalised and in Bulgarian." },
  { text: "Police certificate", detail: "Age 18 and over. Legalised." },
  {
    text: "Travel medical insurance",
    detail: "At least 30,000 euros, from an EU-licensed insurer.",
  },
  { text: "Proof of funds and accommodation", detail: "The Embassy lists six monthly wages." },
];

export const SOURCES = [S.law, S.eu, S.visa];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  { step: "Embassy of Nepal, New Delhi", detail: "Certifies the MOFA stamp." },
  { step: "Embassy of Bulgaria, New Delhi", detail: "Consular legalisation." },
  { step: "Bulgarian translation", detail: "Ask the Embassy which translations it accepts." },
];

export const CIVIL_SOURCE = [S.nepal, S.visa];

export const INCOME: [string, string][] = [
  ["Minimum wage from 1 January 2027", "660 euros a month"],
  ["Minimum wage until 31 December 2026", "620.20 euros a month"],
  ["Six monthly wages (Embassy visa list)", "3,960 euros at the 2027 wage"],
];

export const INCOME_SOURCE = [S.visa, S.wage];

export const VISIT = [
  "A short visit visa allows up to 90 days. It does not give residence or a right to work.",
  "The Bulgarian Embassy in New Delhi is responsible for Nepal. Confirm where to submit.",
  "A family visit usually needs an Invitation-Declaration from the host, certified by a notary and the Migration Directorate in Bulgaria.",
  "Take travel insurance, proof of the family link and proof of funds.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.vfs, S.nepal];

export const VERIFY = [
  "Which permit the sponsor holds, and whether the one-year rule applies.",
  "How the Migration Directorate counts the income for your family size.",
  "The police certificate route and any extra paper the Embassy asks for.",
  "The visa fee, appointment date and accepted translator.",
  "Whether your family members may work under the sponsor's permit.",
];
