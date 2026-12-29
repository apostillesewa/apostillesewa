// France guide content. Sources are linked on the page.

export const CHECKED = "29 December 2026";

const S = {
  rf: {
    label: "Service-Public: family reunification",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11166?lang=en",
  },
  spouse: {
    label: "Service-Public: spouse of a French citizen",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1764?lang=en",
  },
  talent: {
    label: "Service-Public: talent family card",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35792?lang=en",
  },
  online: {
    label: "Service-Public: online reunification application",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R68987?lang=fr",
  },
  annex: {
    label: "Official list of attachments (cerfa 11436)",
    url: "https://www.formulaires.service-public.gouv.fr/gf/getAnnexe.do?cerfaAnnexe=annexe-1&cerfaFormulaire=11436",
  },
  eu: {
    label: "EU Immigration Portal: family member in France",
    url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-france_en",
  },
  fv: { label: "France-Visas: applying in Nepal", url: "https://france-visas.gouv.fr/en/nepal" },
  fvin: {
    label: "France-Visas: India and Kathmandu centres",
    url: "https://france-visas.gouv.fr/en/inde",
  },
  fees: {
    label: "France-Visas: visa fees",
    url: "https://france-visas.gouv.fr/documents/d/france-visas/frais-de-visa-anglais",
  },
  emb: {
    label: "French Embassy in Nepal",
    url: "https://np.diplomatie.gouv.fr/en/french-embassy-nepal",
  },
  af: {
    label: "Alliance Française de Katmandou: legalisation",
    url: "http://www.alliancefrancaise.org.np/legalization/",
  },
  tr: {
    label: "French Embassy in Nepal: accepted translator",
    url: "https://np.diplomatie.gouv.fr/en/liste-de-notoriete",
  },
  lang: {
    label: "Service-Public: French language requirement",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34501?lang=en",
  },
};

export const ALERT = {
  title: "France has different routes: first check which one is yours",
  body: "A spouse of a French citizen applies for a visa directly. Family of a talent card holder uses the simpler talent family route. Most other foreign residents must first get family reunification approved in France, after living there for 18 months.",
  source: S.eu,
};

export const PROCESS = [
  {
    step: "Check your route",
    detail: "French spouse, talent family or reunification.",
  },
  {
    step: "Sponsor files with OFII",
    detail: "Online or by registered post, from France.",
  },
  {
    step: "Mayor and prefect decide",
    detail: "Up to 6 months. No reply means refusal.",
  },
  {
    step: "Legalise Nepali papers",
    detail: "MOFA, translation, French Embassy.",
  },
  {
    step: "Apply for the visa",
    detail: "France-Visas, then VFS Kathmandu.",
  },
  {
    step: "Arrive and validate",
    detail: "Enter within 3 months, then validate the visa.",
  },
];

export const SPONSOR = [
  {
    text: "18 months of legal stay",
    detail: "With a qualifying permit.",
  },
  {
    text: "Residence permit of at least 1 year",
    detail: "Or a multi-year or 10-year card.",
  },
  {
    text: "Stable income",
    detail: "At least 1,897.35 euros gross a month for a family of 2 or 3.",
  },
  {
    text: "Suitable housing",
    detail: "Minimum size depends on the area.",
  },
  {
    text: "Application to OFII",
    detail: "Cerfa 11436 or the online service.",
  },
];

export const APPLICANT = [
  {
    text: "Married spouse, 18 or over",
    detail: "Unmarried partners are not covered.",
  },
  {
    text: "Children under 18",
    detail: "Extra papers for a child from an earlier relationship.",
  },
  {
    text: "Full marriage and birth certificates",
    detail: "Attested, translated and legalised.",
  },
  {
    text: "Passport",
    detail: "For each person.",
  },
  {
    text: "Long-stay visa application",
    detail: "After the prefect's approval.",
  },
  {
    text: "Visa fee",
    detail: "99 euros for a long-stay visa. VFS charges extra.",
  },
];

export const SOURCES = [S.rf, S.annex, S.eu, S.fees];

export const CIVIL_STEPS = [
  {
    step: "Original record in Nepal",
    detail: "Full marriage and birth certificates.",
  },
  {
    step: "MOFA, Nepal",
    detail: "Attestation of the original.",
  },
  {
    step: "Alliance Française, Kathmandu",
    detail: "French translation. The Embassy accepts only this translator in Nepal.",
  },
  {
    step: "French Embassy, Lazimpat",
    detail: "Legalisation on Tuesday or Wednesday, 10 to 12, without appointment.",
  },
];

export const CIVIL_SOURCE = [S.af, S.emb, S.tr];

export const INCOME: [string, string][] = [
  ["Family of 2 or 3", "1,897.35 euros gross a month, averaged over 12 months"],
  ["Family of 4 or 5", "2,087.09 euros gross a month"],
  ["Family of 6 or more", "2,276.82 euros gross a month"],
  [
    "Legalisation per document",
    "30 euros for the translator's signature and 60 euros for the Nepali original",
  ],
  ["Long-stay visa", "99 euros. Free for the husband or wife of a French citizen"],
];

export const INCOME_SOURCE = [S.rf, S.af, S.fees];

export const VISIT = [
  "For a short visit, apply on France-Visas and submit at VFS Global in Kathmandu. The French consulate in New Delhi decides.",
  "The visa fee is 90 euros for an adult. VFS charges its own fee.",
  "If you will stay with family, ask them about the attestation d'accueil from their town hall.",
  "A visa can be refused. Do not buy a non-refundable ticket first.",
];

export const VISIT_SOURCE = [S.fv, S.fees];

export const OFFICIAL_FORMS = [
  {
    label: "Family reunification: apply online with OFII",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R68987?lang=fr",
  },
  {
    label: "Family reunification form (cerfa 11436*05)",
    url: "https://www.formulaires.service-public.gouv.fr/gf/cerfa_11436_05.do",
  },
  {
    label: "Official list of attachments",
    url: "https://www.formulaires.service-public.gouv.fr/gf/getAnnexe.do?cerfaAnnexe=annexe-1&cerfaFormulaire=11436",
  },
  {
    label: "France-Visas: long-stay visa application",
    url: "https://france-visas.gouv.fr/",
  },
];

export const VERIFY = [
  "Which route applies to your family.",
  "The income figure in force when the sponsor files. It follows the minimum wage.",
  "The minimum housing size for the sponsor's town.",
  "The Embassy's days, fees and translator before you travel.",
  "The current VFS appointment rules in Kathmandu.",
];
