import type { ApostillePage } from "./types";
import { SOURCE, WORKFLOW } from "./shared";

const ROUTE = {
  label: "Which office",
  text: "The Secretary of State, or equivalent office, of the state that issued or notarised the document.",
};
const FEE = {
  label: "Fees",
  text: "State fees differ from state to state. We quote the total on WhatsApp before you pay.",
};
const TRANSLATE = {
  q: "Do you translate the document?",
  a: "We arrange certified translation where the receiving country asks for it. Some countries require a sworn translator, so tell us the country first.",
};
const NON_HAGUE = {
  q: "Is an apostille enough for the UAE or Qatar?",
  a: "No. Those countries need authentication and embassy legalisation instead of an apostille.",
};

type Doc = Pick<
  ApostillePage,
  "slug" | "label" | "h1" | "metaTitle" | "description" | "answer" | "facts" | "mistakes" | "faqs"
>;

const DOCS: Doc[] = [
  {
    slug: "fbi-background-check",
    label: "FBI background check",
    h1: "Apostille for an FBI background check",
    metaTitle: "FBI Background Check Apostille (US Dept. of State)",
    description:
      "How an FBI background check gets an apostille from the US Department of State: fee, mail and walk-in times, and delivery abroad.",
    answer:
      "An FBI Identity History Summary is a federal document. Only the US Department of State in Washington can apostille it. No state office can.",
    facts: [
      {
        label: "Who issues the apostille",
        text: "US Department of State, Office of Authentications",
      },
      { label: "Government fee", text: "20 US dollars for each document" },
      { label: "Time by mail", text: "Published as up to 5 weeks from receipt" },
      {
        label: "Time by walk-in drop-off",
        text: "Published as 7 business days. Our partner can deliver in person in Washington.",
      },
    ],
    mistakes: [
      "Sending the FBI report to a state Secretary of State.",
      "Sending a report that the receiving office will treat as too old by the time the apostille is back.",
      "Leaving the destination country off the request form (DS-4194).",
    ],
    faqs: [
      {
        q: "Do you request the FBI report for me?",
        a: "No. You request your own report from the FBI. We tell you which format to ask for, then handle the apostille.",
      },
      {
        q: "How long does the US Department of State take?",
        a: "It publishes up to 5 weeks by mail and 7 business days for walk-in drop-off. Add delivery time. Times can change.",
      },
      {
        q: "Does it need notarisation first?",
        a: "An FBI report as issued does not normally need notarisation. Do not alter, staple or notarise it before we check it.",
      },
      TRANSLATE,
    ],
  },
  {
    slug: "birth-certificate",
    label: "Birth certificate",
    h1: "US birth certificate apostille",
    metaTitle: "US Birth Certificate Apostille by State",
    description:
      "Apostille for a US birth certificate: certified copy from the issuing state, state apostille, translation and worldwide delivery.",
    answer:
      "A US birth certificate is apostilled by the state where the birth was registered, using a certified copy that the state office can verify.",
    facts: [
      ROUTE,
      {
        label: "What to use",
        text: "A certified copy from the state or local vital records office. A photocopy is not accepted.",
      },
      FEE,
    ],
    mistakes: [
      "Using a hospital keepsake certificate.",
      "Using an old copy whose signature the state can no longer verify.",
      "Notarising a copy instead of ordering a certified one.",
    ],
    faqs: [
      {
        q: "I do not have a certified copy. What now?",
        a: "Order one from the vital records office of the birth state. Rules on who may order differ by state.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
  },
  {
    slug: "marriage-certificate",
    label: "Marriage certificate",
    h1: "US marriage certificate apostille",
    metaTitle: "US Marriage Certificate Apostille by State",
    description:
      "Apostille for a US marriage certificate for a spouse visa or residence permit abroad, with translation and delivery.",
    answer:
      "A US marriage certificate is apostilled by the state where the marriage was recorded. Order a certified copy, not a ceremonial certificate.",
    facts: [
      ROUTE,
      {
        label: "What to use",
        text: "A certified copy from the county clerk or state vital records office.",
      },
      FEE,
    ],
    mistakes: [
      "Sending the decorative certificate from the ceremony.",
      "Sending it to the state where you live now instead of where you married.",
      "Not checking how recent the receiving country wants it to be.",
    ],
    faqs: [
      {
        q: "Is this the right document for a spouse visa?",
        a: "Usually the certified marriage certificate is. Ask the embassy whether it also wants proof that earlier marriages ended.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
  },
  {
    slug: "divorce-decree",
    label: "Divorce decree",
    h1: "US divorce decree apostille",
    metaTitle: "US Divorce Decree Apostille for Remarriage Abroad",
    description:
      "Apostille for a US divorce decree for remarriage, a visa or civil registration abroad.",
    answer:
      "A US divorce decree is a court record. It is normally apostilled by the state where the court sits, using a certified copy from the court clerk.",
    facts: [
      ROUTE,
      {
        label: "What to use",
        text: "A certified copy from the court clerk. Some states need an extra county certification first.",
      },
      FEE,
    ],
    mistakes: [
      "Using a lawyer's copy or a scan.",
      "Sending only a divorce certificate when the foreign office wants the full decree.",
      "Treating a federal court document as a state one. Federal papers go to the US Department of State.",
    ],
    faqs: [
      {
        q: "Decree or certificate?",
        a: "Ask the office that will receive it. A certificate is a short record. A decree is the court's judgment.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
  },
  {
    slug: "power-of-attorney",
    label: "Power of attorney",
    h1: "US power of attorney apostille",
    metaTitle: "US Power of Attorney Apostille for Use Abroad",
    description:
      "Notarisation and state apostille for a power of attorney signed in the US for use abroad.",
    answer:
      "A private power of attorney must first be signed before a US notary. The state that commissioned the notary then apostilles it.",
    facts: [
      ROUTE,
      {
        label: "Before the apostille",
        text: "Signature before a notary, with a complete notarial certificate. Some states also need county certification.",
      },
      FEE,
    ],
    mistakes: [
      "Signing before you reach the notary.",
      "A notarial certificate that is missing wording, the date or the seal.",
      "Using wording the foreign office will not accept. Ask them for their draft first.",
    ],
    faqs: [
      {
        q: "Do I need notarisation before the apostille?",
        a: "Yes, for a private document such as a power of attorney.",
      },
      {
        q: "Can I do this if I am outside the US?",
        a: "A US apostille is for US documents. If you are abroad, ask us. A notarisation at a US embassy or a local route may fit better.",
      },
      NON_HAGUE,
    ],
  },
  {
    slug: "degree",
    label: "Degrees and transcripts",
    h1: "US degree and transcript apostille",
    metaTitle: "US Degree and Transcript Apostille",
    description:
      "Apostille for a US degree or transcript: registrar certification or notarisation, state apostille and delivery abroad.",
    answer:
      "A university document usually needs a registrar's certification or a notarisation before the state can apostille it. The university's state issues the apostille.",
    facts: [
      ROUTE,
      {
        label: "Before the apostille",
        text: "A certified or notarised copy in the form that state accepts.",
      },
      FEE,
    ],
    mistakes: [
      "Sending the original diploma without asking whether a certified copy is enough.",
      "Notarising in one state and applying in another.",
      "Forgetting that some countries also want degree verification.",
    ],
    faqs: [
      {
        q: "Does my original diploma have to be posted?",
        a: "Often a certified copy or a new transcript from the registrar is enough. We check before you post anything.",
      },
      TRANSLATE,
      NON_HAGUE,
    ],
  },
];

export const US_DOCUMENT_PAGES: ApostillePage[] = DOCS.map((d) => ({
  ...d,
  region: "us",
  kind: "document",
  steps: WORKFLOW("US"),
  sources: [SOURCE.dos, SOURCE.hcch],
}));
