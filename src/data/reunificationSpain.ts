// Spain guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  delhi: {
    label: "Embassy of Spain New Delhi: family reunification visa",
    url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Paginas/Consular/Visado-de-reagrupacion-familiar-en-regimen-general.aspx",
  },
  min: {
    label: "Spain's Migration Ministry: family reunification residence (in Spanish)",
    url: "https://www.inclusion.gob.es/web/migraciones/w/autorizacion-de-residencia-temporal-por-reagrupacion-familiar",
  },
  news: {
    label: "OnlineKhabar: Kathmandu consul stops legalising, April 2026",
    url: "https://english.onlinekhabar.com/spains-legalisation-nightmare-nepali.html",
  },
  eu: {
    label: "EU Immigration Portal: family member in Spain",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-spain_en",
  },
  fees: {
    label: "Embassy of Spain New Delhi: consular fees",
    url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Paginas/Consular/Consular-fees.aspx",
  },
};

export const ALERT = {
  title: "Legalise in New Delhi, not in Kathmandu",
  body: "Spain's Honorary Consul in Kathmandu was reported to have stopped legalising Nepali documents on 24 April 2026. Get the Nepal Ministry of Foreign Affairs stamp first, then the Embassy of Spain in New Delhi. Some older embassy files still name the Kathmandu consul.",
  source: S.news,
};

export const PROCESS = [
  {
    step: "Check the sponsor can apply",
    detail: "Usually one year of residence and a request for another year.",
  },
  {
    step: "Sponsor applies in Spain",
    detail: "At the Foreigners' Office or online, with form EX-02.",
  },
  {
    step: "Wait for the permit",
    detail: "Up to two months.",
  },
  {
    step: "Legalise your documents",
    detail: "Nepal MOFA, then the Embassy of Spain in New Delhi.",
  },
  {
    step: "Apply for the visa",
    detail: "At BLS by appointment, within two months of the permit notice.",
  },
  {
    step: "Travel to Spain",
    detail: "Collect the visa and enter before it expires.",
  },
  {
    step: "Get your TIE card",
    detail: "Within one month of arrival.",
  },
];

export const SPONSOR = [
  {
    text: "Residence",
    detail: "One year in Spain, and another year applied for.",
  },
  {
    text: "Form EX-02",
    detail: "Signed by the sponsor.",
  },
  {
    text: "Income",
    detail: "900 euros a month for two people, plus 300 for each extra person.",
  },
  {
    text: "Payslips",
    detail: "Employees: contract and last six months.",
  },
  {
    text: "Housing report",
    detail: "From the region or town hall. Valid six months.",
  },
  {
    text: "Health insurance",
    detail: "For the sponsor and family.",
  },
  {
    text: "Fee",
    detail: "Form 790, code 052.",
  },
];

export const APPLICANT = [
  {
    text: "Visa form",
    detail: "Filled in blue ink and signed.",
  },
  {
    text: "Passport",
    detail: "Valid 12 months, 2 blank pages, issued within 10 years.",
  },
  {
    text: "Photo",
    detail: "One recent colour photo, white background.",
  },
  {
    text: "Permit and sponsor's card",
    detail: "Permit copy and certified TIE copy.",
  },
  {
    text: "Marriage or birth certificate",
    detail: "Legalised, with Spanish translation. Valid 3 months.",
  },
  {
    text: "Police report",
    detail: "Countries lived in over 5 years. Valid 6 months.",
  },
  {
    text: "Medical certificate",
    detail: "Valid 6 months.",
  },
  {
    text: "Proof of address in Nepal",
    detail: "Not older than 6 months.",
  },
];

export const SOURCES = [S.delhi, S.min, S.eu];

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
    step: "Embassy of Spain, New Delhi",
    detail: "Legalises the signature.",
  },
  {
    step: "Spanish translation",
    detail: "Official or sworn translation.",
  },
];

export const CIVIL_SOURCE = [S.delhi, S.min, S.news];

export const INCOME: [string, string][] = [
  ["Income for sponsor and one family member", "900 euros a month (150% of IPREM, 2026)"],
  ["Each extra family member", "300 euros a month more"],
  ["Families with children", "Lower limits can apply"],
  ["National visa fee", "Usually 80 euros, paid in local currency"],
  ["Sponsor's permit fee", "Paid in Spain with form 790, code 052"],
  ["Permit decision", "Within 2 months. No answer counts as refusal"],
  ["Visa decision", "Allow up to 2 months"],
  ["Extra costs", "BLS charge, legalisation, translation, Delhi travel"],
];

export const INCOME_SOURCE = [S.min, S.delhi, S.fees];

export const VISIT = [
  "A short visit needs a Schengen visa, which is a different application.",
  "A visit visa does not replace the family reunification visa.",
  "Do not travel to live in Spain before your family visa is issued.",
];

export const VISIT_SOURCE = [S.delhi];

export const OFFICIAL_FORMS = [
  {
    label: "Visa form, Spanish and English (New Delhi)",
    url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Documents/01.2.3.%20Impreso%20solicitud%20visado%20nacional%20espa%c3%b1ol-ingl%c3%a9s.pdf",
  },
  {
    label: "Family reunification visa checklist (New Delhi)",
    url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Paginas/Consular/Visado-de-reagrupacion-familiar-en-regimen-general.aspx",
  },
  {
    label: "Sponsor's permit: ministry information sheet",
    url: "https://www.inclusion.gob.es/web/migraciones/w/autorizacion-de-residencia-temporal-por-reagrupacion-familiar",
  },
  {
    label: "BLS Spain: book an appointment",
    url: "https://india.blsspainvisa.com/",
  },
];

export const VERIFY = [
  "How to book legalisation at the New Delhi embassy, and the fee.",
  "Whether a family member may hand in your papers for legalisation.",
  "The visa fee and BLS charge in Nepali rupees.",
  "The income figure on the day the sponsor files.",
  "Whether your translation is accepted.",
];
