// Czech Republic guide content. Sources are linked on the page.

export const CHECKED = "28 December 2026";

const S = {
  permit: {
    label: "Immigration portal (IPC): family reunification residence permit",
    url: "https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/long-term-residence-permit-for-the-purpose-of-family-reunification/",
  },
  booking: {
    label: "Czech Embassy New Delhi: family reunification appointments",
    url: "https://mzv.gov.cz/newdelhi/en/ko/visa_information/long_term_visa_long_term_residence/booking_appointments_for_submission_of_4.html",
  },
  apply: {
    label: "Czech Embassy New Delhi: long-term visa and residence permit",
    url: "https://mzv.gov.cz/newdelhi/en/ko/visa_information/long_term_visa_long_term_residence/long_term_visa_and_long_term_residence.html",
  },
  legal: {
    label: "Czech Embassy New Delhi: superlegalisation",
    url: "https://mzv.gov.cz/newdelhi/en/ko/consular_information/legalisation_of_documents.html",
  },
  fees: {
    label: "Czech Embassy New Delhi: consular and visa fees",
    url: "https://mzv.gov.cz/newdelhi/en/ko/consular_and_visa_fees/index.html",
  },
  funds: {
    label: "Immigration portal (IPC): proof of funds",
    url: "https://ipc.gov.cz/en/forms-and-documents/documents/proof-of-funds-for-the-residence-finances/",
  },
  form: {
    label: "Official long-term residence permit form (Czech and English)",
    url: "https://ipc.gov.cz/wp-content/uploads/2024/05/Tiskopis_zadosti_o_vydani_a_prodlouzeni_doby_platnosti_povoleni_k_dlouhodobemu_pobytu.pdf",
  },
  kathmandu: {
    label: "Czech Honorary Consulate Kathmandu: visa and consular information",
    url: "https://czechconsulate.org.np/site/articles/visa-consular",
  },
};

export const ALERT = {
  title: "Check the sponsor's waiting time, then book by e-mail",
  body: "An employee card holder usually needs more than 6 months in Czechia. Other long-term or permanent residents usually need more than 15 months. EU Blue Card holders have no waiting time. Appointments in New Delhi are limited and booked by e-mail only.",
  source: S.permit,
};

export const PROCESS = [
  { step: "Check the sponsor", detail: "Permit type and months in Czechia." },
  { step: "Superlegalise and translate", detail: "MOFA, Czech Embassy, Czech translation." },
  { step: "Book by e-mail", detail: "newdelhi.family@mzv.gov.cz" },
  { step: "Apply in New Delhi", detail: "In person, with originals." },
  { step: "Wait for the decision", detail: "Up to 270 days for a permit." },
  { step: "Entry visa and arrival", detail: "Then give biometrics in Czechia." },
];

export const SPONSOR = [
  {
    text: "A qualifying Czech permit",
    detail: "Employee card: over 6 months. Most others: over 15 months. Blue Card: no wait.",
  },
  { text: "Proof of accommodation", detail: "Lease, or the owner's notarised confirmation." },
  { text: "Regular family income", detail: "Living minimum for everyone plus housing costs." },
  { text: "Copy of the sponsor's residence card", detail: "Needed to book the appointment." },
];

export const APPLICANT = [
  { text: "Official application form", detail: "In Czech, in block letters." },
  { text: "Original passport and a copy", detail: "With empty pages and enough validity." },
  { text: "One recent photograph", detail: "3.5 x 4.5 cm, light background." },
  { text: "Marriage or birth certificate", detail: "Original, superlegalised, in Czech." },
  { text: "Police certificate", detail: "Age 15 and over. Superlegalised and translated." },
  { text: "Proof of accommodation and funds", detail: "Not older than 180 days." },
  { text: "Medical insurance", detail: "Needed before the visa is placed in the passport." },
];

export const SOURCES = [S.permit, S.apply, S.booking, S.form];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  { step: "Czech Embassy, New Delhi", detail: "Superlegalisation. Up to 30 days." },
  { step: "Official Czech translation", detail: "By an authorised translator." },
];

export const CIVIL_SOURCE = [S.legal, S.apply];

export const INCOME: [string, string][] = [
  ["Couple, each month", "8,750 CZK living minimum plus housing (about 27,740 CZK)"],
  ["Couple and 1 child under 6", "11,230 CZK plus housing (about 33,100 CZK)"],
  ["Couple and 1 child aged 6 to 15", "11,800 CZK plus housing (about 33,670 CZK)"],
];

export const INCOME_SOURCE = [S.funds];

export const VISIT = [
  "A short visit visa (Schengen, type C) allows up to 90 days in any 180 days. It gives no residence and no right to work.",
  "Nepali residents can apply at a VFS Global centre or at the Czech Embassy in New Delhi. Confirm the centre before you go.",
  "The adult fee is 90 euros.",
  "Take an invitation or proof of stay, travel insurance, proof of the family link and proof of funds.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.kathmandu];

export const VERIFY = [
  "The sponsor's permit type and whether the waiting time is met.",
  "Whether you should apply for a residence permit or a long-term visa.",
  "The current housing cost figure used for your family size.",
  "The fee in rupees, which the Embassy updates.",
  "The appointment quota for 2027, which was not published when we checked.",
];
