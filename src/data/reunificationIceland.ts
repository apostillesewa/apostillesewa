// Iceland guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  sp: {
    label: "Directorate of Immigration: residence permit for spouse",
    url: "https://island.is/en/residence-permit-for-spouse",
  },
  req: {
    label: "Island.is: requirements for a spouse permit",
    url: "https://island.is/en/residence-permit-for-spouse/requirements",
  },
  doc: {
    label: "Island.is: supporting documents",
    url: "https://island.is/en/residence-permit-for-spouse/supporting-documents",
  },
  grant: {
    label: "Island.is: after the permit is granted",
    url: "https://island.is/en/residence-permit-for-spouse/permit-granted",
  },
  money: {
    label: "Island.is: support amounts from 18 May 2026",
    url: "https://island.is/en/news/higher-amount-as-means-of-support",
  },
  wait: {
    label: "Directorate of Immigration: family applications and waiting time",
    url: "https://island.is/en/o/directorate-of-immigration/have-applied-family",
  },
  emb: {
    label: "Embassy of Iceland in New Delhi",
    url: "https://www.government.is/ministries/diplomatic-missions/new-delhi-india/embassy-information/",
  },
  nor: {
    label: "Norway in India: entry visa for Nepalis going to Iceland",
    url: "https://www.norway.no/en/india/services-info/visitors-visa-res-permit/res-permit/",
  },
  bill: {
    label: "Iceland Review: government approves residence permit bill (October 2026)",
    url: "https://www.icelandreview.com/news/iceland-government-clears-residence-permit-bill-2026/",
  },
};

export const ALERT = {
  title: "A stricter law is proposed. Check it before you pay",
  body: "A bill would require both husband and wife to be at least 24, two years of living together for unmarried partners, and suitable housing. It was not law in the sources we could read. The fee is 110,000 ISK, so ask the Directorate of Immigration which rules apply before you pay.",
  source: S.bill,
};

export const PROCESS = [
  {
    step: "Check the sponsor and the rules",
    detail: "The permit type, your age and the money must qualify.",
  },
  {
    step: "Legalise your papers",
    detail: "Nepal MOFA, then the Icelandic Embassy in New Delhi.",
  },
  {
    step: "Fill in form D-101",
    detail: "Both of you sign. It is submitted on paper only.",
  },
  {
    step: "Pay and submit in Iceland",
    detail: "Pay 110,000 ISK and send the receipt with the file.",
  },
  {
    step: "Wait in Nepal",
    detail: "The 2025 average was 7.5 months.",
  },
  {
    step: "Collect the entry visa",
    detail: "Through the VFS centre in Kathmandu.",
  },
  {
    step: "Arrive and register",
    detail: "Photo, notice of residence and any medical exam, within 90 days of the permit.",
  },
];

export const SPONSOR = [
  {
    text: "Permit or citizenship",
    detail: "Icelandic or Nordic citizen, permanent permit, or a permit that allows family.",
  },
  {
    text: "Signed consent",
    detail: "Page 11 of the form.",
  },
  {
    text: "Money",
    detail: "415,922 ISK a month before tax for a married couple.",
  },
  {
    text: "Home address",
    detail: "You must live at the same address.",
  },
  {
    text: "Clean record",
    detail: "Certain convictions in the last 5 years can block the permit.",
  },
];

export const APPLICANT = [
  {
    text: "Form D-101",
    detail: "Signed. Paper only.",
  },
  {
    text: "Passport copy",
    detail: "Photo and signature pages. Valid 90 days past the permit.",
  },
  {
    text: "Passport photo",
    detail: "35 x 45 mm.",
  },
  {
    text: "Marriage certificate",
    detail: "Legalised. Partners need single or marital status certificates.",
  },
  {
    text: "Police clearance",
    detail: "From Nepal, not older than 12 months.",
  },
  {
    text: "Health insurance",
    detail: "6 months, at least 2,000,000 ISK, from an insurer allowed in Iceland.",
  },
  {
    text: "Payment receipt",
    detail: "Proof of the bank transfer.",
  },
];

export const SOURCES = [S.sp, S.req, S.doc];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Clear certificates with matching names.",
  },
  {
    step: "Translation",
    detail: "By an authorised translator if not in English or a Nordic language.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Attestation in Kathmandu.",
  },
  {
    step: "Icelandic Embassy legalisation",
    detail: "In New Delhi. A translation may need legalising too.",
  },
];

export const CIVIL_SOURCE = [S.doc, S.emb];

export const INCOME: [string, string][] = [
  ["Married couple", "415,922 ISK a month before tax. One of you may show it for both"],
  ["Unmarried partners", "Each shows own money: 259,951 ISK a month for one person"],
  ["Each extra adult", "129,976 ISK a month"],
  ["Application fee", "110,000 ISK, not refunded if you cancel"],
  ["Health insurance cover", "At least 2,000,000 ISK for 6 months"],
  ["Entry visa centre in Kathmandu", "Service charge listed as 27 euros"],
  ["Legalisation, translation, post", "Vary"],
];

export const INCOME_SOURCE = [S.money, S.sp, S.req, S.nor];

export const VISIT = [
  "If you need a visa, you generally may not travel to Iceland while your spouse application is processed.",
  "There is an exception for some people already in Iceland on a valid visa. Ask before you rely on it.",
  "Do not buy a non-refundable ticket before you have the entry visa.",
];

export const VISIT_SOURCE = [S.sp];

export const OFFICIAL_FORMS = [
  {
    label: "Spouse permit: official page and latest form",
    url: "https://island.is/en/residence-permit-for-spouse",
  },
  {
    label: "Spouse permit: supporting documents",
    url: "https://island.is/en/residence-permit-for-spouse/supporting-documents",
  },
  {
    label: "Children: supporting documents",
    url: "https://island.is/en/residence-permit-for-children/supporting-documents",
  },
  {
    label: "How to pay the fee (official bank details)",
    url: "https://island.is/en/o/directorate-of-immigration/fees",
  },
];

export const VERIFY = [
  "Whether the age 24, two-year and housing rules have become law, and from which date.",
  "That the sponsor's exact permit allows family reunification today.",
  "The current fee and support amounts.",
  "How the Embassy in New Delhi accepts documents from Nepal, and its charge.",
  "That your health insurer is allowed to operate in Iceland.",
  "The current address and opening days of the Kathmandu visa centre.",
];
