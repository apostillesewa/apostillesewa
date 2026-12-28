// Mexico guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  india: {
    label: "Embassy of Mexico in India: visas",
    url: "https://embamex.sre.gob.mx/india/es/consulares/visas",
  },
  legal: {
    label: "Embassy of Mexico in India: consular services",
    url: "https://embamex.sre.gob.mx/india/en/consulares/servicios-consulares",
  },
  spain: {
    label: "Embassy of Mexico in Spain: family unity visa",
    url: "https://embamex.sre.gob.mx/espana/index.php/visas/5-secconsular/catavisos/538-residente-temporal-por-unidad-familiar",
  },
  barcelona: {
    label: "Consulate of Mexico in Barcelona: family unity",
    url: "https://consulmex.sre.gob.mx/barcelona/index.php/ingreso-de-turistas/280-residente-temporal-por-unidad-familiar",
  },
  inm: {
    label: "Embassy of Mexico in Panama: visa requested at INM",
    url: "https://embamex.sre.gob.mx/panama/index.php/tramites-y-servicios/tramites-para-mexicanos/559-visa-residente",
  },
  uma: {
    label: "INEGI: UMA value for 2026",
    url: "https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/uma/uma2026.pdf",
  },
  fragomen: {
    label: "Fragomen: stricter family requirements (March 2025)",
    url: "https://www.fragomen.com/insights/mexico-stricter-requirements-for-family-reunification-applications.html",
  },
};

export const ALERT = {
  title: "Nepali papers need three stamps, not an apostille",
  body: "Before the visa appointment, government papers from Nepal must be legalised: Nepal MOFA, then the Embassy of Nepal and the Embassy of Mexico in New Delhi. Start this early.",
  source: S.legal,
};

export const PROCESS = [
  { step: "Check the sponsor", detail: "Status in Mexico, relationship and money." },
  { step: "Legalise the papers", detail: "Nepal MOFA, Nepal Embassy, then the Mexican Embassy." },
  {
    step: "Choose the route",
    detail: "Sponsor applies at INM in Mexico, or comes to New Delhi with the family.",
  },
  { step: "Visa appointment", detail: "In person at the Embassy of Mexico in New Delhi." },
  {
    step: "Arrive and get the card",
    detail: "Apply to INM for the resident card within 30 days.",
  },
];

export const SPONSOR = [
  {
    text: "Mexican nationality or residence",
    detail: "Permanent, temporary or temporary student residence.",
  },
  { text: "Copy of residence card and passport", detail: "Mexicans use their own ID." },
  { text: "Enough income or savings", detail: "See the amounts below." },
  { text: "Mexican salary slips", detail: "Last 6 months, for the New Delhi route." },
  { text: "Mexican bank statements", detail: "Last 12 months, for the New Delhi route." },
  { text: "Income tax return acknowledgment", detail: "One year, for the New Delhi route." },
  { text: "INM authorisation", detail: "For the route that starts in Mexico." },
];

export const APPLICANT = [
  { text: "Passport and copy", detail: "Valid at least six months." },
  { text: "Visa application form and photo" },
  { text: "Marriage or birth certificate", detail: "Original and copy, legalised." },
  { text: "Spanish translation", detail: "Ask which kind of translator is accepted." },
  { text: "Appointment confirmation", detail: "Book free at citas.sre.gob.mx." },
  { text: "Visa fee", detail: "US$56, paid at the Embassy in rupees." },
];

export const SOURCES = [S.india, S.inm, S.fragomen];

export const CASES = [
  "Way 1: the sponsor applies to INM in Mexico. INM has up to 20 working days. The family then has 30 working days to attend the interview in New Delhi.",
  "Way 2: the sponsor, already holding a Mexican resident card, comes to the Embassy in New Delhi with the family.",
  "A temporary or student resident can bring a husband, wife or partner, parents and minor children.",
  "A permanent resident or Mexican citizen can also bring minor brothers and sisters in some cases.",
  "An unmarried partner needs proof of at least five years together, or a child together.",
];

export const CASES_SOURCE = [S.india, S.inm];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names spelled exactly as in the passports." },
  {
    step: "MOFA, Nepal",
    detail: "Attestation by the Department of Consular Services. About NPR 500.",
  },
  {
    step: "Embassy of Nepal, New Delhi",
    detail: "Attestation of the MOFA-attested paper. INR 5,000.",
  },
  {
    step: "Embassy of Mexico, New Delhi",
    detail: "Legalisation. US$56, with an appointment by email. Ready the next working day.",
  },
  { step: "Spanish translation", detail: "For use in Mexico." },
];

export const INCOME: [string, string][] = [
  ["For each family member", "220 UMA: about 25,800 Mexican pesos"],
  ["As savings", "That average monthly balance over the last 12 months"],
  ["Or as income", "Above that amount each month over the last 6 months"],
];

export const INCOME_SOURCE = [S.spain, S.barcelona, S.uma];

export const AFTER = [
  "Apply to INM for the resident card within 30 days of entry. A visa alone does not let you stay.",
  "The family unity visa does not by itself allow paid work.",
  "In 2025, Fragomen reported that the foreign applicant and the Mexican or permanent resident sponsor must both attend INM, with original certificates.",
  "While an INM procedure is pending, you need a special permit to leave Mexico and come back.",
];

export const AFTER_SOURCE = [S.barcelona, S.fragomen];

export const VERIFY = [
  "Which route suits the sponsor, and whether the Embassy wants anything more.",
  "Which Spanish translator is accepted, and whether to translate before or after legalisation.",
  "The income amount: the UMA value changes every 1 February.",
  "Government fees: Mexico changes them on 1 January.",
  "Whether the US$56 legalisation fee applies to each document.",
];
