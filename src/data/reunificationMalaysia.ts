// Malaysia guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  plks: {
    label: "Immigration: foreign worker pass rules",
    url: "https://www.imi.gov.my/index.php/en/main-services/pass/visitor-pass/visitors-pass-temporary-employment/",
  },
  policy: {
    label: "Immigration (ESD): Employment Pass salary policy 2026",
    url: "https://esd.imi.gov.my/portal/pdf/Revised_Expatriate_Salary_Policy.pdf",
  },
  esd: {
    label: "Immigration (ESD): Dependant Pass guidebook",
    url: "https://esd.imi.gov.my/portal/pdf/ESD_Online_Guidebook_V6_2025_(14042025).pdf",
  },
  lts: {
    label: "Immigration: Long-Term Social Visit Pass",
    url: "https://www.imi.gov.my/index.php/en/main-services/pass/visitor-pass/social-visit-pass/long-term-social-visit-pass/",
  },
  vdr: {
    label: "Immigration: Visa With Reference",
    url: "https://www.imi.gov.my/index.php/en/visa-with-reference/",
  },
  att: {
    label: "Embassy of Malaysia, Kathmandu: attestation",
    url: "https://www.kln.gov.my/web/npl_kathmandu/other_information/-/asset_publisher/2TQe/content/checklist-for-issuance-of-attestation?inheritRedirect=false",
  },
  visa: {
    label: "Embassy of Malaysia, Kathmandu: visit visa",
    url: "https://www.kln.gov.my/web/npl_kathmandu/requirement_foreigner",
  },
};

export const ALERT = {
  title: "Ordinary work permit holders cannot bring family",
  body: "If you work in Malaysia on the foreign worker pass (PLKS), as most factory, construction, security, plantation and service workers do, your family cannot join you to live there. Check your pass before you spend money on documents.",
  source: S.plks,
};

export const PROCESS = [
  {
    step: "Check the sponsor's pass",
    detail: "Employment Pass, Malaysian citizen or permanent resident. Not the worker pass.",
  },
  {
    step: "Choose the family pass",
    detail: "Dependant Pass or Long-Term Social Visit Pass.",
  },
  {
    step: "Attest Nepali certificates",
    detail: "Nepal MOFA or notary, then the Malaysian Embassy in Kathmandu.",
  },
  {
    step: "Sponsor applies",
    detail: "The employer or the Malaysian family member files with Immigration.",
  },
  {
    step: "Get the visa",
    detail: "After approval, follow the letter for the entry visa.",
  },
  {
    step: "Get the pass endorsed",
    detail: "In Malaysia, in the passport.",
  },
  {
    step: "Renew on time",
    detail: "The family pass depends on the sponsor's status.",
  },
];

export const SPONSOR = [
  {
    text: "Who can sponsor",
    detail: "An Employment Pass holder, a Malaysian citizen or a permanent resident.",
  },
  {
    text: "Salary for an Employment Pass",
    detail:
      "From 1 June 2026: Category I RM 20,000 or more, II RM 10,000 to 19,999, III RM 5,000 to 9,999. All three allow dependants.",
  },
  {
    text: "Employer's part",
    detail: "The company files through Immigration's expatriate system, with its support letter.",
  },
  {
    text: "Malaysian citizen sponsor",
    detail: "MyKad copy, forms, declarations and proof of support as the category asks.",
  },
  {
    text: "Pass and passport",
    detail: "Copies of the current passport and work pass.",
  },
  {
    text: "Bond",
    detail: "Some categories need a security or personal bond.",
  },
];

export const APPLICANT = [
  {
    text: "Passport",
    detail: "Valid more than 12 months for a Dependant Pass, with blank pages.",
  },
  {
    text: "Photo",
    detail: "Light blue background, 3.5 x 5.0 cm for a Dependant Pass.",
  },
  {
    text: "Marriage certificate",
    detail: "In English, attested by the Malaysian Embassy. Get it attested in the year you apply.",
  },
  {
    text: "Birth certificate",
    detail: "For each child, in English and attested.",
  },
  {
    text: "Application forms",
    detail: "The Imm forms for your category, from Immigration.",
  },
  {
    text: "Appear for attestation",
    detail: "You attend the embassy yourself to submit and collect.",
  },
  {
    text: "Parents and older children",
    detail: "Not on a Dependant Pass. The Long-Term Social Visit Pass may apply.",
  },
];

export const SOURCES = [
  S.esd,
  S.policy,
  S.lts,
  S.att,
  {
    label: "Malaysia Budget 2027 speech: work for Category I spouses",
    url: "https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/bs27.pdf",
  },
  { label: "Expatriate Services Division: refunds end in 2027", url: "https://esd.imi.gov.my/portal/" },
];

export const CIVIL_STEPS = [
  {
    step: "Ward or issuing office",
    detail: "Issues the certificate. Get an English version or translation.",
  },
  {
    step: "Nepal MOFA or Notary Public",
    detail: "The Malaysian Embassy accepts either. Ask your sponsor if MOFA is required.",
  },
  {
    step: "Embassy of Malaysia, Kathmandu",
    detail: "Attend yourself. NPR 700 per document.",
  },
  {
    step: "Collect in person",
    detail: "The embassy's target is four working days.",
  },
];

export const CIVIL_SOURCE = [S.att, S.esd];

export const INCOME: [string, string][] = [
  ["Employment Pass salary", "RM 5,000 a month basic or more, by category"],
  [
    "Husband of a Malaysian citizen",
    "Sponsor support, with at least RM 2,000 a month if Form J is used",
  ],
  ["Embassy attestation", "NPR 700 per document"],
  ["Dependant Pass processing", "14 working days, as the guidebook states"],
  ["Pass and visa fees", "Check the current amount with Immigration or the sponsor"],
  ["Extra costs", "MOFA fee, translation, insurance and flights"],
  [
    "Spouse working, from 1 January 2027",
    "Allowed for a Category I holder's spouse on a Dependant Pass. Conditions apply",
  ],
  ["Refused applications, from 1 January 2027", "No refunds for applications filed through ESD"],
];

export const INCOME_SOURCE = [S.policy, S.vdr, S.att, S.esd];

export const VISIT = [
  "A family visit uses a social visit visa. Nepalis apply online as an eVISA.",
  "The embassy lists RM 20 visa fee and RM 105 processing fee.",
  "You need a passport valid over six months, a return ticket, a white background photo and at least USD 500 or a bank statement.",
  "A visit does not let your family live or work there. Do not overstay.",
];

export const VISIT_SOURCE = [S.visa];

export const OFFICIAL_FORMS = [
  {
    label: "Form IMM.12",
    url: "https://www.imi.gov.my/portal2017/images/pdf/IMM12.pdf",
  },
  {
    label: "Form IMM.38",
    url: "https://www.imi.gov.my/portal2017/images/pdf/IM38.pdf",
  },
  {
    label: "Form IMM.55",
    url: "https://www.imi.gov.my/portal2017/images/pdf/Imm55.PDF",
  },
  {
    label: "Form IMM.10 (expatriate family)",
    url: "https://www.imi.gov.my/portal2017/images/pdf/IMM10.pdf",
  },
  {
    label: "Sponsor declaration",
    url: "http://www.imi.gov.my/wp-content/uploads/2022/03/Borang_Kenyatan_Penaja.pdf",
  },
  {
    label: "Long-Term Social Visit Pass: all lists and forms",
    url: "https://www.imi.gov.my/index.php/en/main-services/pass/visitor-pass/social-visit-pass/long-term-social-visit-pass/",
  },
  {
    label: "Visa With Reference for citizens' spouses",
    url: "https://www.imi.gov.my/index.php/en/visa-with-reference/",
  },
  {
    label: "Embassy attestation checklist",
    url: "https://www.kln.gov.my/web/npl_kathmandu/other_information/-/asset_publisher/2TQe/content/checklist-for-issuance-of-attestation?inheritRedirect=false",
  },
];

export const VERIFY = [
  "Which pass the sponsor holds, and whether it allows dependants.",
  "The current pass, processing and visa fees.",
  "Whether Nepal MOFA attestation is needed as well as the embassy.",
  "How old the attested certificates may be.",
  "Rules for Sabah and Sarawak, which can differ.",
];
