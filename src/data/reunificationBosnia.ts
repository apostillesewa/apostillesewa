// Bosnia and Herzegovina guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  visa: {
    label: "BiH Embassy: long-stay (D) visa",
    url: "https://varsava.mvp.gov.ba/en/visa-d-longstay-visa",
  },
  nepal: {
    label: "BiH Foreign Ministry: visas for Nepal",
    url: "https://mvp.gov.ba/en/org_cmd57sdlc000nn43u2rk8pgsd_638886823957420798",
  },
  spouse: {
    label: "Service for Foreigners' Affairs: spouse checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2358/1-family-reunification-spouse-with-partner-who-has-approved",
  },
  child: {
    label: "Service for Foreigners' Affairs: child checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2365/1-family-reunification-child-of-parent-who-is-an-alien",
  },
  inv: {
    label: "Service for Foreigners' Affairs: D visa invitation",
    url: "https://sps.gov.ba/dokumenti/231/en-ovjera-pozivnog-pisma/2340/for-issuance-of-visa-type-d-natural-person",
  },
  info: {
    label: "Ministry of Security: entry and stay of foreigners",
    url: "https://msb.gov.ba/inf_za_strance/default.aspx?id=14555&langTag=en-US",
  },
  rule: {
    label: "Rulebook on entry and stay of foreigners (copy)",
    url: "https://www.paragraf.ba/propisi/bih/pravilnik-o-ulasku-i-boravku-stranaca.html",
  },
};

export const ALERT = {
  title: "Apply for residence before the D visa runs out",
  body: "The D visa is not the residence permit. Apply for temporary residence no later than 15 days before the visa ends.",
  source: S.info,
};

export const PROCESS = [
  {
    step: "Check the sponsor",
    detail: "Only some permit holders can bring family.",
  },
  {
    step: "Verify the invitation",
    detail: "The sponsor gets it certified in Bosnia.",
  },
  {
    step: "Prepare Nepali papers",
    detail: "Fresh certificates, MOFA attestation, legalisation and translation.",
  },
  {
    step: "Apply for a D visa",
    detail: "In person at the Embassy in New Delhi.",
  },
  {
    step: "Travel to Bosnia",
    detail: "Keep your originals with you.",
  },
  {
    step: "Apply for residence",
    detail: "At the Service for Foreigners' Affairs, 15 days or more before the visa ends.",
  },
  {
    step: "Renew on time",
    detail: "The first permit is for up to one year.",
  },
];

export const SPONSOR = [
  {
    text: "Who can sponsor",
    detail:
      "A BiH citizen, permanent resident, Blue Card holder or refugee, or a temporary resident of a year or more with good prospects.",
  },
  {
    text: "Invitation letter",
    detail: "Certified by the Service for Foreigners' Affairs, with a promise to cover costs.",
  },
  {
    text: "Money",
    detail: "Proof of income or funds, and a guarantee certified by a municipality or notary.",
  },
  {
    text: "Home",
    detail: "Property papers or a rental contract, with the landlord's consent.",
  },
  {
    text: "Passport and permit",
    detail: "Copies of the passport and the residence decision.",
  },
  {
    text: "Household statement",
    detail: "A statement that you will live together.",
  },
];

export const APPLICANT = [
  {
    text: "Visa form",
    detail: "The D visa form, completed and signed, with one photo 35 x 45 mm.",
  },
  {
    text: "Passport",
    detail: "Valid at least three months longer than the visa or permit you ask for.",
  },
  {
    text: "Marriage or birth certificate",
    detail:
      "Newly issued: under 3 months old for the visa, under 6 months for residence. With a certified translation.",
  },
  {
    text: "Police certificate",
    detail:
      "From Nepal. Under 6 months old for residence, and under 3 months if you file it with the visa.",
  },
  {
    text: "Medical certificate",
    detail: "For the residence permit, not older than three months.",
  },
  {
    text: "Health insurance",
    detail: "Travel insurance for the visa, then insurance valid in Bosnia.",
  },
  {
    text: "Unmarried partners",
    detail: "Proof of single status and normally three years together, unless you have a child.",
  },
];

export const SOURCES = [S.spouse, S.child, S.visa, S.rule];

export const CIVIL_STEPS = [
  {
    step: "Municipality or issuing office",
    detail: "Issues and verifies the certificate.",
  },
  {
    step: "Nepal Ministry of Foreign Affairs",
    detail: "Adds its attestation stamp.",
  },
  {
    step: "Embassy legalisation",
    detail: "Ask the BiH Embassy in New Delhi which stamps it needs before you send originals.",
  },
  {
    step: "Court translation",
    detail: "Certified translation into Bosnian, Croatian or Serbian.",
  },
];

export const CIVIL_SOURCE = [S.spouse, S.rule];

export const INCOME: [string, string][] = [
  ["Sponsor's money", "Proof of income or funds. No fixed family amount found"],
  ["Residence permit fee", "BAM 150"],
  ["D visa fee", "Ask the embassy. It cannot be paid in cash"],
  ["When to apply for the D visa", "1 to 3 months before travel"],
  ["Age of visa papers", "Not older than 3 months, except the passport"],
  ["Extra costs", "Translation, medical check, insurance and travel to New Delhi"],
];

export const INCOME_SOURCE = [S.spouse, S.visa, S.rule];

export const VISIT = [
  "A short visit of up to 90 days uses a C visa. It is a different application.",
  "The sponsor still needs to support the visit, usually with a certified invitation.",
  "A short visit is not family reunification residence. Do not plan to switch without asking first.",
];

export const VISIT_SOURCE = [S.nepal, S.rule];

export const OFFICIAL_FORMS = [
  {
    label: "Visa application form",
    url: "https://www.bhembassy.org/documents/Obrasci/Visa_Application_Form.pdf",
  },
  {
    label: "Invitation letter for a D visa (person)",
    url: "https://sps.gov.ba/dokumenti/231/en-ovjera-pozivnog-pisma/2340/for-issuance-of-visa-type-d-natural-person",
  },
  {
    label: "Spouse of a foreign resident: checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2358/1-family-reunification-spouse-with-partner-who-has-approved",
  },
  {
    label: "Child of a foreign resident: checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2365/1-family-reunification-child-of-parent-who-is-an-alien",
  },
  {
    label: "Spouse of a BiH citizen: checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2355/1-family-reunification-marriage-with-the-bh-citizen",
  },
  {
    label: "Unmarried partner of a BiH citizen: checklist",
    url: "https://sps.gov.ba/dokumenti/233/en-privremeni-boravak/2354/1-family-reunification-common-law-marriage-with-the-bh-citizen",
  },
  {
    label: "All official application documents",
    url: "https://sps.gov.ba/en/information-for-foreigners/application-documents/",
  },
  {
    label: "Embassy appointment site",
    url: "https://termini.mvp.gov.ba/",
  },
];

export const VERIFY = [
  "Whether the sponsor's permit allows family reunification.",
  "The D visa fee and how to pay it.",
  "Which stamps the embassy wants on Nepali papers.",
  "The embassy appointment date and any interview.",
  "Whether your certificates will still be fresh on the day you apply.",
];
