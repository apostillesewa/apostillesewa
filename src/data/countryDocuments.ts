// Content for /destinations/{country}/{document}. Every fact needs a source.
// Recheck every six months and when a law changes.

export type CountryDocumentPage = {
  country: string;
  countryName: string;
  document: string;
  h1: string;
  metaTitle: string;
  description: string;
  answer: string;
  checked: string;
  rules: { label: string; text: string }[];
  steps: { step: string; detail: string }[];
  mistakes: string[];
  sources: { label: string; url: string }[];
  guides: string[];
};

const PCC = "police-clearance-certificate";

const APPLY = {
  step: "Get the police certificate",
  detail: "Apply online with Nepal Police. Check names, date of birth and passport number.",
};
const MOFA = {
  step: "Attest at MOFA",
  detail: "Department of Consular Services, Ministry of Foreign Affairs, Kathmandu.",
};

export const COUNTRY_DOCUMENT_PAGES: CountryDocumentPage[] = [
  {
    country: "spain",
    countryName: "Spain",
    document: PCC,
    h1: "Nepal police certificate for a Spain visa",
    metaTitle: "Nepal Police Certificate for Spain",
    description:
      "Nepal police clearance for a Spain visa: MOFA, then the Spanish Embassy in New Delhi. No Nepal Embassy stamp. Free photo check on WhatsApp.",
    answer:
      "Attest your police certificate at MOFA, then have it legalised for the Spanish Embassy in New Delhi. A Nepal Embassy stamp is not needed.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Which countries",
        text: "Where you have lived in the last five years, so you may need more than Nepal's certificate.",
      },
      {
        label: "Who needs it",
        text: "Adults. For a student visa, the Embassy asks for it when the stay is longer than 180 days.",
      },
      {
        label: "Translation",
        text: "English is accepted for the visa file. Offices inside Spain, such as Extranjería, may ask for a sworn Spanish translation.",
      },
      {
        label: "How recent",
        text: "Confirm the age limit for your visa type before you order the certificate.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Spanish Embassy, New Delhi",
        detail: "Legalisation of the MOFA-attested original.",
      },
      {
        step: "Submit in English",
        detail:
          "A certificate and stamps already in English need no Spanish translation for the visa.",
      },
    ],
    mistakes: [
      "Bringing only a Nepali certificate after living in another country.",
      "Going to the Nepal Embassy for a stamp Spain does not need.",
      "Paying for a Spanish translation the visa file does not need.",
      "Ordering the certificate before you know the appointment date.",
    ],
    sources: [
      {
        label: "Embassy of Spain in New Delhi: student visa",
        url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=India&scd=214&scs=Visados+Nacionales+-+Visado+de+estudios",
      },
      {
        label: "Embassy of Spain in New Delhi: work and residence visa",
        url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Documents/A%20WORK%20AND%20RESIDENCE%20PERMIT%20VISA%20NEW.pdf",
      },
    ],
    guides: ["spain-pcc-legalization-nepal-bangladesh-expats"],
  },
  {
    country: "lithuania",
    countryName: "Lithuania",
    document: PCC,
    h1: "Nepal police certificate for Lithuania",
    metaTitle: "Nepal Police Certificate for Lithuania",
    description:
      "Nepal police clearance for a Lithuanian residence permit: MOFA, Nepal Embassy in Berlin, then Lithuanian legalisation. Six-month limit.",
    answer:
      "Attest at MOFA, then at the Nepal Embassy in Berlin, then complete the Lithuanian legalisation before you apply through MIGRIS.",
    checked: "27 December 2026",
    rules: [
      {
        label: "How recent",
        text: "Issued no more than six months before you apply for the temporary residence permit.",
      },
      {
        label: "Which countries",
        text: "Where you lived during the two years before arriving, apart from short stays. Check the exception on the Migration Department page.",
      },
      {
        label: "Translation",
        text: "The Migration Department asks for a Lithuanian translation. Confirm whether your certificate may stay in English.",
      },
      { label: "Where you apply", text: "Online through MIGRIS, then in person for biometrics." },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Nepal Embassy, Berlin", detail: "The Nepali Embassy that covers Lithuania." },
      {
        step: "Lithuanian legalisation",
        detail:
          "Lithuanian Ministry of Foreign Affairs or the Lithuanian mission your checklist names.",
      },
      { step: "Translate and upload", detail: "Submit through MIGRIS as instructed." },
    ],
    mistakes: [
      "Sending the certificate to New Delhi for the Nepal Embassy stamp.",
      "Forgetting a second country you lived in during the last two years.",
      "Leaving too little time for the Berlin and Lithuanian steps within six months.",
      "Translating before the stamps are complete.",
    ],
    sources: [
      {
        label: "Lithuanian Migration Department: questions and answers",
        url: "https://migracija.lt/en/faq?delta=4&p_l_back_url=%2Fen%2Fsearch%3Fq%3Dvisas",
      },
      {
        label: "Lithuanian Migration Department: temporary residence permit",
        url: "https://www.migracija.lt/en/noriu-gauti/pakeisti-leidim%C4%85-laikinai-gyventi2",
      },
      {
        label: "Nepal MOFA: missions with concurrent accreditation",
        url: "https://mofa.gov.np/pages/concurrent-accreditation-20/",
      },
    ],
    guides: ["lithuania-pcc-legalization-nepal-new-delhi-route"],
  },
  {
    country: "portugal",
    countryName: "Portugal",
    document: PCC,
    h1: "Nepal police certificate for a Portugal visa",
    metaTitle: "Nepal Police Certificate for Portugal",
    description:
      "Nepal police clearance for a Portugal visa: MOFA and Nepal Embassy New Delhi before you submit, issued within three months. Free check.",
    answer:
      "Attest at MOFA and then at the Nepal Embassy in New Delhi. Both must be done before you submit the visa file.",
    checked: "27 December 2026",
    rules: [
      { label: "How recent", text: "Valid for three months from the date of issue." },
      {
        label: "Which countries",
        text: "Your country of nationality, or a country where you have lived for more than a year.",
      },
      {
        label: "Translation",
        text: "Portuguese or English. An untranslated document in another language counts as missing.",
      },
      {
        label: "Also sign",
        text: "The form that lets Portuguese authorities check your criminal record in Portugal.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      {
        step: "Submit with the visa file",
        detail: "To the Embassy of Portugal in New Delhi, through VFS.",
      },
    ],
    mistakes: [
      "Submitting before the Nepal Embassy stamp is done.",
      "The certificate passing three months while you wait for an appointment.",
      "Leaving out another country where you lived for more than a year.",
      "Assuming the AIMA route in Portugal is the same. It adds Portuguese legalisation.",
    ],
    sources: [
      {
        label: "Embassy of Portugal in New Delhi: D1 work visa checklist",
        url: "https://www.vfsglobal.com/one-pager/portugal/india/english/pdf/checklist_for_d1.pdf",
      },
      {
        label: "Embassy of Portugal in New Delhi: D6 family checklist",
        url: "https://www.vfsglobal.com/one-pager/portugal/india/english/pdf/CHECKLIST-FOR-D6.pdf",
      },
    ],
    guides: ["portugal-pcc-legalization-nepal-aima-vfs-guide"],
  },
];

export function getCountryDocumentPage(country: string, document: string) {
  return COUNTRY_DOCUMENT_PAGES.find((p) => p.country === country && p.document === document);
}
