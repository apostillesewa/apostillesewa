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
const CIVIL = "civil-certificates";

/** Wording and links that depend on the kind of document. */
export const COUNTRY_DOCUMENT_KINDS: Record<
  string,
  {
    label: string;
    link: string;
    need: string;
    others: { document: string; label: string }[];
  }
> = {
  [PCC]: {
    label: "Police certificate",
    link: "Police certificate",
    need: "a police certificate",
    others: [{ document: PCC, label: "Police certificate for other countries" }],
  },
  [CIVIL]: {
    label: "Birth and marriage certificates",
    link: "Birth and marriage certificates",
    need: "help with a birth or marriage certificate",
    others: [
      { document: "birth-certificate", label: "Birth certificate for other countries" },
      {
        document: "marriage-and-divorce-certificate",
        label: "Marriage certificate for other countries",
      },
    ],
  },
};

const APPLY = {
  step: "Get the police certificate",
  detail: "Apply online with Nepal Police. Check names, date of birth and passport number.",
};
const MOFA = {
  step: "Attest at MOFA",
  detail: "Department of Consular Services, Ministry of Foreign Affairs, Kathmandu.",
};

const RECORDS = {
  step: "Get the original certificates",
  detail: "From the ward office. Names and dates must match the passports.",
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
  {
    country: "spain",
    countryName: "Spain",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Spain",
    metaTitle: "Nepal Birth and Marriage Certificates for Spain",
    description:
      "Nepali birth and marriage certificates for Spain: MOFA, then the Spanish Embassy in New Delhi. No Nepal Embassy stamp.",
    answer:
      "Attest at MOFA, then have the certificate legalised by the Spanish Embassy in New Delhi. A Nepal Embassy stamp is not needed.",
    checked: "27 December 2026",
    rules: [
      { label: "Embassy", text: "The Embassy of Spain in New Delhi handles Nepal." },
      { label: "Nepal Embassy", text: "Its stamp is not needed for Spain." },
      {
        label: "Translation",
        text: "English is accepted for the visa file. An office inside Spain may ask for a sworn Spanish translation.",
      },
      {
        label: "How recent",
        text: "Confirm the age limit for your application before you order a fresh copy.",
      },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Translate into English", detail: "Only if the certificate is in Nepali alone." },
      { step: "Spanish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
    ],
    mistakes: [
      "Going to the Nepal Embassy for a stamp Spain does not need.",
      "Paying for a Spanish translation before anyone asks for it.",
      "Stamping a certificate with a spelling that differs from the passport.",
    ],
    sources: [
      {
        label: "Embassy of Spain in New Delhi: work and residence visa",
        url: "https://www.exteriores.gob.es/Embajadas/nuevadelhi/en/ServiciosConsulares/Documents/A%20WORK%20AND%20RESIDENCE%20PERMIT%20VISA%20NEW.pdf",
      },
    ],
    guides: ["spain-document-legalization-visa-nepal"],
  },
  {
    country: "lithuania",
    countryName: "Lithuania",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Lithuania",
    metaTitle: "Nepal Birth and Marriage Certificates for Lithuania",
    description:
      "Nepali birth and marriage certificates for Lithuania: MOFA, Nepal Embassy in Berlin, then Lithuanian legalisation.",
    answer:
      "Attest at MOFA, then at the Nepal Embassy in Berlin, then complete the Lithuanian legalisation.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation",
        text: "Nepali public documents must be legalised before you use them in Lithuania.",
      },
      {
        label: "Nepal Embassy",
        text: "The one in Berlin covers Lithuania, not the one in New Delhi.",
      },
      { label: "Family files", text: "A family residence permit needs proof of the relationship." },
      {
        label: "Translation",
        text: "Confirm with the Migration Department or mission whether an English certificate needs Lithuanian translation.",
      },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Nepal Embassy, Berlin", detail: "The Nepali Embassy that covers Lithuania." },
      {
        step: "Lithuanian legalisation",
        detail: "Lithuanian Ministry of Foreign Affairs or the mission your checklist names.",
      },
      { step: "Translate and submit", detail: "As your application instructs." },
    ],
    mistakes: [
      "Sending the certificate to New Delhi for the Nepal Embassy stamp.",
      "Translating before the stamps are complete.",
      "Leaving no time for the Berlin and Lithuanian steps.",
    ],
    sources: [
      {
        label: "Lithuanian MFA: legalisation of foreign documents",
        url: "https://ie.mfa.lt/en/travel-and-residence/consular-issues/legalisation-of-foreign-public-documents/93",
      },
      {
        label: "EU Immigration Portal: family member in Lithuania",
        url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-lithuania_en",
      },
      {
        label: "Nepal MOFA: missions with concurrent accreditation",
        url: "https://mofa.gov.np/pages/concurrent-accreditation-20/",
      },
    ],
    guides: [],
  },
  {
    country: "portugal",
    countryName: "Portugal",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Portugal",
    metaTitle: "Nepal Birth and Marriage Certificates for Portugal",
    description:
      "Nepali birth and marriage certificates for Portugal: the D6 visa route and the extra step for AIMA files.",
    answer:
      "For a visa from Nepal: MOFA, then the Nepal Embassy in New Delhi. A file used with AIMA in Portugal usually goes one step further.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Originals",
        text: "Use original certificates. Substitute declarations are not accepted for the D6 visa.",
      },
      { label: "Visa file", text: "It must already be legalised when you apply." },
      {
        label: "AIMA file",
        text: "Usually also legalised by the Embassy of Portugal, submitted through VFS in New Delhi, then translated into Portuguese. Confirm before sending originals.",
      },
      { label: "Language", text: "English or Portuguese for the visa file." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Translate if needed", detail: "Into English or Portuguese." },
      { step: "Nepal Embassy, New Delhi", detail: "Attestation of the MOFA-attested original." },
      { step: "For AIMA only", detail: "Portuguese legalisation and translation." },
    ],
    mistakes: [
      "Using a declaration instead of the original certificate.",
      "Sending the sponsor an AIMA copy without the Portuguese legalisation.",
      "Fixing a spelling difference after the stamps instead of before.",
    ],
    sources: [
      {
        label: "Embassy of Portugal in New Delhi",
        url: "https://novadeli.embaixadaportugal.mne.gov.pt/en/consular-section/frequently-asked-questions",
      },
      {
        label: "AIMA: family reunification",
        url: "https://aima.gov.pt/pt/viver/reagrupamento-familiar-com-familiar-fora-de-territorio-nacional-art-98-o-n-o-1",
      },
    ],
    guides: ["portugal-family-reunification-part-2-nepal-documents-legalization"],
  },
  {
    country: "bulgaria",
    countryName: "Bulgaria",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Bulgaria",
    metaTitle: "Nepal Birth and Marriage Certificates for Bulgaria",
    description:
      "Nepali birth and marriage certificates for Bulgaria: MOFA, then the Bulgarian Embassy in New Delhi.",
    answer:
      "Attest at MOFA, then legalise at the Bulgarian Embassy in New Delhi, which covers Nepal.",
    checked: "27 December 2026",
    rules: [
      { label: "Embassy", text: "The Bulgarian Embassy in New Delhi is responsible for Nepal." },
      {
        label: "Visa filing",
        text: "Long-stay (D) visas are filed at a Bulgarian embassy or consulate.",
      },
      {
        label: "Translation",
        text: "Ask whether a Bulgarian translation is needed and who may do it.",
      },
      { label: "How recent", text: "Confirm the age limit before you order a fresh copy." },
    ],
    steps: [
      RECORDS,
      MOFA,
      {
        step: "Bulgarian Embassy, New Delhi",
        detail: "Legalisation of the MOFA-attested original.",
      },
      { step: "Translate if asked", detail: "Into the language your checklist names." },
    ],
    mistakes: [
      "Translating before you know which translator is accepted.",
      "Sending only one certificate when the file needs marriage and birth.",
      "Stamping a certificate with a spelling that differs from the passport.",
    ],
    sources: [
      { label: "Bulgarian MFA: mission for Nepal", url: "https://www.mfa.bg/en/embassyinfo/india" },
      {
        label: "Bulgarian MFA: long-stay visa",
        url: "https://www.mfa.bg/upload/716/VISA_TYPE_D.pdf",
      },
    ],
    guides: [],
  },
  {
    country: "denmark",
    countryName: "Denmark",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Denmark",
    metaTitle: "Nepal Birth and Marriage Certificates for Denmark",
    description:
      "Nepali birth, marriage and divorce papers for Denmark: MOFA, then the Danish Embassy in New Delhi by email appointment.",
    answer:
      "Attest at MOFA, email the Danish Embassy in New Delhi for an appointment, then legalise there.",
    checked: "27 December 2026",
    rules: [
      { label: "Appointment", text: "Arrange it by email before you travel." },
      { label: "Nepal Embassy", text: "Its stamp is not required for Denmark." },
      { label: "Language", text: "Danish, English or German, including the stamps." },
      { label: "Divorce", text: "Bring the decree from the court that issued it." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Translate if needed", detail: "Danish, English or German." },
      { step: "Email the Danish Embassy", detail: "Wait for a confirmed appointment." },
      { step: "Danish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
    ],
    mistakes: [
      "Travelling to New Delhi without an appointment.",
      "Going to the Nepal Embassy for a stamp that is not needed.",
      "Leaving the stamps untranslated.",
    ],
    sources: [
      {
        label: "Danish Agency of Family Law: documents",
        url: "https://familieretshuset.dk/familieretshuset/en/your-life-situation/international-marriages/you-are-both-eueea-citizens/documentation-requirements/",
      },
    ],
    guides: ["denmark-embassy-divorce-certificate-legalization-nepal"],
  },
  {
    country: "italy",
    countryName: "Italy",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Italy",
    metaTitle: "Nepal Birth and Marriage Certificates for Italy",
    description:
      "Nepali birth and marriage certificates for Italy: MOFA, Italian translation, then the Honorary Consulate General in Kathmandu.",
    answer:
      "Attest at MOFA, translate into Italian, then submit at the Honorary Consulate General of Italy in Kathmandu.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Where",
        text: "The Honorary Consulate General of Italy in Kathmandu receives documents issued in Nepal.",
      },
      { label: "Appointment", text: "By phone: +977-1-4538388 or +977-1-4529089." },
      { label: "Translation", text: "Italian, by a translator known to the Consulate." },
      { label: "Fee", text: "Paid by bank draft. Ask for the amount when you book." },
    ],
    steps: [
      RECORDS,
      MOFA,
      {
        step: "Italian translation",
        detail: "Translate the attested certificate, including stamps.",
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
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Poland",
    metaTitle: "Nepal Birth and Marriage Certificates for Poland",
    description:
      "Nepali birth and marriage certificates for Poland: MOFA, Polish Embassy in New Delhi, then sworn translation.",
    answer:
      "Attest at MOFA, then legalise at the Polish Embassy in New Delhi. A family permit file also needs a sworn Polish translation.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation days",
        text: "Wednesdays and Fridays, 9:30 to 12:00. No appointment.",
      },
      {
        label: "Originals",
        text: "Originals or official copies only. No photocopies or printouts.",
      },
      {
        label: "How recent",
        text: "The Office for Foreigners asks for a marriage certificate copy not older than three months. Ask your office which date counts.",
      },
      { label: "Fee", text: "The Embassy lists INR 4,224 per document." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Polish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
      { step: "Sworn translation", detail: "By a translator listed in Poland." },
    ],
    mistakes: [
      "Offering an affidavit instead of the official certificate.",
      "Arriving on a day when legalisation is not accepted.",
      "Getting the marriage certificate copy too early.",
    ],
    sources: [
      { label: "Poland in India: legalisation", url: "https://www.gov.pl/web/india/legalisation" },
      {
        label: "Poland in India: consular fees",
        url: "https://www.gov.pl/web/india/consular-fees",
      },
      {
        label: "Office for Foreigners: spouse of a non-EU foreigner",
        url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/staying-with-family/non-eu-spouse/",
      },
    ],
    guides: ["poland-family-reunification-part-2-nepal-documents-legalization"],
  },
  {
    country: "croatia",
    countryName: "Croatia",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Croatia",
    metaTitle: "Nepal Birth and Marriage Certificates for Croatia",
    description:
      "Nepali birth and marriage certificates for Croatia: MOFA, Nepal Embassy New Delhi, then Croatian legalisation.",
    answer:
      "Attest at MOFA and the Nepal Embassy in New Delhi, then ask the Embassy of Croatia to confirm legalisation for your certificate.",
    checked: "27 December 2026",
    rules: [
      {
        label: "How recent",
        text: "Documents handed in for temporary stay should generally be no older than six months.",
      },
      { label: "Nepal Embassy", text: "Its attestation comes after MOFA." },
      {
        label: "Croatian legalisation",
        text: "Published VFS steps are written for police certificates. Confirm that marriage and birth certificates follow the same route.",
      },
      { label: "Translation", text: "Into Croatian, certified as the office requires." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      {
        step: "Croatian legalisation",
        detail: "By the Embassy of Croatia, after confirming the route.",
      },
      { step: "Translate", detail: "Into Croatian." },
    ],
    mistakes: [
      "Starting a year ahead, so the papers are too old.",
      "Couriering originals before confirming the route.",
      "Skipping the Nepal Embassy stamp.",
    ],
    sources: [
      {
        label: "Croatian Foreign Ministry: temporary residence",
        url: "https://mvep.gov.hr/consular-information-246396/temporary-residence-247155/247155",
      },
      {
        label: "VFS Global: Croatia from Nepal",
        url: "https://www.vfsglobal.com/one-pager/croatia/nepal/english/",
      },
    ],
    guides: ["croatia-family-reunification-part-2-nepal-documents-legalization"],
  },
  {
    country: "romania",
    countryName: "Romania",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Romania",
    metaTitle: "Nepal Birth and Marriage Certificates for Romania",
    description:
      "Nepali birth and marriage certificates for Romania: MOFA, Romanian legalisation in New Delhi and translation.",
    answer:
      "Attest at MOFA, then legalise for Romania in New Delhi. Ask whether the Nepal Embassy stamp is needed before it.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Family approval",
        text: "Immigration asks for marriage and birth certificates translated and legalised.",
      },
      {
        label: "Nepal Embassy",
        text: "Ask the Embassy of Romania whether it needs this stamp first.",
      },
      {
        label: "Translation",
        text: "Ask which translation is accepted, usually Romanian by an authorised translator.",
      },
      {
        label: "Timing",
        text: "The visa must be applied for within 60 days of the approval, so prepare papers early.",
      },
    ],
    steps: [
      RECORDS,
      MOFA,
      {
        step: "Romanian Embassy, New Delhi",
        detail: "Ask about the Nepal Embassy stamp, then have it legalised.",
      },
      { step: "Translate", detail: "As Immigration instructs." },
    ],
    mistakes: [
      "Starting the stamps only after the approval arrives.",
      "Travelling to Delhi before asking about the Nepal Embassy stamp.",
      "Stamping a certificate with a spelling that differs from the passport.",
    ],
    sources: [
      {
        label: "Romanian Immigration: family reunification",
        url: "https://igi.mai.gov.ro/en/family-reunification-2/",
      },
      {
        label: "Romanian Immigration: long-stay visa",
        url: "https://igi.mai.gov.ro/en/long-stay-visa/",
      },
    ],
    guides: ["romania-family-reunification-part-2-nepal-documents-legalization"],
  },
  {
    country: "germany",
    countryName: "Germany",
    document: CIVIL,
    h1: "Using your Nepali birth or marriage certificate in Germany",
    metaTitle: "Nepal Birth and Marriage Certificates for Germany",
    description:
      "Germany does not legalise Nepali certificates. See how verification works, what to translate, and send a photo for a free check.",
    answer:
      "No embassy stamp: Germany does not legalise Nepali documents. A German office can ask the Embassy to verify one.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation",
        text: "The German Embassy in Kathmandu has stopped legalising Nepali public documents.",
      },
      {
        label: "Verification",
        text: "Only a German authority can request it. You cannot order it yourself.",
      },
      { label: "Language", text: "Certificates in Nepali need an English or German translation." },
      { label: "MOFA", text: "Attest only if your checklist or the German office asks." },
    ],
    steps: [
      RECORDS,
      { step: "Translate if needed", detail: "English or German." },
      {
        step: "Submit as your checklist says",
        detail: "To the German Embassy in Kathmandu or the office in Germany.",
      },
      {
        step: "Wait if verification is requested",
        detail: "The office arranges it with the Embassy.",
      },
    ],
    mistakes: [
      "Paying for a German legalisation that does not exist.",
      "Expecting to order verification yourself.",
      "Submitting a certificate with a spelling that differs from the passport.",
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

/** The country page that covers a general document page, if there is one. */
export function countryPageForDocument(country: string, document: string) {
  const kind =
    document === "birth-certificate" || document === "marriage-and-divorce-certificate"
      ? CIVIL
      : document;
  return getCountryDocumentPage(country, kind);
}

export function getCountryDocumentPage(country: string, document: string) {
  return COUNTRY_DOCUMENT_PAGES.find((p) => p.country === country && p.document === document);
}
