// Content for /documents/{slug}. Each country route matches what the site says elsewhere
// or what Apostille Sewa has confirmed. Recheck every six months.

export type DocumentPage = {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  description: string;
  answer: string;
  checked: string;
  nepalSteps: { step: string; detail: string }[];
  checks: string[];
  countries: { slug: string; name: string; route: string }[];
  origins: { country: string; route: string; notFor?: string }[];
  mistakes: string[];
  sources: { label: string; url: string }[];
  guides: string[];
};

const HAGUE = {
  label: "Netherlands treaty database: Apostille Convention",
  url: "https://treatydatabase.overheid.nl/en/Verdrag/Details/009051_db.html",
};

export const DOCUMENT_PAGES: DocumentPage[] = [
  {
    slug: "police-clearance-certificate",
    name: "Police clearance certificate",
    h1: "Nepal police clearance certificate for Europe",
    metaTitle: "Nepal Police Clearance Certificate for Europe",
    description:
      "Get your Nepal police clearance online, attest it at MOFA and follow the right embassy route for your European country. Free photo check on WhatsApp.",
    answer:
      "Apply online with Nepal Police, attest the certificate at MOFA, then follow the route of the country that will receive it. That last part differs from country to country.",
    checked: "27 December 2026",
    nepalSteps: [
      {
        step: "Apply online with Nepal Police",
        detail:
          "Use opcr.nepalpolice.gov.np or the Nagarik App. Keep your citizenship certificate, passport and photo ready. Nepal Police charges no fee for the online application.",
      },
      {
        step: "Check every detail",
        detail: "Name, parents' names, date of birth and passport number must match your passport.",
      },
      {
        step: "Attest at MOFA",
        detail:
          "Department of Consular Services, Ministry of Foreign Affairs. The government fee is about NPR 500 per document.",
      },
      {
        step: "Follow your country's route",
        detail: "See the table below. Translate only into the language your office asks for.",
      },
    ],
    checks: [
      "Which country will receive it.",
      "Whether your visa or employer checklist asks for legalisation.",
      "How old the certificate may be on the day you submit.",
      "Which language the translation must be in.",
    ],
    countries: [
      {
        slug: "bulgaria",
        name: "Bulgaria",
        route: "MOFA, then the Bulgarian Embassy in New Delhi.",
      },
      {
        slug: "croatia",
        name: "Croatia",
        route:
          "MOFA, Nepal Embassy in New Delhi, then Croatian legalisation, submitted through VFS in Kathmandu.",
      },
      {
        slug: "denmark",
        name: "Denmark",
        route:
          "Danish missions do not legalise foreign documents. Ask the authority what it needs.",
      },
      {
        slug: "germany",
        name: "Germany",
        route:
          "Germany does not legalise Nepali documents. A German authority may ask the Embassy to verify it.",
      },
      {
        slug: "italy",
        name: "Italy",
        route:
          "MOFA, Italian translation, then legalisation at the Honorary Consulate General of Italy in Kathmandu.",
      },
      {
        slug: "lithuania",
        name: "Lithuania",
        route:
          "MOFA, then a second legalisation on the Lithuanian side. Ask us which stamps come between.",
      },
      {
        slug: "malta",
        name: "Malta",
        route: "MOFA, Nepal Embassy in New Delhi, then the High Commission of Malta.",
      },
      { slug: "poland", name: "Poland", route: "MOFA, then the Polish Embassy in New Delhi." },
      {
        slug: "portugal",
        name: "Portugal",
        route:
          "MOFA, Nepal Embassy in New Delhi, then Portuguese legalisation through VFS New Delhi. Under three months old for a visa.",
      },
      {
        slug: "romania",
        name: "Romania",
        route:
          "MOFA, then the Romanian Embassy in New Delhi. Ask whether it needs the Nepal Embassy stamp first.",
      },
      {
        slug: "slovenia",
        name: "Slovenia",
        route: "MOFA, Nepal Embassy in New Delhi, then the Slovenian Embassy in New Delhi.",
      },
      {
        slug: "spain",
        name: "Spain",
        route: "MOFA, then the Spanish Embassy in New Delhi. No Nepal Embassy stamp.",
      },
    ],
    origins: [
      { country: "India", route: "MEA apostille.", notFor: "Germany" },
      {
        country: "Pakistan",
        route: "Apostille.",
        notFor: "Austria, Czechia, Denmark, Finland, Germany, Greece, Netherlands, Poland",
      },
      {
        country: "Bangladesh",
        route: "e-Apostille from the Ministry of Foreign Affairs.",
        notFor:
          "Austria, Belgium, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Lithuania, Netherlands",
      },
      {
        country: "Sri Lanka",
        route: "No apostille. Ask us for the embassy chain for your country.",
      },
    ],
    mistakes: [
      "Ordering the certificate too early, so it expires before the appointment.",
      "A name or date of birth that does not match the passport.",
      "Copying another country's route.",
      "Translating before the stamps are complete, when the office wants the stamps translated too.",
    ],
    sources: [
      { label: "Nepal Police online clearance", url: "https://opcr.nepalpolice.gov.np" },
      {
        label: "Nepal consular services: fees and questions",
        url: "https://nepalconsular.gov.np/pages/frequently-asked-questions--faqs-/",
      },
      HAGUE,
    ],
    guides: [
      "spain-pcc-legalization-nepal-bangladesh-expats",
      "pcc-slc-legalization-bulgarian-embassy-delhi-nepal",
      "portugal-pcc-legalization-nepal-aima-vfs-guide",
    ],
  },
];

export function getDocumentPage(slug: string) {
  return DOCUMENT_PAGES.find((d) => d.slug === slug);
}
