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
  {
    country: "bulgaria",
    countryName: "Bulgaria",
    document: PCC,
    h1: "Nepal police certificate for Bulgaria",
    metaTitle: "Nepal Police Certificate for Bulgaria",
    description:
      "Nepal police clearance for a Bulgarian long-stay visa: MOFA, then the Bulgarian Embassy in New Delhi. Who needs it and what to check.",
    answer:
      "Attest at MOFA, then legalise at the Bulgarian Embassy in New Delhi, which covers Nepal.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Who needs it",
        text: "Applicants over 18, for a first application for permission to stay.",
      },
      {
        label: "Which countries",
        text: "Your country of citizenship or the country where you normally live.",
      },
      {
        label: "Where the visa is filed",
        text: "Long-stay (D) visas are filed at a Bulgarian embassy or consulate. For Nepal this is New Delhi.",
      },
      {
        label: "How recent and which language",
        text: "Confirm both with the Embassy before you order the certificate or pay for a translation.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Bulgarian Embassy, New Delhi",
        detail: "Legalisation of the MOFA-attested original.",
      },
      { step: "Translate if asked", detail: "Into the language your checklist names." },
    ],
    mistakes: [
      "Ordering the certificate long before the appointment.",
      "Leaving out the country where you actually live.",
      "Assuming the school certificate follows the same steps as the police certificate.",
    ],
    sources: [
      {
        label: "Bulgarian MFA: long-stay visa",
        url: "https://www.mfa.bg/upload/716/VISA_TYPE_D.pdf",
      },
      { label: "Bulgarian MFA: mission for Nepal", url: "https://www.mfa.bg/en/embassyinfo/india" },
    ],
    guides: ["pcc-slc-legalization-bulgarian-embassy-delhi-nepal"],
  },
  {
    country: "italy",
    countryName: "Italy",
    document: PCC,
    h1: "Nepal police certificate for Italy",
    metaTitle: "Nepal Police Certificate for Italy",
    description:
      "Nepal police clearance for Italy: MOFA, Italian translation, then the Honorary Consulate General of Italy in Kathmandu. What to bring.",
    answer:
      "Attest at MOFA, translate into Italian, then submit at the Honorary Consulate General of Italy in Kathmandu. No trip to Delhi for this step.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Where",
        text: "The Honorary Consulate General of Italy in Kathmandu receives documents issued in Nepal.",
      },
      { label: "Appointment", text: "By phone: +977-1-4538388 or +977-1-4529089." },
      {
        label: "Translation",
        text: "Italian, by a translator known to the Consulate. Ask for the current list.",
      },
      {
        label: "Fee",
        text: "Paid by bank draft. The amount is given with your appointment details.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Italian translation",
        detail: "Translate the MOFA-attested certificate, including stamps.",
      },
      { step: "Book the Consulate", detail: "Call for an appointment." },
      {
        step: "Submit",
        detail:
          "Original, translation, signed cover letter, passport copy, data protection form and bank draft.",
      },
    ],
    mistakes: [
      "Translating before MOFA attestation.",
      "Using a translator the Consulate does not know.",
      "Sending a representative without an authorisation letter and photo ID.",
      "Ordering the certificate before checking that your application asks for it.",
    ],
    sources: [
      {
        label: "Consulate of Italy: legalisation of Nepali documents",
        url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf",
      },
    ],
    guides: [],
  },
  {
    country: "poland",
    countryName: "Poland",
    document: PCC,
    h1: "Nepal police certificate for Poland",
    metaTitle: "Nepal Police Certificate for Poland",
    description:
      "Nepal police clearance for Poland: MOFA, then legalisation at the Polish Embassy in New Delhi on Wednesdays or Fridays. No appointment.",
    answer:
      "Attest at MOFA, then legalise at the Polish Embassy in New Delhi. Legalisation needs no appointment.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation days",
        text: "Wednesdays and Fridays, 9:30 to 12:00, at the Embassy in New Delhi.",
      },
      {
        label: "Appointment",
        text: "Not required for legalisation. A visa application is a separate step with its own booking.",
      },
      { label: "Language", text: "Polish visa checklists ask for documents in Polish or English." },
      {
        label: "Do you need it?",
        text: "Check the checklist for your visa or permit before you order it.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Polish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
    ],
    mistakes: [
      "Arriving on a day when legalisation is not accepted.",
      "Confusing the legalisation visit with the visa appointment.",
      "Sending documents after filing, when the checklist wants them with the application.",
    ],
    sources: [
      { label: "Poland in India: legalisation", url: "https://www.gov.pl/web/india/legalisation" },
      {
        label: "Poland in India: national visa",
        url: "https://www.gov.pl/web/india/d-type-national-visa",
      },
    ],
    guides: [],
  },
  {
    country: "croatia",
    countryName: "Croatia",
    document: PCC,
    h1: "Nepal police certificate for Croatia",
    metaTitle: "Nepal Police Certificate for Croatia",
    description:
      "Nepal police clearance for a Croatian work permit or visa: MOFA, Nepal Embassy New Delhi, Croatian legalisation, then VFS Kathmandu.",
    answer:
      "Attest at MOFA and the Nepal Embassy in New Delhi, have it legalised by the Embassy of Croatia, then submit it with your file.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Croatian legalisation",
        text: "Needed on police certificates from Nepal, from the Embassy of Croatia in New Delhi.",
      },
      {
        label: "Where to submit",
        text: "VFS in Kathmandu takes police certificates and work permit papers.",
      },
      {
        label: "How recent",
        text: "Confirm the age limit for your permit before you order the certificate.",
      },
      {
        label: "Family applications",
        text: "A legalised police certificate goes with the first application.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Croatian legalisation", detail: "By the Embassy of Croatia." },
      { step: "Submit with your file", detail: "Follow the checklist for work or family." },
    ],
    mistakes: [
      "Skipping the Nepal Embassy stamp.",
      "Submitting a certificate with only the MOFA stamp.",
      "Getting the certificate months before the employer's permit is ready.",
    ],
    sources: [
      {
        label: "VFS Nepal: Croatian work checklist",
        url: "https://www.vfsglobal.com/one-pager/croatia/nepal/english/pdf/work.pdf",
      },
      {
        label: "VFS Nepal: Croatia",
        url: "https://www.vfsglobal.com/one-pager/croatia/nepal/english/",
      },
    ],
    guides: [
      "moving-nepal-to-croatia-pcc-degree-legalization-guide",
      "croatia-family-reunification-part-2-nepal-documents-legalization",
    ],
  },
  {
    country: "romania",
    countryName: "Romania",
    document: PCC,
    h1: "Nepal police certificate for Romania",
    metaTitle: "Nepal Police Certificate for Romania",
    description:
      "Nepal police clearance for a Romanian long-stay visa: MOFA and Romanian legalisation in New Delhi, in Romanian, English or French.",
    answer:
      "Attest at MOFA, then legalise for Romania in New Delhi. Ask whether the Nepal Embassy stamp is needed before it.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Who asks for it",
        text: "Long-stay visa files, including work and family reunification.",
      },
      { label: "Which country", text: "The country you come from or live in." },
      { label: "Language", text: "Romanian, English or French." },
      { label: "Legalisation", text: "Required. A plain online printout is not enough." },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Romanian Embassy, New Delhi",
        detail: "Ask first whether it needs the Nepal Embassy stamp.",
      },
      { step: "Submit with the visa file", detail: "With your work permit or family approval." },
    ],
    mistakes: [
      "Travelling to Delhi before asking about the Nepal Embassy stamp.",
      "Translating a certificate that is already in English.",
      "Getting the certificate before the approval that lets you apply.",
    ],
    sources: [
      {
        label: "Romanian Immigration: long-stay visa for employment",
        url: "https://igi.mai.gov.ro/long-stay-visa-for-employment/",
      },
      { label: "Romanian MFA: long-stay visa", url: "https://www.mae.ro/en/node/2054?page=4" },
    ],
    guides: [
      "romania-family-reunification-part-2-nepal-documents-legalization",
      "romania-family-reunification-part-5-supporting-documents",
    ],
  },
  {
    country: "denmark",
    countryName: "Denmark",
    document: PCC,
    h1: "Nepal police certificate for Denmark",
    metaTitle: "Nepal Police Certificate for Denmark",
    description:
      "Nepal police clearance for Denmark: MOFA, then the Danish Embassy in New Delhi by email appointment. No Nepal Embassy stamp.",
    answer:
      "Attest at MOFA, email the Danish Embassy in New Delhi for an appointment, then legalise there.",
    checked: "27 December 2026",
    rules: [
      { label: "Appointment", text: "Arrange it by email before you travel." },
      { label: "Nepal Embassy", text: "Its stamp is not required for Denmark." },
      {
        label: "Language",
        text: "Danish, English or German. Stamps should be translated if they are in another language.",
      },
      {
        label: "Do you need it?",
        text: "Order it only if your application or authority asks for it.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Email the Danish Embassy", detail: "Wait for a confirmed appointment." },
      { step: "Danish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
    ],
    mistakes: [
      "Travelling to New Delhi without an appointment.",
      "Going to the Nepal Embassy for a stamp that is not needed.",
      "Ordering the certificate before you have an appointment date.",
    ],
    sources: [
      {
        label: "Danish Agency of Family Law: documents",
        url: "https://familieretshuset.dk/familieretshuset/en/your-life-situation/international-marriages/you-are-both-eueea-citizens/documentation-requirements/",
      },
    ],
    guides: ["denmark-document-legalization-siri-visa-guide-nepal"],
  },
  {
    country: "germany",
    countryName: "Germany",
    document: PCC,
    h1: "Nepal police certificate for Germany",
    metaTitle: "Nepal Police Certificate for Germany",
    description:
      "Germany does not legalise Nepali police certificates. What to prepare for a German visa, and how verification works. Free check.",
    answer:
      "No embassy stamp: Germany does not legalise Nepali documents. Do not pay anyone for a German legalisation.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation",
        text: "The German Embassy in Kathmandu has stopped legalising Nepali public documents.",
      },
      {
        label: "Verification",
        text: "A German office can ask the Embassy to check a document. Private persons cannot order this.",
      },
      { label: "Language", text: "Documents in Nepali need an English or German translation." },
      {
        label: "Do you need it?",
        text: "Check your visa, university or employer checklist. Not every list asks for it.",
      },
    ],
    steps: [
      APPLY,
      {
        step: "MOFA only if asked",
        detail: "Attest at MOFA only when your checklist or the German office asks for it.",
      },
      { step: "Translate if needed", detail: "English or German, only for parts in Nepali." },
      {
        step: "Submit as your checklist says",
        detail: "To the German Embassy in Kathmandu or the office in Germany.",
      },
    ],
    mistakes: [
      "Paying for a German legalisation that does not exist.",
      "Expecting to order verification yourself.",
      "Skipping your checklist and preparing stamps it never asked for.",
    ],
    sources: [
      {
        label: "German Embassy Kathmandu: document verification",
        url: "https://kathmandu.diplo.de/np-de/service/2313888-2313888",
      },
      {
        label: "German Embassy Kathmandu: national visa",
        url: "https://kathmandu.diplo.de/np-de/service/05-visaeinreise/1617934-1617934",
      },
    ],
    guides: [],
  },
];

export function getCountryDocumentPage(country: string, document: string) {
  return COUNTRY_DOCUMENT_PAGES.find((p) => p.country === country && p.document === document);
}
