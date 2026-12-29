// Finland guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  spouse: {
    label: "Finnish Immigration Service: spouse of a permit holder",
    url: "https://migri.fi/en/spouse-in-finland-with-a-residence-permit",
  },
  citizen: {
    label: "Finnish Immigration Service: spouse of a Finnish citizen",
    url: "https://migri.fi/en/spouse-is-a-finnish-citizen",
  },
  amend: {
    label: "Finnish Immigration Service: family rules changed in 2025",
    url: "https://migri.fi/en/amendments-to-family-reunification-provisions-2025",
  },
  income: {
    label: "Finnish Immigration Service: income for family members",
    url: "https://migri.fi/en/income-requirement-for-family-members-of-a-person-who-has-been-granted-a-residence-permit-in-finland",
  },
  incomex: {
    label: "Finnish Immigration Service: who needs no income",
    url: "https://migri.fi/en/income-requirement",
  },
  students: {
    label: "Finnish Immigration Service: students' families",
    url: "https://migri.fi/en/students-family-members",
  },
  st27: {
    label: "Finnish Government: student rules from April 2027",
    url: "https://valtioneuvosto.fi/en/-/1410877/new-legislation-to-prevent-financial-difficulties-of-international-students-enters-into-force-in-april",
  },
  fee27: {
    label: "Finnish Government: Migri fees from 2027",
    url: "https://valtioneuvosto.fi/en/-/1410869/fees-charged-by-the-finnish-immigration-service-to-change-in-2027",
  },
  apply: {
    label: "Embassy of Finland, Kathmandu: residence permits",
    url: "https://finlandabroad.fi/web/npl/residence-permits-to-finland",
  },
  leg: {
    label: "Embassy of Finland, Kathmandu: legalising documents",
    url: "https://finlandabroad.fi/web/npl/legalisation-of-documents",
  },
  fees: {
    label: "Embassy of Finland, Kathmandu: service fees",
    url: "https://finlandabroad.fi/web/npl/visa-fee",
  },
  vfs: {
    label: "VFS Global: Finland residence permits in Nepal",
    url: "https://www.vfsglobal.com/one-pager/finland/Nepal/residencepermit/english/",
  },
  trans: {
    label: "Finnish Immigration Service: translation and legalisation",
    url: "https://migri.fi/en/interpretation-translation-and-legalisation",
  },
  eu: {
    label: "EU Immigration Portal: family member in Finland",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-finland_en",
  },
};

export const ALERT = {
  title: "Two changes in 2027: higher fees, and a one-year wait for students' families",
  body: "Migri's fees rise on 1 January 2027. If the sponsor is a student, a family permit applied for on or after 5 April 2027 needs the student to have lived in Finland on a permit for at least one year.",
  source: S.st27,
};

export const PROCESS = [
  {
    step: "Check the sponsor",
    detail: "Citizen or permit type, and age.",
  },
  {
    step: "Legalise Nepali papers",
    detail: "MOFA, then the Finnish Embassy.",
  },
  {
    step: "Apply on Enter Finland",
    detail: "One application for each person.",
  },
  {
    step: "Book VFS Kathmandu",
    detail: "Show originals and give fingerprints.",
  },
  {
    step: "Wait for Migri",
    detail: "The legal limit is up to 9 months.",
  },
  {
    step: "Card and travel",
    detail: "The card takes about 2 to 3 weeks to reach Kathmandu.",
  },
];

export const SPONSOR = [
  {
    text: "Finnish citizen or residence permit holder",
    detail: "Some protection statuses have a 2-year wait.",
  },
  {
    text: "At least 21, unless a Finnish citizen",
    detail: "For a spouse or partner.",
  },
  {
    text: "Enough net income",
    detail: "Not needed for many families of Finnish citizens.",
  },
  {
    text: "Supplement form for spouse",
    detail: "LIITE_PUOLISO, filled in and signed by the sponsor.",
  },
  {
    text: "Passport copy",
    detail: "Colour copy of the data page and pages with notes.",
  },
];

export const APPLICANT = [
  {
    text: "Online or paper application",
    detail: "Enter Finland is cheaper than paper.",
  },
  {
    text: "Passport and photo",
    detail: "Colour passport copy. Photo under 6 months old.",
  },
  {
    text: "Legalised marriage certificate",
    detail: "Translated into English if it is in Nepali.",
  },
  {
    text: "Income evidence",
    detail: "The sponsor's salary or business papers.",
  },
  {
    text: "Divorce or death certificate",
    detail: "Only if there was an earlier marriage.",
  },
  {
    text: "Processing fee",
    detail: "2026: 750 euros online or 800 on paper for an adult. Higher from 2027.",
  },
  {
    text: "Identity visit",
    detail: "At VFS within 3 months of an online application.",
  },
];

export const SOURCES = [S.spouse, S.citizen, S.amend, S.vfs];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Names and dates matching the passports.",
  },
  {
    step: "Translation",
    detail: "English, if the paper is in Nepali.",
  },
  {
    step: "MOFA, Nepal",
    detail: "Attestation of the original.",
  },
  {
    step: "Embassy of Finland",
    detail: "Legalisation in Kathmandu, by appointment.",
  },
];

export const CIVIL_SOURCE = [S.apply, S.leg, S.trans];

export const INCOME: [string, string][] = [
  ["Net income, Helsinki area", "Sponsor 1,210 + spouse 610 = 1,820 euros a month"],
  ["Net income, other large towns", "Sponsor 1,090 + spouse 550 = 1,640 euros a month"],
  ["Net income, all other places", "Sponsor 1,030 + spouse 520 = 1,550 euros a month"],
  ["Permit fee in 2026", "Adult 750 euros online, 800 on paper. Child 400 online, 430 on paper."],
  ["Permit fee from 2027", "Higher. Check the exact family fee in Enter Finland before you pay."],
  ["VFS service fee", "20 euros"],
];

export const INCOME_SOURCE = [S.income, S.fees, S.fee27, S.vfs];

export const VISIT = [
  "For a short Schengen visit, apply through the VFS Global visa centre in Kathmandu.",
  "The visa fee is 90 euros for an adult and 45 for a child aged 6 to 11. VFS may add its own fee.",
  "A visit visa does not let you settle or work.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [
  {
    label: "Embassy of Finland, Kathmandu: how to apply for a visa",
    url: "https://finlandabroad.fi/web/npl/where-and-how-to-apply-for-a-visa-",
  },
  S.fees,
];

export const OFFICIAL_FORMS = [
  {
    label: "Enter Finland: apply online (recommended)",
    url: "https://enterfinland.fi/",
  },
  {
    label: "Spouse application on paper (OLE_PUOLISO)",
    url: "https://migri.fi/documents/5202425/7004836/Oleskelulupahakemus+puolisolle,+OLE_PUOLISO_EN.pdf/11ca4afe-8b94-ab4a-1bdc-e51591e58f32/Oleskelulupahakemus+puolisolle,+OLE_PUOLISO_EN.pdf",
  },
  {
    label: "Supplement form for spouse, filled in by the sponsor (LIITE_PUOLISO)",
    url: "https://migri.fi/documents/5202425/7004836/Liitelomake+puolisolle,+LIITE_PUOLISO_EN.pdf/",
  },
];

export const VERIFY = [
  "The exact 2027 fee for your application before you pay.",
  "The income amounts, which the government plans to move into a decree.",
  "The newest version of each form.",
  "The legalisation fee at the Embassy of Finland.",
  "If the sponsor is a student, whether you apply before or after 5 April 2027.",
];
