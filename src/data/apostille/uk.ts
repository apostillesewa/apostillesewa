import type { ApostillePage } from "./types";
import { SOURCE, WORKFLOW } from "./shared";

const PAPER_FEE = {
  label: "Government fee, paper apostille",
  text: "45 pounds for each document, plus courier or postage",
};
const PAPER_TIME = {
  label: "Government time, paper",
  text: "Usually up to 25 working days, plus courier time",
};
const NO_E = {
  label: "e-Apostille",
  text: "Not available for this document. It needs a paper apostille.",
};
const E_OK = {
  label: "e-Apostille",
  text: "35 pounds and up to 2 working days, if a UK solicitor or notary signs the PDF electronically and the receiving office accepts it.",
};
const TRANSLATE = {
  q: "Do you translate the document?",
  a: "We arrange certified translation where the receiving country asks for it. Some countries require a sworn translator, so tell us the country first.",
};
const NON_HAGUE = {
  q: "Is an apostille enough for the UAE or Qatar?",
  a: "No. After the FCDO apostille the document also needs that country's embassy stamp.",
};

type Doc = Pick<
  ApostillePage,
  "slug" | "label" | "h1" | "metaTitle" | "description" | "answer" | "facts" | "mistakes" | "faqs"
> & { sources?: ApostillePage["sources"] };

const DOCS: Doc[] = [
  {
    slug: "acro-police-certificate",
    label: "ACRO police certificate",
    h1: "ACRO police certificate apostille",
    metaTitle: "ACRO Police Certificate Apostille (UK FCDO)",
    description:
      "FCDO apostille for an ACRO police certificate: paper route, fee, time, translation and delivery abroad.",
    answer:
      "An ACRO police certificate can be legalised by the FCDO on paper. It cannot have an e-Apostille, and ACRO does not offer an apostille itself.",
    facts: [PAPER_FEE, PAPER_TIME, NO_E],
    mistakes: [
      "Uploading a scan for an e-Apostille.",
      "Ordering the certificate so early that it is too old when you use it.",
      "Not asking whether the receiving country accepts an ACRO certificate at all.",
    ],
    faqs: [
      {
        q: "Do I need solicitor certification first?",
        a: "GOV.UK sets separate requirements for police certificates. We check the current requirement for your certificate before it is sent.",
      },
      {
        q: "Can you apply to ACRO for me?",
        a: "You apply to ACRO in your own name. We can tell you what is needed, then handle the apostille.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
    sources: [SOURCE.govuk, SOURCE.eligible, SOURCE.acro],
  },
  {
    slug: "birth-certificate",
    label: "Birth certificate (GRO)",
    h1: "UK birth certificate apostille",
    metaTitle: "UK Birth Certificate Apostille (GRO, FCDO)",
    description:
      "FCDO apostille for a UK birth certificate: paper route, fee, time, translation and delivery.",
    answer:
      "A UK birth certificate from the General Register Office or a registrar is a public document, so the FCDO can apostille it without a solicitor. It needs the paper route.",
    facts: [PAPER_FEE, PAPER_TIME, NO_E],
    mistakes: [
      "Sending a photocopy, or a solicitor's copy of the certificate.",
      "Asking for an e-Apostille.",
      "Using a damaged certificate. Order a new one first.",
    ],
    faqs: [
      {
        q: "Do I need a solicitor or notary before the FCDO?",
        a: "Not normally for a genuine certificate from a register office or the GRO.",
      },
      {
        q: "I have lost my certificate.",
        a: "A new certificate can be ordered from the GRO or the local register office. Ask us about the route.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
    sources: [SOURCE.govuk, SOURCE.eligible],
  },
  {
    slug: "marriage-certificate",
    label: "Marriage certificate (GRO)",
    h1: "UK marriage certificate apostille",
    metaTitle: "UK Marriage Certificate Apostille (GRO, FCDO)",
    description:
      "FCDO apostille for a UK marriage certificate for spouse visas and registration abroad.",
    answer:
      "A UK marriage certificate can be apostilled by the FCDO without a solicitor if it is a genuine register office or GRO certificate. It needs the paper route.",
    facts: [PAPER_FEE, PAPER_TIME, NO_E],
    mistakes: [
      "Sending a church keepsake or a photocopy.",
      "Asking for an e-Apostille.",
      "Not checking how recent the receiving country wants it to be.",
    ],
    faqs: [
      { q: "Do I need a solicitor first?", a: "Not normally for a genuine official certificate." },
      TRANSLATE,
      NON_HAGUE,
    ],
    sources: [SOURCE.govuk, SOURCE.eligible],
  },
  {
    slug: "degree",
    label: "Degrees and transcripts",
    h1: "UK degree apostille with solicitor certification",
    metaTitle: "UK Degree Apostille: Solicitor Certification + FCDO",
    description:
      "UK degree apostille: solicitor or notary certification, FCDO paper or e-Apostille, translation and delivery.",
    answer:
      "A qualification certificate must first be certified by a UK solicitor or notary. Then the FCDO can apostille it.",
    facts: [
      { label: "Before the apostille", text: "Certification by a UK solicitor or notary" },
      PAPER_FEE,
      PAPER_TIME,
      E_OK,
    ],
    mistakes: [
      "Sending the degree to the FCDO without certification.",
      "Choosing an e-Apostille when the receiving office wants paper.",
      "Forgetting that the employer may also ask for verification with the university.",
    ],
    faqs: [
      {
        q: "Do I need notarisation before the FCDO?",
        a: "You need certification by a UK solicitor or notary. Some countries insist on a notary, so tell us where it is going.",
      },
      {
        q: "Do I have to post my original degree?",
        a: "It depends on whether a certified copy is accepted. We check before you post it.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
    sources: [SOURCE.govuk],
  },
  {
    slug: "power-of-attorney",
    label: "Power of attorney",
    h1: "UK power of attorney apostille",
    metaTitle: "UK Power of Attorney Apostille for Use Abroad",
    description:
      "Notary or solicitor certification and FCDO apostille for a power of attorney signed in the UK.",
    answer:
      "A power of attorney must first be certified by a UK notary or solicitor. The FCDO then apostilles that signature.",
    facts: [
      {
        label: "Before the apostille",
        text: "Signing before, or certification by, a UK notary or solicitor",
      },
      PAPER_FEE,
      PAPER_TIME,
      E_OK,
    ],
    mistakes: [
      "Signing before the appointment.",
      "Using a solicitor where the receiving country insists on a notary.",
      "Using wording the foreign office will not accept. Ask for their draft first.",
    ],
    faqs: [
      {
        q: "Do I need notarisation before the FCDO?",
        a: "Yes, a notary or solicitor must certify it first. Ask the receiving office which of the two it accepts.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
    sources: [SOURCE.govuk],
  },
];

export const UK_DOCUMENT_PAGES: ApostillePage[] = DOCS.map((d) => ({
  sources: [SOURCE.govuk],
  ...d,
  region: "uk",
  kind: "document",
  steps: WORKFLOW("UK"),
}));
