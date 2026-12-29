// Portugal guide content. Sources are linked on the page.

export const CHECKED = "27 December 2026";

const S = {
  law: {
    label: "Law 61/2025, article 98",
    url: "https://pgdlisboa.pt/leis/lei_mostra_articulado.php?artigo_id=3951A0002&ficha=1&nid=3951&nversao=&pagina=1&so_miolo=&tabela=leis",
  },
  aima: {
    label: "AIMA: family reunification",
    url: "https://aima.gov.pt/pt/viver/reagrupamento-familiar-com-familiar-fora-de-territorio-nacional-art-98-o-n-o-1",
  },
  eu: {
    label: "EU Immigration Portal",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-portugal_en",
  },
  fees: {
    label: "Portugal visa fees",
    url: "https://vistos.mne.gov.pt/en/national-visas/general-information/fees",
  },
};

export const ALERT = {
  title: "Check the two-year rule first",
  body: "A sponsor generally needs two years with a residence permit. A spouse may qualify after 15 months in some cases. There is no wait for children under 18, for a spouse who has such a child with the sponsor, or for families of some permit holders such as EU Blue Card.",
  source: S.law,
};

export const PROCESS = [
  { step: "Legalise the papers", detail: "Marriage or birth certificates and police clearance." },
  { step: "AIMA approval", detail: "The sponsor applies in Portugal. AIMA has up to nine months." },
  { step: "D6 visa in New Delhi", detail: "Apply within 90 days of the AIMA notification." },
  { step: "Travel", detail: "The visa is valid for 120 days with two entries." },
  { step: "Residence permit", detail: "Get it from AIMA while the visa is valid." },
];

export const SPONSOR = [
  {
    text: "A residence permit held long enough",
    detail: "See the two-year rule and its exceptions.",
  },
  { text: "AIMA form and appointment" },
  { text: "Certified proof of the family tie and passport copies" },
  { text: "Suitable accommodation", detail: "With a sworn residence statement." },
  {
    text: "Means of subsistence",
    detail:
      "Based on the minimum wage: 920 euros a month in 2026, and 970 euros approved from 1 January 2027.",
  },
  { text: "Criminal record of the family member", detail: "Certified." },
  { text: "Modelo 4 responsibility statement", detail: "Where it applies." },
];

export const APPLICANT = [
  { text: "National visa form and two photos" },
  { text: "Passport" },
  { text: "AIMA notification", detail: "Used within 90 days." },
  { text: "Legalised marriage or birth certificate", detail: "Original." },
  { text: "Legalised police clearance", detail: "Under three months old." },
  { text: "Travel insurance", detail: "At least 30,000 euros, bought where you live." },
  { text: "Visa fee", detail: "110 euros. Children of the permit holder are exempt." },
];

export const SOURCES = [
  S.aima,
  S.eu,
  S.fees,
  {
    label: "Government of Portugal: minimum wage of 970 euros from 2027",
    url: "https://portugal.gov.pt/gc25/governo/comunicados-do-conselho-de-ministros/comunicado-do-conselho-de-ministros-de-16-de-dezembro-de-2026",
  },
];

export const CIVIL_STEPS = [
  { step: "Original record in Nepal", detail: "Names and dates matching the passports." },
  { step: "MOFA, Nepal", detail: "Attestation by the Department of Consular Services." },
  {
    step: "Embassy of Nepal, New Delhi",
    detail: "This completes the chain the D6 checklist asks for.",
  },
  {
    step: "Embassy of Portugal (for AIMA use)",
    detail: "Legalisation through VFS New Delhi. Confirm that your paper needs it.",
  },
  { step: "Translation", detail: "English or Portuguese for the visa; Portuguese for AIMA." },
];

export const INCOME: [string, string][] = [
  ["Sponsor and spouse", "1,380 euros a month in 2026, 1,455 from 2027"],
  ["Sponsor, spouse and one child", "1,656 euros a month in 2026, 1,746 from 2027"],
  ["Sponsor, spouse and two children", "1,932 euros a month in 2026, 2,037 from 2027"],
];

export const VERIFY = [
  "Any change to the 2025 rules, and AIMA's current document list.",
  "Whether your Nepali papers need Portuguese Embassy legalisation for AIMA.",
  "The visa fee in rupees and the VFS service charge.",
  "The Embassy's approved travel insurance list.",
  "Whether Modelo 4 must be notarised in your case.",
];
