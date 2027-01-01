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
const EDU = "education-certificates";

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
  [EDU]: {
    label: "Degree and school certificates",
    link: "Degree and school certificates",
    need: "help with degree or school certificates",
    others: [{ document: EDU, label: "Degree certificates for other countries" }],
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

const VERIFY = {
  step: "Verify at the source",
  detail: "Your board or university first, then the Ministry of Education where required.",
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
        label: "Berlin step in person",
        text: "The Nepal Embassy often does not answer email or posted documents, so someone must go in person with your power of attorney.",
      },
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
      "Attest at MOFA, legalise at the Bulgarian Embassy in New Delhi, then translate into Bulgarian for the work permit.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Employer letter",
        text: "The Embassy now asks for a signed and stamped letter from your Bulgarian employer, with the applicants' names.",
      },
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
        label: "Nepal Embassy",
        text: "Its stamp is not needed for a police certificate at present.",
      },
      {
        label: "Translation",
        text: "Into Bulgarian, after the Embassy stamp. It is needed when the file goes to immigration for a work permit.",
      },
      {
        label: "How recent",
        text: "Confirm the age limit with the Embassy before you order the certificate.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Bulgarian Embassy, New Delhi",
        detail: "Legalisation of the MOFA-attested original.",
      },
      {
        step: "Bulgarian translation",
        detail: "Of the stamped certificate, for the work permit file.",
      },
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
      "Attest at MOFA and the Nepal Embassy in New Delhi, then legalise at the Romanian Embassy.",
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
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Romanian Embassy, New Delhi", detail: "Legalisation." },
      { step: "Submit with the visa file", detail: "With your work permit or family approval." },
    ],
    mistakes: [
      "Skipping the Nepal Embassy stamp.",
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
      "Attest at MOFA and the Nepal Embassy in New Delhi, then legalise at the Bulgarian Embassy.",
    checked: "27 December 2026",
    rules: [
      { label: "Embassy", text: "The Bulgarian Embassy in New Delhi is responsible for Nepal." },
      {
        label: "Visa filing",
        text: "Long-stay (D) visas are filed at a Bulgarian embassy or consulate.",
      },
      {
        label: "Translation",
        text: "Into Bulgarian, when the file goes to immigration.",
      },
      {
        label: "Nepal Embassy",
        text: "Its stamp is needed before the Bulgarian Embassy.",
      },
      { label: "How recent", text: "Confirm the age limit before you order a fresh copy." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      {
        step: "Bulgarian Embassy, New Delhi",
        detail: "Legalisation of the MOFA-attested original.",
      },
      { step: "Bulgarian translation", detail: "For the immigration file." },
    ],
    mistakes: [
      "Translating before you know which translator is accepted.",
      "Skipping the Nepal Embassy stamp.",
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
      "Attest at MOFA and the Nepal Embassy in New Delhi, then have it legalised by the Embassy of Croatia.",
    checked: "27 December 2026",
    rules: [
      {
        label: "How recent",
        text: "Documents handed in for temporary stay should generally be no older than six months.",
      },
      { label: "Nepal Embassy", text: "Its attestation comes after MOFA." },
      {
        label: "Croatian legalisation",
        text: "Marriage and birth certificates follow the same route as police certificates.",
      },
      { label: "Translation", text: "Into Croatian, certified as the office requires." },
    ],
    steps: [
      RECORDS,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      {
        step: "Croatian legalisation",
        detail: "By the Embassy of Croatia.",
      },
      { step: "Translate", detail: "Into Croatian." },
    ],
    mistakes: [
      "Starting a year ahead, so the papers are too old.",
      "Sending originals before checking how old they may be.",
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
      "Attest at MOFA and the Nepal Embassy in New Delhi, then legalise at the Romanian Embassy.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Family approval",
        text: "Immigration asks for marriage and birth certificates translated and legalised.",
      },
      {
        label: "Nepal Embassy",
        text: "Its stamp is needed before the Romanian Embassy.",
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
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Romanian Embassy, New Delhi", detail: "Legalisation." },
      { step: "Translate", detail: "As Immigration instructs." },
    ],
    mistakes: [
      "Starting the stamps only after the approval arrives.",
      "Skipping the Nepal Embassy stamp.",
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
  {
    country: "spain",
    countryName: "Spain",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Spain",
    metaTitle: "Nepal Degree Certificates for Spain",
    description:
      "Nepali degrees for Spain: verification, MOFA, Spanish Embassy legalisation and sworn Spanish translation for degree recognition.",
    answer:
      "For recognition of a degree in Spain: verify, attest at MOFA, legalise at the Spanish Embassy in New Delhi, then get a sworn Spanish translation.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Recognition",
        text: "Official recognition (homologación) is needed only in certain cases, such as regulated professions. Ask your university or employer.",
      },
      {
        label: "Legalisation",
        text: "The Foreign Ministry of the issuing country, then Spain's diplomatic mission.",
      },
      {
        label: "Translation",
        text: "Recognition files need an official translation into Spanish.",
      },
      { label: "Nepal Embassy", text: "Its stamp is not needed for Spain." },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Spanish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
      { step: "Sworn Spanish translation", detail: "For the recognition file." },
    ],
    mistakes: [
      "Applying for recognition when your university only needs the certificate for admission.",
      "Using a translation that is not sworn for a recognition file.",
      "Going to MOFA before the source verification.",
    ],
    sources: [
      {
        label: "Spanish Ministry: legalising documents",
        url: "https://www.ciencia.gob.es/en/Universidades/validate/legalizaciones.html",
      },
      {
        label: "Complutense University: recognition",
        url: "https://www.ucm.es/english/recognition",
      },
    ],
    guides: ["spain-document-legalization-visa-nepal"],
  },
  {
    country: "lithuania",
    countryName: "Lithuania",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Lithuania",
    metaTitle: "Nepal Degree Certificates for Lithuania",
    description:
      "Nepali degrees for Lithuania: verification, legalisation and academic recognition through SKVC or your university.",
    answer:
      "First ask your university or employer who will recognise your qualification, and whether they need legalised papers.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Recognition",
        text: "The centre SKVC or a university assesses foreign qualifications.",
      },
      {
        label: "Language",
        text: "SKVC needs no translation for documents in English, Russian, Polish, Belarusian or Ukrainian.",
      },
      {
        label: "Previous study",
        text: "For a Master's degree, SKVC also asks for the Bachelor's diploma and transcript.",
      },
      {
        label: "Nepal Embassy",
        text: "If legalisation is asked, the Nepal Embassy in Berlin covers Lithuania.",
      },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Nepal Embassy, Berlin", detail: "If your checklist asks for legalisation." },
      { step: "Lithuanian legalisation", detail: "If your checklist asks for it." },
      { step: "Apply for recognition", detail: "To SKVC or the university." },
    ],
    mistakes: [
      "Sending a degree without its transcript.",
      "Paying for a Lithuanian translation of an English certificate before anyone asks.",
      "Treating a legalisation stamp as recognition.",
    ],
    sources: [
      {
        label: "SKVC: study in Lithuania",
        url: "https://skvc.lrv.lt/en/qualification-recognition/study-in-lithuania/",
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
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Portugal",
    metaTitle: "Nepal Degree Certificates for Portugal",
    description:
      "Nepali degrees for Portugal: verification, MOFA, Nepal Embassy, Portuguese legalisation and degree recognition.",
    answer:
      "For degree recognition in Portugal, documents from outside the EU must be validated by the Portuguese mission for the country that issued them.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Recognition",
        text: "Applied through Portugal's online platform, to DGES or a public higher education institution.",
      },
      {
        label: "Legalisation",
        text: "Documents from non-EU countries must be validated by the Portuguese Embassy or Consulate.",
      },
      { label: "Nepal Embassy", text: "Its stamp comes after MOFA for papers going to Portugal." },
      { label: "Translation", text: "Ask the institution which translator it accepts." },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation of the MOFA-attested original." },
      { step: "Portuguese legalisation", detail: "In New Delhi." },
      { step: "Apply for recognition", detail: "Choose the type the institution tells you." },
    ],
    mistakes: [
      "Stopping at the Nepal Embassy stamp for a recognition file.",
      "Sending only the diploma without the transcript.",
      "Translating before asking which translator is accepted.",
    ],
    sources: [
      {
        label: "DGES: recognition questions",
        url: "https://www.dges.gov.pt/en/faq/recognition-faqs",
      },
      {
        label: "University of Coimbra: foreign degrees",
        url: "https://www.uc.pt/en/academic-services/exams-recognition/foreign",
      },
    ],
    guides: ["portugal-aima-trc-document-legalization-nepal"],
  },
  {
    country: "bulgaria",
    countryName: "Bulgaria",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Bulgaria",
    metaTitle: "Nepal Degree Certificates for Bulgaria",
    description:
      "Nepali degrees for Bulgaria: verification, legalisation, Bulgarian translation and recognition by a university or NACID.",
    answer:
      "Ask who will recognise your degree. Studies go to the university rector. Recognition files need a Bulgarian translation.",
    checked: "27 December 2026",
    rules: [
      {
        label: "For further study",
        text: "The rector of the Bulgarian university recognises your qualification.",
      },
      {
        label: "For most jobs",
        text: "A non-regulated profession gives direct access. The employer judges the degree.",
      },
      {
        label: "Translation",
        text: "The diploma and supplement need a Bulgarian translation for recognition.",
      },
      {
        label: "Legalisation",
        text: "MOFA, then the Nepal Embassy in New Delhi, then the Bulgarian Embassy.",
      },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Bulgarian Embassy, New Delhi", detail: "Legalisation." },
      { step: "Bulgarian translation", detail: "As the recognition office instructs." },
      { step: "Apply for recognition", detail: "To the university or NACID." },
    ],
    mistakes: [
      "Applying to NACID when the university is the right office.",
      "Submitting a diploma without its supplement or transcript.",
      "Translating before the stamps are complete.",
    ],
    sources: [
      { label: "NACID: who recognises what", url: "https://nacid.bg/en/bm_page_2/" },
      { label: "NACID: Bachelor and Master recognition", url: "https://nacid.bg/en/bm_page_3/" },
    ],
    guides: [],
  },
  {
    country: "denmark",
    countryName: "Denmark",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Denmark",
    metaTitle: "Nepal Degree Certificates for Denmark",
    description:
      "Nepali degrees for Denmark: the free assessment of foreign qualifications and when embassy legalisation is needed.",
    answer:
      "For jobs or study, Denmark offers a free assessment of your qualification. Check whether your application asks for legalisation at all.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Assessment",
        text: "The Danish Agency for Higher Education and Science states what your qualification matches in Denmark.",
      },
      {
        label: "Fee and time",
        text: "Free, and normally one to two months. Translation is not included.",
      },
      { label: "Completed study", text: "The Agency assesses completed qualifications." },
      { label: "Legalisation", text: "Do it only if a school, employer or authority asks for it." },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Translate if required", detail: "Follow the Agency's translation rules." },
      {
        step: "Danish Embassy, New Delhi",
        detail: "Only if asked. Email for an appointment first.",
      },
      { step: "Apply for assessment", detail: "With certificates and transcripts." },
    ],
    mistakes: [
      "Paying for embassy stamps that no one asked for.",
      "Applying before the programme is completed.",
      "Leaving out the transcript.",
    ],
    sources: [
      {
        label: "Danish Agency: documentation requirements",
        url: "https://ufm.dk/en/education/recognition-and-transparency/get-assessment/documentation-requirements",
      },
      {
        label: "Life in Denmark: recognition",
        url: "https://lifeindenmark.borger.dk/school-and-education/recognition-of-foreign-qualifications",
      },
    ],
    guides: ["denmark-document-legalization-siri-visa-guide-nepal"],
  },
  {
    country: "italy",
    countryName: "Italy",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Italy",
    metaTitle: "Nepal Degree Certificates for Italy",
    description:
      "Nepali degrees for Italy: legalisation at the Kathmandu Consulate, Italian translation and Declaration of Value.",
    answer:
      "Ask whether you need legalisation, a Declaration of Value or both. They are filed in different places in Kathmandu.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation",
        text: "At the Honorary Consulate General of Italy in Kathmandu, with an Italian translation.",
      },
      {
        label: "Declaration of Value",
        text: "Submitted through VFS Kathmandu, only if the Italian institution asks.",
      },
      { label: "Appointment", text: "Consulate, by phone: +977-1-4538388 or +977-1-4529089." },
      {
        label: "Two different things",
        text: "Legalisation proves the stamps are genuine. Recognition decides what your qualification is worth. One does not replace the other.",
      },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Italian translation", detail: "When legalising, or if the institution asks." },
      {
        step: "Submit in Kathmandu",
        detail: "Consulate for legalisation, VFS for a Declaration of Value.",
      },
    ],
    mistakes: [
      "Ordering a Declaration of Value when the university did not ask.",
      "Using a translator the Consulate does not know.",
      "Leaving out class 10 and 12 certificates from a Declaration of Value file.",
    ],
    sources: [
      {
        label: "Consulate of Italy: legalisation of Nepali documents",
        url: "https://conscalcutta.esteri.it/wp-content/uploads/2026/08/Legalization-procedure_Nepal.pdf",
      },
    ],
    guides: ["italy-document-legalization-dov-nepal"],
  },
  {
    country: "poland",
    countryName: "Poland",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Poland",
    metaTitle: "Nepal Degree Certificates for Poland",
    description:
      "Nepali degrees for Poland: verification, MOFA, Polish Embassy legalisation and NAWA recognition.",
    answer:
      "Verify and attest your certificate, legalise it at the Polish Embassy in New Delhi, then complete any recognition your university asks for.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation days",
        text: "Wednesdays and Fridays, 9:30 to 12:00. No appointment.",
      },
      {
        label: "School certificates",
        text: "Admission to a Polish university may need a recognition statement from NAWA.",
      },
      {
        label: "Degrees",
        text: "A university may ask for the diploma with legalisation, and more for some degrees.",
      },
      { label: "Fee", text: "The Embassy lists INR 4,224 per document." },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Polish Embassy, New Delhi", detail: "Legalisation of the MOFA-attested original." },
      { step: "Recognition and translation", detail: "As your university or employer asks." },
    ],
    mistakes: [
      "Applying without the school certificate recognition your university needs.",
      "Bringing a photocopy or printout to the Embassy.",
      "Arriving on a day when legalisation is not accepted.",
    ],
    sources: [
      { label: "Poland in India: legalisation", url: "https://www.gov.pl/web/india/legalisation" },
      {
        label: "Poland in India: consular fees",
        url: "https://www.gov.pl/web/india/consular-fees",
      },
      {
        label: "NAWA: school certificate recognition",
        url: "https://nawa.gov.pl/en/recognition/how-to-obtain-a-recognition-statement/secondary-school-certificate",
      },
    ],
    guides: ["poland-document-legalization-delhi-embassy-nepal"],
  },
  {
    country: "croatia",
    countryName: "Croatia",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Croatia",
    metaTitle: "Nepal Degree Certificates for Croatia",
    description:
      "Nepali degrees for Croatia: legalisation, certified translation and ENIC/NARIC assessment for work.",
    answer:
      "Ask your school or employer what it needs. A degree used for work is assessed by the Croatian ENIC/NARIC Office.",
    checked: "27 December 2026",
    rules: [
      {
        label: "For work",
        text: "The ENIC/NARIC Office of the Agency for Science and Higher Education assesses higher education qualifications.",
      },
      { label: "For study", text: "The university or polytechnic handles academic recognition." },
      {
        label: "Translation",
        text: "The assessment needs certified Croatian or English translations.",
      },
      {
        label: "Legalisation",
        text: "MOFA, then the Nepal Embassy in New Delhi, then the Embassy of Croatia.",
      },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Croatian legalisation", detail: "By the Embassy of Croatia." },
      { step: "Apply for assessment", detail: "With certificate and subject and grade record." },
    ],
    mistakes: [
      "Sending the diploma without the record of subjects and grades.",
      "Skipping the Nepal Embassy stamp.",
      "Using an uncertified translation.",
    ],
    sources: [
      {
        label: "Agency for Science and Higher Education: starting an assessment",
        url: "https://azvo.hr/en/foreign-education-qualifications/assessment-of-foreign-higher-education-qualifications/guidelines-for-starting-the-procedure-for-assessment-of-foreign-higher-education-qualification/",
      },
      {
        label: "gov.hr: recognition of qualifications",
        url: "https://www.gov.hr/en/recognition-of-education-qualifications-from-other-countries/1076",
      },
    ],
    guides: ["moving-nepal-to-croatia-pcc-degree-legalization-guide"],
  },
  {
    country: "romania",
    countryName: "Romania",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Romania",
    metaTitle: "Nepal Degree Certificates for Romania",
    description:
      "Nepali degrees for Romania: legalisation and CNRED recognition, with when a translation is not needed.",
    answer:
      "Recognition is done by the national centre CNRED. Get your certificates legalised first: MOFA, Nepal Embassy in New Delhi, then the Romanian Embassy.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Recognition",
        text: "CNRED recognises foreign study documents for study and work.",
      },
      {
        label: "Language",
        text: "For work recognition, documents in Romanian, English, French, Spanish or Italian need no translation.",
      },
      { label: "Other languages", text: "A certified Romanian translation is needed." },
      {
        label: "Nepal Embassy",
        text: "Its stamp is needed before the Romanian Embassy.",
      },
    ],
    steps: [
      VERIFY,
      MOFA,
      { step: "Nepal Embassy, New Delhi", detail: "Attestation after MOFA." },
      { step: "Romanian Embassy, New Delhi", detail: "Legalisation." },
      { step: "Apply to CNRED", detail: "For the purpose you need: study or work." },
    ],
    mistakes: [
      "Translating an English certificate that needs no translation.",
      "Using the recognition form for the wrong purpose.",
      "Skipping the Nepal Embassy stamp.",
    ],
    sources: [
      {
        label: "CNRED: secondary study documents, third-country citizens",
        url: "https://cnred.edu.ro/en/recognition-of-pre-university-study-documents-for-third-countries-citizens-to-facilitate-the-access-to-labour-market-in-romania/",
      },
      { label: "CNRED", url: "https://cnred.edu.ro/en/preuniversity-studies/" },
    ],
    guides: ["romania-work-permit-study-visa-legalization-nepal"],
  },
  {
    country: "germany",
    countryName: "Germany",
    document: EDU,
    h1: "Using your Nepali degree or school certificate in Germany",
    metaTitle: "Nepal Degree Certificates for Germany",
    description:
      "Germany does not legalise Nepali degrees. What uni-assist, universities and employers ask for instead.",
    answer:
      "No embassy stamp: Germany does not legalise Nepali documents. Follow your university, uni-assist or visa checklist.",
    checked: "27 December 2026",
    rules: [
      {
        label: "Legalisation",
        text: "The German Embassy in Kathmandu has stopped legalising Nepali public documents.",
      },
      {
        label: "uni-assist",
        text: "Upload certificates in the original language, plus a German or English translation if they are in another language.",
      },
      {
        label: "Certified copies",
        text: "Many universities ask for officially certified copies, sent by post.",
      },
      {
        label: "Which certificates",
        text: "For Nepal, uni-assist asks for Grade X and XII certificates and any university diploma with transcript.",
      },
    ],
    steps: [
      VERIFY,
      { step: "Translate if needed", detail: "Only parts that are not in German or English." },
      { step: "Certified copies", detail: "As the checklist asks." },
      { step: "Apply", detail: "Through uni-assist, the university or the office named." },
    ],
    mistakes: [
      "Paying for a German legalisation that does not exist.",
      "Retranslating an English transcript without being asked.",
      "Assuming a Nepali notary stamp makes a certified copy Germany accepts.",
    ],
    sources: [
      {
        label: "German Embassy Kathmandu: document verification",
        url: "https://kathmandu.diplo.de/np-de/service/2313888-2313888",
      },
      { label: "uni-assist", url: "https://www.uni-assist.de/en/" },
    ],
    guides: [
      "german-document-translation-nepal-uni-assist-embassy-guide",
      "germany-student-visa-document-legalization-nepal",
    ],
  },
  {
    country: "uae",
    countryName: "UAE",
    document: PCC,
    h1: "Nepal police certificate for the UAE",
    metaTitle: "Nepal Police Certificate for UAE",
    description:
      "Nepal police clearance for a UAE work visa: Nepal Police, MOFA, then UAE attestation. For applicants and employers. Free check on WhatsApp.",
    answer:
      "For a UAE work visa, get the certificate from Nepal Police, attest it at Nepal's MOFA, then complete the UAE attestation.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "UAE work visa applicants from Nepal. In October 2026 a Nepali newspaper reported that visit visas no longer need it. Confirm before you apply.",
      },
      {
        label: "Which authority",
        text: "The UAE application on mofa.gov.ae covers the UAE Embassy in Kathmandu and UAE MOFA.",
      },
      {
        label: "Already in the UAE",
        text: "You can apply to Nepal Police online. Someone in Nepal may be needed for the later steps, with your authorisation.",
      },
      {
        label: "Not the same as UAE Good Conduct",
        text: "A Nepal certificate covers your record in Nepal. A UAE Good Conduct Certificate comes from UAE police and covers your time there.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "UAE attestation",
        detail:
          "Online application with UAE Pass, then the original is collected by the approved provider.",
      },
      {
        step: "Receive the result",
        detail: "Digital attestation by email and the original by courier.",
      },
    ],
    mistakes: [
      "Sending a Nepal certificate when the employer asked for the UAE Good Conduct Certificate.",
      "Skipping Nepal MOFA attestation before the UAE step.",
      "A passport number on the certificate that no longer matches.",
    ],
    sources: [
      {
        label: "UAE Ministry of Foreign Affairs: attestation",
        url: "https://www.mofa.gov.ae/en/Missions/Kathmandu/Services/Services-for-Individuals/Attestation-Information",
      },
      {
        label: "The Annapurna Express: UAE police clearance change",
        url: "https://theannapurnaexpress.com/story/67956/",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
    ],
    guides: ["uae-work-visa-documents-from-nepal", "uae-document-attestation-guide-nepal"],
  },
  {
    country: "saudi-arabia",
    countryName: "Saudi Arabia",
    document: PCC,
    h1: "Nepal police certificate for Saudi Arabia",
    metaTitle: "Nepal Police Certificate for Saudi",
    description:
      "Nepal police clearance for a Saudi work visa: Nepal Police, MOFA and the Saudi Embassy in Kathmandu where your checklist asks. Free check.",
    answer:
      "Get the certificate from Nepal Police and attest it at MOFA. Then take it to the Saudi Embassy in Kathmandu if your visa checklist asks for its stamp.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "It depends on the visa and job. Follow the list from your employer or agency.",
      },
      { label: "Which embassy", text: "Saudi Arabia has its own embassy in Kathmandu." },
      {
        label: "Skill verification",
        text: "Some job categories also need a skill verification certificate. It is separate from the police certificate.",
      },
      {
        label: "How recent",
        text: "Employers often set an age limit. Confirm it before you order.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Saudi Embassy, Kathmandu",
        detail: "Where your checklist asks for embassy attestation.",
      },
      { step: "Hand to employer or agency", detail: "With the rest of the visa file." },
    ],
    mistakes: [
      "Ordering the certificate before the job category and checklist are confirmed.",
      "Assuming the police certificate replaces a medical or skill certificate.",
      "Name spelling that differs from the passport and visa papers.",
    ],
    sources: [
      {
        label: "Nepal MOFA: Nepal and Saudi Arabia",
        url: "https://mofa.gov.np/content/1647/nepal--saudi-arabia-relations/",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
    ],
    guides: [],
  },
  {
    country: "qatar",
    countryName: "Qatar",
    document: PCC,
    h1: "Nepal police certificate for Qatar",
    metaTitle: "Nepal Police Certificate for Qatar",
    description:
      "Nepal police clearance for Qatar: Nepal Police, MOFA and the Qatar Embassy in Kathmandu. How it differs from Qatar Visa Center steps.",
    answer:
      "Get the certificate from Nepal Police, attest it at MOFA, then have the Qatar Embassy in Kathmandu legalise it where your employer asks.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "Ask your employer. Requirements differ by job and visa type.",
      },
      {
        label: "Which embassy",
        text: "Qatar has an embassy in Kathmandu's valley, so the file does not need to go to India.",
      },
      {
        label: "Qatar Visa Center",
        text: "The Visa Center handles biometrics, medical and contract steps. It is not the place that attests documents.",
      },
      { label: "How recent", text: "Confirm the age limit with your employer before you order." },
    ],
    steps: [
      APPLY,
      MOFA,
      { step: "Qatar Embassy", detail: "Legalisation of the MOFA-attested certificate." },
      { step: "Send to employer", detail: "Scan first, then the original if asked." },
    ],
    mistakes: [
      "Taking documents to the Qatar Visa Center for attestation.",
      "Skipping MOFA before the embassy.",
      "Letting the certificate grow old while the work permit is pending.",
    ],
    sources: [
      {
        label: "Nepal MOFA: Embassy of Qatar",
        url: "https://mofa.gov.np/category/residential-diplomatic-missions/page/3/",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
    ],
    guides: ["qatar-document-attestation-guide-nepal"],
  },
  {
    country: "kuwait",
    countryName: "Kuwait",
    document: PCC,
    h1: "Nepal police certificate for Kuwait",
    metaTitle: "Nepal Police Certificate for Kuwait",
    description:
      "Nepal police clearance for a Kuwait work or residence visa: Nepal Police, MOFA, then the Kuwait Embassy in Kathmandu. Free check.",
    answer:
      "Get the certificate from Nepal Police, attest it at MOFA, then have the Kuwait Embassy in Kathmandu legalise it.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "Commonly asked for work and residence visas. Your visa checklist decides.",
      },
      { label: "Which embassy", text: "Kuwait has its own embassy in Kathmandu." },
      {
        label: "With your job papers",
        text: "Ask whether the employment contract or visa paper must be shown with the certificate.",
      },
      {
        label: "Medical",
        text: "The medical examination is a separate requirement with its own validity.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Kuwait Embassy, Kathmandu",
        detail: "Legalisation of the MOFA-attested certificate.",
      },
      {
        step: "Submit with the visa file",
        detail: "Together with the medical report and job papers.",
      },
    ],
    mistakes: [
      "Going to the embassy without the supporting job papers it asks for.",
      "Letting the medical report expire while the certificate is being attested.",
      "Different spellings on the certificate and visa paper.",
    ],
    sources: [
      {
        label: "ILO guide for Nepali workers going to Kuwait",
        url: "https://www.ilo.org/media/441531/download",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
    ],
    guides: ["kuwait-document-attestation-guide-nepal"],
  },
  {
    country: "oman",
    countryName: "Oman",
    document: PCC,
    h1: "Nepal police certificate for Oman",
    metaTitle: "Nepal Police Certificate for Oman",
    description:
      "Nepal police clearance for Oman: Nepal Police and MOFA, then the Embassy of Oman in New Delhi where your checklist asks. Free check.",
    answer:
      "Get the certificate from Nepal Police and attest it at MOFA. Oman has no resident embassy in Nepal, so any embassy step goes through New Delhi.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "Not every Oman visa asks for it. Check with your employer first.",
      },
      { label: "Which embassy", text: "The Embassy of Oman in New Delhi is accredited to Nepal." },
      {
        label: "Apostille",
        text: "Oman accepts apostilles from member countries, but Nepal cannot issue one.",
      },
      {
        label: "Before sending originals",
        text: "We confirm what the employer wants and whether the mission will accept the Nepali document.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Confirm the Oman step",
        detail: "Check the employer's written list and the mission's current rule.",
      },
      {
        step: "New Delhi, if required",
        detail: "Courier or representative submission, then return to you.",
      },
    ],
    mistakes: [
      "Sending originals to New Delhi before anyone confirms the stamp is needed.",
      "Assuming an apostille can be obtained in Nepal.",
      "Not allowing time for travel to and from New Delhi.",
    ],
    sources: [
      {
        label: "Nepal MOFA: Nepal and Oman",
        url: "https://mofa.gov.np/content/1646/nepal-oman-relations/",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
    ],
    guides: [],
  },
  {
    country: "bahrain",
    countryName: "Bahrain",
    document: PCC,
    h1: "Nepal police certificate for Bahrain",
    metaTitle: "Nepal Police Certificate for Bahrain",
    description:
      "Nepal police clearance for Bahrain: Nepal Police and MOFA, then the Embassy of Bahrain in New Delhi where your checklist asks. Free check.",
    answer:
      "Get the certificate from Nepal Police and attest it at MOFA. Bahrain's embassy for Nepal is in New Delhi, so any embassy step is filed there.",
    checked: "1 January 2027",
    rules: [
      {
        label: "Who needs it",
        text: "Follow your employer's or sponsor's checklist. It differs by permit type.",
      },
      {
        label: "Which embassy",
        text: "The Embassy of Bahrain in New Delhi is accredited to Nepal.",
      },
      { label: "Apostille", text: "Bahrain is an apostille country, but Nepal cannot issue one." },
      {
        label: "Before sending originals",
        text: "We confirm the current requirement and whether the mission will accept the Nepali document.",
      },
    ],
    steps: [
      APPLY,
      MOFA,
      {
        step: "Confirm the Bahrain step",
        detail: "Check the written requirement before paying for travel or courier.",
      },
      { step: "New Delhi, if required", detail: "Legalisation, then return of the original." },
    ],
    mistakes: [
      "Following a UAE or Qatar checklist for Bahrain.",
      "Looking for a Bahrain embassy in Kathmandu.",
      "Ordering the certificate too early for a New Delhi round trip.",
    ],
    sources: [
      {
        label: "Nepal MOFA: Nepal and Bahrain",
        url: "https://mofa.gov.np/content/1645/nepal-bahrain-relations/",
      },
      { label: "Nepal Police", url: "https://opcr.nepalpolice.gov.np/" },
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
