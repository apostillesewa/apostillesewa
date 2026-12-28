// Belgium guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  eu: {
    label: "EU Immigration Portal: family member in Belgium",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-belgium_en",
  },
  family: {
    label: "Immigration Office: sponsor legally residing in Belgium",
    url: "https://dofi.ibz.be/en/themes/third-country-nationals/family-reunification/sponsor-third-country-national/residing-legally",
  },
  means: {
    label: "Immigration Office: means of subsistence",
    url: "https://dofi.ibz.be/en/stable-regular-and-adequate-means-subsistence",
  },
  apply: {
    label: "Immigration Office: visa D application for family reunification",
    url: "https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/regroupement-familial/visa-d-application-family-reunification",
  },
  nepal: {
    label: "Embassy of Belgium: visa for Belgium if you live in Nepal",
    url: "https://india.diplomatie.belgium.be/en/travel-belgium/visa-belgium/visa-belgium-if-you-live-nepal",
  },
  vfs: {
    label: "VFS Global: Belgium long-stay visa",
    url: "https://visa.vfsglobal.com/one-pager/belgium/india/english/index.html",
  },
  legal: {
    label: "Embassy of Belgium: legalisation of documents",
    url: "https://india.diplomatie.belgium.be/en/legalisation-documents",
  },
  fee: {
    label: "Immigration Office: contribution fee for 2026",
    url: "https://dofi.ibz.be/en/news/contribution-fee-indexation",
  },
  form: { label: "Visa On Web: online application", url: "https://visaonweb.diplomatie.be/" },
};

export const ALERT = {
  title: "Belgium changed its family rules on 18 August 2025",
  body: "Husband and wife must normally both be 21 (18 if the marriage existed before the sponsor came to Belgium). The income needed went up, and sponsors with a permanent right to stay usually wait 2 years, or 1 year if the family already existed. Some sponsors who were in Belgium before the change can still use the old conditions until 18 August 2027.",
  source: S.means,
};

export const PROCESS = [
  { step: "Check the sponsor's permit and rules", detail: "Old or new conditions, and any wait." },
  { step: "Legalise the papers", detail: "Nepal MOFA, then the Belgian consulate in Kathmandu." },
  { step: "Fill in Visa On Web", detail: "Pay the fees before you go." },
  { step: "Submit at VFS New Delhi", detail: "In person, with photo and fingerprints." },
  { step: "Travel and register", detail: "Town hall within 8 working days." },
];

export const SPONSOR = [
  {
    text: "A right to stay for more than three months",
    detail: "Your permit type decides which rules apply.",
  },
  { text: "Enough stable income", detail: "See the monthly amounts below." },
  { text: "Proof of income", detail: "At least the last 6 months. Ideally 12 months." },
  {
    text: "Suitable accommodation",
    detail: "Proof of ownership or a registered rental contract.",
  },
  {
    text: "Health insurance for the family",
    detail: "Letter from your mutualité, or travel insurance of 30,000 euros for 3 months.",
  },
  { text: "Copy of residence permit, front and back" },
];

export const APPLICANT = [
  { text: "Passport valid more than 12 months", detail: "Copy every page for VFS." },
  {
    text: "Visa On Web form, printed and signed",
    detail: "With a colour photo, white background.",
  },
  { text: "Marriage or birth certificate", detail: "Legalised in Kathmandu." },
  { text: "Police certificate", detail: "Age 18 and over. Legalised." },
  { text: "Medical certificate", detail: "From the listed doctor in Kathmandu, plus one copy." },
  { text: "Proof of both fee payments", detail: "Contribution fee and visa fee." },
];

export const SOURCES = [S.eu, S.family, S.nepal, S.apply, S.form];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  {
    step: "Translation",
    detail: "Papers not in English need a sworn translation into Dutch, French or German.",
  },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Honorary Consulate of Belgium, Kathmandu",
    detail: "Legalisation. Ask the consulate for its hours and fee. No trip to Delhi for this.",
  },
];

export const CIVIL_SOURCE = [S.legal, S.nepal];

export const INCOME: [string, string][] = [
  ["Sponsor and spouse", "2,456.97 euros net a month"],
  ["Sponsor, spouse and one child", "about 2,680 euros net a month"],
  ["Sponsor, spouse and two children", "about 2,904 euros net a month"],
  ["Sponsors who still have the old rules", "base amount 2,217.47 euros net a month"],
];

export const INCOME_SOURCE = [S.means, S.fee];

export const VISIT = [
  "A short visit (C visa) allows up to 90 days. It does not give residence or a right to work.",
  "The Embassy of Switzerland in Kathmandu handles Belgian short-stay visas.",
  "The visa fee is 90 euros, 45 euros for ages 6 to 12, and free under 6.",
  "Take travel insurance, proof of the family link and proof of who pays and where you will stay.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.nepal];

export const VERIFY = [
  "Whether the old or new conditions apply to your sponsor, and whether a waiting period applies.",
  "The contribution fee and income figure on the day you pay. The fee changes every 1 January.",
  "The visa fee, service fee, photo size and number of copies on the VFS page.",
  "Whether your translation is accepted, before you pay for it.",
  "The listed medical doctor, before you book.",
];
