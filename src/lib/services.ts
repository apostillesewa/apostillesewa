// Content for /services/{slug}. Do not add fees or timelines that the desk has not confirmed.

export type ServiceContent = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  description: string;
  intro: string;
  documents: string[];
  /** Papers handled, with who issues each one */
  papers?: { name: string; from: string }[];
  steps: string[];
  pitfalls: string[];
  note?: string;
  /** Official pages the content was checked against */
  sources?: { label: string; url: string }[];
  /** Shows the separate rate for files sent in bulk */
  bulkRate?: boolean;
  related: { label: string; to: string }[];
  /** WhatsApp button text and prefilled message, for partner pages. */
  cta?: { label: string; message: string };
};

const MOFA = { label: "MOFA attestation", to: "/services/mofa-attestation" };
const EMB = { label: "Embassy legalization", to: "/services/embassy-legalization" };
const PCC = { label: "PCC authentication", to: "/services/pcc-authentication" };
const UAE = { label: "UAE document attestation", to: "/destinations/uae" };
const MARRY = { label: "Need to get married first?", to: "/services/court-marriage-nepal" };

export const SERVICES: ServiceContent[] = [
  {
    slug: "mofa-attestation",
    title: "MOFA Attestation",
    h1: "MOFA attestation in Nepal",
    metaTitle: "MOFA Attestation in Nepal",
    description:
      "Ministry of Foreign Affairs attestation in Kathmandu for degrees, certificates, PCC and business documents. Free document check on WhatsApp.",
    intro:
      "Most Nepali documents need attestation by the Ministry of Foreign Affairs before a foreign embassy or authority will look at them.",
    documents: [
      "Academic certificates and transcripts",
      "Birth, marriage and relationship certificates",
      "Police Clearance Certificate",
      "Powers of attorney and company documents",
    ],
    steps: [
      "Send a photo for a free check.",
      "Complete any notary, board or Ministry of Education verification.",
      "Police clearance: apply online. Other documents: apply online, then visit the Consular Services Department on your appointment date.",
      "Receive a scan, then the originals.",
    ],
    pitfalls: [
      "Going to MOFA before the source authority has verified the document.",
      "Names or dates that do not match the passport.",
    ],
    related: [
      { label: "Birth certificates", to: "/documents/birth-certificate" },
      {
        label: "Marriage and divorce certificates",
        to: "/documents/marriage-and-divorce-certificate",
      },
      {
        label: "How to apply and book a MOFA appointment",
        to: "/blog/how-to-attest-documents-nepal-mofa-consular-online",
      },
      EMB,
      PCC,
      UAE,
      MARRY,
    ],
  },
  {
    slug: "embassy-legalization",
    title: "Embassy Legalization",
    h1: "Embassy legalization from Nepal",
    metaTitle: "Embassy Legalization from Nepal",
    description:
      "Embassy attestation and legalization for Nepali documents, filed in Kathmandu or New Delhi depending on the country.",
    intro:
      "After MOFA, many countries require their own embassy or consulate to legalize the document. Some file in Kathmandu, some in New Delhi, and some do not legalize at all.",
    documents: [
      "MOFA-attested originals",
      "Passport copy",
      "Translation where the mission asks for it",
      "Purpose of use, such as a visa or admission letter",
    ],
    steps: [
      "Tell us the country and visa type.",
      "We confirm where the file is submitted and what it must contain.",
      "Prepare MOFA attestation and translation.",
      "Submit, track and return the documents.",
    ],
    pitfalls: [
      "Assuming every country files in Kathmandu.",
      "Germany no longer legalizes Nepali documents.",
    ],
    related: [ MARRY,MOFA, { label: "All destinations", to: "/destinations" }],
  },
  {
    slug: "police-clearance-gulf-employers",
    title: "Gulf Employers: Police Clearance",
    h1: "Police clearance and attestation for Gulf employers",
    metaTitle: "Police Clearance for Gulf Employers",
    description:
      "Nepal police clearance and attestation for Nepali staff of Gulf companies, including staff already abroad. Batch handling and corporate rates.",
    intro:
      "For HR teams and recruiters in the Gulf: we arrange Nepal police certificates and their attestation for your Nepali employees and candidates, without HR chasing each office. Many can be handled without the employee flying home.",
    documents: [
      "Company name, trade licence copy and a contact person",
      "List of employees with nationality and current location",
      "For each person: passport copy, citizenship certificate and photograph",
      "Signed authorisation from each employee",
      "Destination country, visa type and the authority that will receive the certificate",
      "Delivery address for originals",
    ],
    steps: [
      "Send the company details and the number of employees.",
      "We confirm which certificate and stamps the receiving country asks for.",
      "You get a written, itemised quote and a timeline before any work starts.",
      "Each employee's details are checked against the passport.",
      "Nepal Police certificate, MOFA attestation, then the destination's embassy step where needed.",
      "One status list for the batch, scans first, then originals by courier.",
    ],
    pitfalls: [
      "Confusing the Nepal police certificate with a UAE Good Conduct Certificate, which covers time spent in the UAE.",
      "Sending a batch with names or passport numbers that do not match.",
      "Promising a joining date before the embassy step is confirmed.",
    ],
    note: "This service covers Nepali documents. For employees of other nationalities, ask first: we confirm case by case. Processing times depend on Nepal Police, MOFA, embassies and couriers.",
    bulkRate: true,
    cta: {
      label: "Ask for a corporate quote",
      message:
        "Hi Apostille Sewa, we are a Gulf company and need police clearance for employees. Company: ___ Number of employees: ___ Nationalities: ___ Destination country: ___",
    },
    related: [
      { label: "Police certificate for UAE", to: "/destinations/uae/police-clearance-certificate" },
      { label: "Police certificate for Saudi Arabia", to: "/destinations/saudi-arabia/police-clearance-certificate" },
      { label: "Police certificate for Qatar", to: "/destinations/qatar/police-clearance-certificate" },
      { label: "Police certificate for Kuwait", to: "/destinations/kuwait/police-clearance-certificate" },
      { label: "Police certificate for Oman", to: "/destinations/oman/police-clearance-certificate" },
      { label: "Police certificate for Bahrain", to: "/destinations/bahrain/police-clearance-certificate" },
    ],
  },
  {
    slug: "pcc-authentication",
    title: "PCC Authentication",
    h1: "Police clearance (PCC) attestation in Nepal",
    metaTitle: "PCC Attestation and Legalization in Nepal",
    description:
      "Get your Nepal Police Clearance Certificate attested at MOFA and legalized for visa use, also while you are abroad.",
    intro:
      "A Police Clearance Certificate is usually valid for a limited time, so the order of steps matters.",
    documents: [
      "Original PCC from Nepal Police",
      "Citizenship copy",
      "Passport copy",
      "Authorization letter if someone applies for you",
    ],
    steps: [
      "Check the PCC details against your passport.",
      "MOFA attestation.",
      "Embassy legalization where the destination needs it.",
      "Scan and courier.",
    ],
    pitfalls: ["Letting the PCC expire while waiting for an embassy appointment."],
    related: [
      { label: "Police clearance for Europe", to: "/documents/police-clearance-certificate" },
      MOFA,
      EMB,
      UAE,
      { label: "For Gulf employers", to: "/services/police-clearance-gulf-employers" },
    ],
  },
  {
    slug: "document-verification",
    title: "Document Verification",
    h1: "Free document check before you file",
    metaTitle: "Free Document Check Before Attestation",
    description:
      "Send a photo of your document on WhatsApp. We check names, stamps and the required chain before you pay for attestation.",
    intro: "A pre-filing check of your document, not an official verification by any authority.",
    documents: [
      "A clear photo of each document, front and back",
      "Your destination country and visa type",
    ],
    steps: [
      "Send the photos on WhatsApp.",
      "We check names, dates, stamps and translation needs.",
      "You get the list of steps for your case.",
    ],
    pitfalls: ["Cropped or blurred photos that hide stamps."],
    related: [MOFA, EMB],
  },
  {
    slug: "mea-apostille-india",
    title: "MEA Apostille (Indian Documents)",
    h1: "Indian documents for Nepali students: MEA apostille or attestation",
    metaTitle: "MEA Apostille for Nepali Students Who Studied in India",
    description:
      "Studied in India? Whether you need an MEA apostille or normal attestation depends on the country where you will use the document.",
    intro:
      "India issues an apostille for use in Apostille Convention countries. Nepal is not one of them, so an apostilled Indian document is not automatically accepted in Nepal.",
    documents: [
      "Original Indian degree, mark sheets or certificates",
      "Passport copy",
      "The country and institution that asked for the document",
    ],
    steps: [
      "Tell us where the document will be used.",
      "For an Apostille Convention country: state or HRD attestation, then MEA apostille.",
      "For other countries: normal attestation and the destination mission.",
      "For use in Nepal: we check the current requirement, including UGC equivalence.",
    ],
    pitfalls: ["Paying for an apostille when the destination needs normal attestation."],
    note: "Source: India's Ministry of External Affairs, mea.gov.in/apostille-menu.htm",
    related: [{ label: "Degree equivalence", to: "/services/degree-equivalence" }, MOFA, EMB],
  },
  {
    slug: "attestation-from-abroad",
    title: "Attestation From Abroad",
    h1: "Attest your Nepali documents while you are abroad",
    metaTitle: "Attest Nepali Documents From Abroad",
    description:
      "Living in the Gulf, Europe or elsewhere? A representative in Nepal can handle attestation and courier the documents to you.",
    intro:
      "You do not always need to travel. What a representative may do depends on the document and the office.",
    documents: [
      "Scans of the documents and passport",
      "Signed authorization letter or power of attorney, as the office requires",
      "Courier address",
    ],
    steps: [
      "Free check by WhatsApp.",
      "We tell you which authority letter is needed.",
      "You courier originals or a relative hands them over.",
      "We file, send scans and courier the originals.",
    ],
    pitfalls: ["Sending originals before confirming that a representative is accepted."],
    related: [
      {
        label: "Power of attorney and affidavits",
        to: "/documents/power-of-attorney-and-affidavit",
      },
      { label: "Documents and records (NRN Desk)", to: "/nrn-desk/documents-records" },
      MOFA,
      UAE,
    ],
  },
  {
    slug: "neb-certificate",
    title: "NEB Certificate",
    h1: "NEB certificate application help",
    metaTitle: "NEB Certificate Application Help",
    description:
      "Help with Grade 10 and 12 certificates from the National Examinations Board, including for use abroad.",
    intro:
      "Foreign employers and universities often ask for the board certificate, not only the mark sheet.",
    documents: [
      "Mark sheets and symbol number",
      "Citizenship or passport copy",
      "Authorization letter if someone applies for you",
    ],
    steps: [
      "Tell us the certificate and exam year.",
      "We confirm the application route and whether you must appear.",
      "Apply, then verify and attest if needed.",
    ],
    pitfalls: ["Name spelling that differs from the passport."],
    related: [{ label: "University certificates", to: "/services/university-certificate" }, MOFA],
  },
  {
    slug: "university-certificate",
    title: "University Certificate",
    h1: "TU, KU and university certificate help",
    metaTitle: "TU Graduation Certificate Application Help",
    description:
      "Transcripts and graduation certificates from Tribhuvan, Kathmandu and other Nepali universities, including from abroad.",
    intro: "Each university has its own forms and rules on who may apply for you.",
    documents: [
      "Transcript or mark sheets",
      "Registration number",
      "Citizenship or passport copy",
      "Authorization letter if required",
    ],
    steps: [
      "Tell us the university and programme.",
      "We confirm the documents and whether a representative is accepted.",
      "Apply, then attest for your destination.",
    ],
    pitfalls: ["Ordering only a transcript when the employer asked for the degree certificate."],
    related: [
      { label: "Degrees for Europe", to: "/documents/education-certificates" },
      { label: "WES and Canada ECA", to: "/services/wes-canada-eca" },
      { label: "NEB certificate", to: "/services/neb-certificate" },
      MOFA,
    ],
  },
  {
    slug: "degree-equivalence",
    title: "Degree Equivalence",
    h1: "Foreign degree equivalence in Nepal (UGC)",
    metaTitle: "Degree Equivalence Through UGC Nepal",
    description:
      "Help preparing a foreign degree equivalence application to the University Grants Commission.",
    intro:
      "New applications for foreign degree equivalence go to the University Grants Commission. School-level certificates go to the Curriculum Development Centre.",
    documents: [
      "Degree certificate and transcripts",
      "Passport copy",
      "Attestations the current UGC checklist asks for",
    ],
    steps: [
      "Check the current UGC checklist.",
      "Prepare and attest documents.",
      "Apply on the UGC portal. The decision is UGC's.",
    ],
    pitfalls: ["Following an old Tribhuvan University process."],
    note: "Portal: ugcequivalence.edu.np",
    related: [{ label: "Indian documents", to: "/services/mea-apostille-india" }, MOFA],
  },
  {
    slug: "commercial-document-legalization",
    title: "Commercial Documents",
    h1: "Commercial document legalization in Nepal",
    metaTitle: "Commercial Document Attestation in Nepal",
    description:
      "Attestation and legalization of invoices, certificates of origin, board resolutions, powers of attorney and tender documents.",
    intro: "For companies that need Nepali business documents accepted abroad.",
    documents: [
      "Company registration and PAN/VAT",
      "Board resolution or authorization",
      "The invoice, certificate or contract",
      "Destination country requirement",
    ],
    papers: [
      { name: "Company registration certificate", from: "Office of Company Registrar" },
      { name: "Memorandum and Articles of Association", from: "Office of Company Registrar" },
      { name: "PAN or VAT certificate and tax clearance", from: "Inland Revenue Department" },
      { name: "Audit report", from: "Your registered auditor" },
      {
        name: "Certificate of origin",
        from: "A recognised chamber, such as FNCCI or Nepal Chamber of Commerce",
      },
      { name: "Commercial invoice and contracts", from: "Your company, then a chamber if asked" },
      {
        name: "Board resolution, authorisation letter and power of attorney",
        from: "Your company, notarised where asked",
      },
      { name: "Tender documents", from: "Your company and the offices named in the tender" },
    ],
    steps: [
      "Send scans and the destination.",
      "We map the chain: notary, chamber or ministry, MOFA, embassy.",
      "File and return.",
    ],
    pitfalls: [
      "UAE commercial invoices and certificates of origin use a separate electronic system (eDAS 2.0).",
    ],
    bulkRate: true,
    cta: {
      label: "Ask for a company quote",
      message:
        "Hi Apostille Sewa, we are a company. Destination: ___ Documents: ___ Number of files: ___",
    },
    related: [
      { label: "Company registration and accounting", to: "/company-registration-accounting" },
      { label: "Foreign companies in Nepal", to: "/services/foreign-company-setup" },
      { label: "Company papers for Europe", to: "/documents/commercial-documents" },
      {
        label: "Corporate legalization guide",
        to: "/blog/corporate-commercial-document-legalization-nepal",
      },
      EMB,
      UAE,
    ],
  },
  {
    slug: "foreign-company-setup",
    title: "Foreign Companies in Nepal",
    h1: "Set up a foreign company in Nepal: documents and filing",
    metaTitle: "Foreign Company Registration in Nepal",
    description:
      "Parent company papers, board decision, power of attorney, investment approval, registration and accounting for foreign companies entering Nepal.",
    intro:
      "For a company abroad that wants to invest in Nepal, or open a branch or liaison office here. We check your papers, translate where needed and handle the filing, then the accounting with our partner, Arthik Advisor.",
    documents: [
      "Which you want: a Nepal company, a branch office or a liaison office",
      "Your home country and business activity",
      "Planned investment amount, if you are investing",
      "Scans of your company papers, if you have them",
    ],
    papers: [
      {
        name: "To invest: certificate of incorporation, memorandum and articles (notarised copy)",
        from: "Your company registry and a notary",
      },
      {
        name: "To invest: board decision to invest in Nepal, shareholders up to the final owners, and company profile",
        from: "Your company",
      },
      {
        name: "To invest: project proposal, authorisation letter for your representative, and joint venture agreement if there is more than one investor",
        from: "Your company and partners",
      },
      {
        name: "Branch or liaison office: incorporation papers with a Nepali translation, certified under your home country's law",
        from: "Your company registry",
      },
      {
        name: "Branch or liaison office: details of directors and officers, a signed declaration and a power of attorney naming your representative, with a person resident in Nepal to receive legal notices",
        from: "Your company",
      },
      {
        name: "Branch or liaison office: permission to do business in Nepal",
        from: "The Nepali authority for your sector",
      },
    ],
    steps: [
      "Send us your plan. We tell you which route fits and whether your sector is open.",
      "We list the papers, check your drafts and translate what needs Nepali.",
      "For an investment: approval from the Department of Industry, or the Investment Board for very large projects, then registration at the Company Registrar.",
      "For a branch or liaison office: registration at the Company Registrar.",
      "After that: PAN or VAT, bank account, Nepal Rastra Bank recording of the money, and any industry licence.",
      "Bookkeeping, audit and tax filing with our accounting partner.",
    ],
    pitfalls: [
      "The general minimum investment is NPR 2 crore (20 million) for each foreign investor. IT businesses on the automatic route have no minimum.",
      "Some sectors are closed to foreign investors.",
      "A liaison office cannot earn income in Nepal.",
      "Nepal is not an apostille country. Ask which certification your papers need before paying for stamps: the official investment checklist asks for notarised copies.",
    ],
    note: "Checked on 29 December 2026. Rules change, and the office handling your file may ask for more. This is general information, not legal advice.",
    sources: [
      {
        label: "Department of Industry: foreign investment guide",
        url: "https://doind.gov.np/uploads/notices/Notices-20240828191948234.pdf",
      },
      {
        label: "Companies Act 2063, sections 154 to 157 (unofficial English translation)",
        url: "https://tamanggovinda.com.np/files/cap3/english/Companies_Act_2063_English.pdf",
      },
    ],
    related: [
      { label: "Company registration and accounting", to: "/company-registration-accounting" },
      { label: "Commercial documents", to: "/services/commercial-document-legalization" },
      { label: "Translation", to: "/services/translation" },
    ],
    cta: {
      label: "Ask about setting up in Nepal",
      message:
        "Hi Apostille Sewa, our company wants to set up in Nepal. Home country: ___ Business: ___ Company, branch or liaison office: ___",
    },
  },
  {
    slug: "wes-canada-eca",
    title: "WES / Canada ECA Support",
    h1: "WES and Canada ECA document support",
    metaTitle: "WES Canada ECA Documents From Nepal",
    description:
      "Help collecting and sending academic documents for WES and other Canada ECA applications from Nepal.",
    intro:
      "We help with the Nepal-side documents. The assessment is done by WES or the organization you choose.",
    documents: [
      "WES reference number and required-documents list",
      "Degree and transcripts",
      "Passport copy",
    ],
    steps: [
      "Share your required-documents list.",
      "Request transcripts from your institution.",
      "The institution sends them in the way WES requires.",
      "Track until WES marks them received.",
    ],
    pitfalls: ["Sending documents yourself when WES requires them from the institution."],
    related: [{ label: "University certificates", to: "/services/university-certificate" }, MOFA],
  },
  {
    slug: "vfs-attestation-support",
    title: "VFS Submission Support",
    h1: "VFS document submission support",
    metaTitle: "VFS Attestation Support in Nepal",
    description:
      "Preparation for document services handled through VFS, such as UAE attestation and Italy's Declaration of Value.",
    intro:
      "Apostille Sewa is not VFS Global and is not affiliated with it. We prepare your documents and guide the submission.",
    documents: [
      "Original documents",
      "MOFA attestation where required",
      "Passport copy",
      "Application or appointment confirmation",
    ],
    steps: [
      "Free check.",
      "Verification and MOFA attestation.",
      "Online application or appointment.",
      "Submission and return.",
    ],
    pitfalls: ["Booking an appointment before the documents are attested."],
    related: [UAE, { label: "Italy", to: "/destinations/italy" }, MOFA],
  },
  {
    slug: "health-professional-documents",
    title: "Health Professional Documents",
    h1: "Nursing and health professional documents for abroad",
    metaTitle: "Nursing Council Verification Letter Nepal",
    description:
      "Nursing Council verification letters, Medical Council good standing and transcripts for health professionals going abroad.",
    intro: "Foreign regulators usually want proof directly from your council and college.",
    documents: [
      "Council registration certificate",
      "Academic certificates and transcripts",
      "Passport copy",
      "The destination regulator's checklist",
    ],
    steps: [
      "Share the regulator's checklist.",
      "Request the council letter and transcripts.",
      "Attest where required.",
      "Send as the regulator instructs.",
    ],
    pitfalls: ["Letting a time-limited good standing letter expire."],
    note: "Nursing Council verification requirements: nnc.org.np/page/verification",
    related: [
      { label: "University certificates", to: "/services/university-certificate" },
      MOFA,
      UAE,
    ],
  },
  {
    slug: "manpower-agencies",
    title: "For Manpower Agencies",
    h1: "Document attestation for recruitment agencies",
    metaTitle: "Attestation for Manpower Agencies in Nepal",
    description:
      "Batch document checking and attestation support for Nepali recruitment agencies sending workers to the Gulf and Europe.",
    intro:
      "Send your workers' documents as one batch. We check each file first, so problems show up before the visa stage.",
    documents: [
      "A list of workers, destination and job title",
      "Clear scans of each document and passport",
      "Each worker's consent to share their documents",
      "Your visa or submission deadline",
    ],
    steps: [
      "Send the batch list on WhatsApp.",
      "We check every file and list what is missing.",
      "You get a written quote before handing over originals.",
      "We file, report status for the batch and return documents against a signed list.",
    ],
    pitfalls: [
      "Name or date mismatches found only at the embassy.",
      "Police clearances that expire before the visa is filed.",
    ],
    bulkRate: true,
    related: [PCC, UAE, MOFA],
    cta: {
      label: "Send your batch list",
      message:
        "Hi Apostille Sewa, we are a recruitment agency. Destination: ___ Number of workers: ___ Documents: ___",
    },
  },
  {
    slug: "education-consultancies",
    title: "For Education Consultancies",
    h1: "Document support for education consultancies",
    metaTitle: "Document Support for Education Consultancies",
    description:
      "Attestation, legalization and checklist support for consultancy students applying abroad from Nepal.",
    intro:
      "Check student files before embassy and university deadlines, with one checklist for each destination.",
    documents: [
      "Destination, university and intake date",
      "Academic certificates and transcripts",
      "Passport copies",
      "Each student's consent to share their documents",
    ],
    steps: [
      "Tell us your destinations and intake.",
      "We check each student file and list the steps.",
      "You get a written quote before originals are handed over.",
      "We file and report status for each student.",
    ],
    pitfalls: [
      "Starting attestation after the visa appointment is booked.",
      "Assuming two countries accept the same chain.",
    ],
    bulkRate: true,
    related: [
      { label: "University certificates", to: "/services/university-certificate" },
      { label: "WES and Canada ECA", to: "/services/wes-canada-eca" },
      MOFA,
    ],
    cta: {
      label: "Book a partner call",
      message:
        "Hi Apostille Sewa, we are an education consultancy and would like a partner call. Destinations: ___ Intake: ___",
    },
  },
  {
    slug: "translation",
    title: "Translation for Visa Documents",
    h1: "Translation of documents for visa use",
    metaTitle: "Visa Document Translation in Nepal",
    description:
      "Find out whether your destination needs a certified, sworn or notarized translation before you pay for one.",
    intro:
      "Some authorities ask for a translation, and the accepted kind of translator differs. We confirm this first.",
    documents: [
      "A photo of each document",
      "Destination country and visa type",
      "The authority's checklist, if you have one",
    ],
    steps: [
      "Free check by WhatsApp.",
      "We confirm the language and type of translation required.",
      "Translate, then notarize or attest in the required order.",
    ],
    pitfalls: [
      "Translating before attestation when the authority wants the stamps translated too.",
      "Using a translator the destination does not accept.",
    ],
    related: [
      { label: "Birth certificates", to: "/documents/birth-certificate" },
      {
        label: "Certified vs sworn translation",
        to: "/blog/certified-vs-sworn-translation-nepal-visa-guide",
      },
      MOFA,
      EMB,
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
