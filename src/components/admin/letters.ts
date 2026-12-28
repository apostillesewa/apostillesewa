// Printable authority letter and receipt for original documents.
import { REGISTRATION } from "@/lib/company";
import { EMAIL, PHONE_DISPLAY } from "@/lib/contact";
import type { Representative } from "@/lib/representatives.functions";

export type LetterDetails = {
  customer: string;
  passport: string;
  address: string;
  phone: string;
  documents: string;
  offices: string[];
  validUntil: string;
  representative: Representative;
};

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });

/** Blank lines to write on by hand when a detail is not typed in. */
const orBlank = (value: string) => value.trim() || "______________________";

const list = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => `${i + 1}. ${line}`);

/** Opens a new window and prints plain text. Returns false when the browser blocks it. */
function print(title: string, lines: (string | null)[], logo: boolean) {
  const page = window.open("", "_blank");
  if (!page) return false;
  const doc = page.document;
  doc.title = title;
  doc.body.style.cssText = "font:13px/1.6 system-ui,sans-serif;color:#111827;margin:40px";
  const text = doc.createElement("pre");
  text.style.cssText = "font:inherit;white-space:pre-wrap;margin:0";
  text.textContent = lines.filter((line) => line !== null).join("\n");

  if (!logo) {
    doc.body.append(text);
    page.print();
    return true;
  }
  const image = doc.createElement("img");
  image.src = `${window.location.origin}/logo.svg`;
  image.alt = "";
  image.style.cssText = "height:52px;display:block;margin-bottom:12px";
  doc.body.append(image, text);
  image
    .decode()
    .catch(() => {})
    .finally(() => page.print());
  return true;
}

// The letter is from the customer, so it carries no company logo.
export function printAuthorityLetter(d: LetterDetails) {
  const rep = d.representative;
  return print(
    `Authority letter ${d.customer}`,
    [
      `Date: ${day(new Date().toISOString())}`,
      "",
      "To:",
      ...d.offices.map((office) => office),
      "",
      "Subject: Authority letter for submission and collection of documents",
      "",
      "Dear Sir or Madam,",
      "",
      `I, ${orBlank(d.customer)}, holder of passport number ${orBlank(d.passport)}, residing at ${orBlank(d.address)}, am the owner of the following document(s):`,
      "",
      ...list(d.documents),
      "",
      `I authorise ${orBlank(rep.name)} (${rep.idType.trim() || "ID"} number ${orBlank(rep.idNumber)}) to submit these documents on my behalf for attestation or legalisation, to pay the fees, to answer questions about the submission and to collect the documents.`,
      "",
      d.validUntil
        ? `This authority is valid until ${day(d.validUntil)}.`
        : "This authority is valid until the above work is complete.",
      "",
      "Copies of my identification and my representative's identification are attached.",
      "",
      "Yours faithfully,",
      "",
      "",
      "______________________",
      `Document owner: ${orBlank(d.customer)}`,
      d.phone.trim() ? `Phone: ${d.phone.trim()}` : "Phone: ______________________",
      "",
      "",
      "______________________",
      `Signature of representative: ${orBlank(rep.name)}`,
    ],
    false,
  );
}

export function printDocumentReceipt(d: LetterDetails) {
  return print(
    `Documents received ${d.customer}`,
    [
      "Apostille Sewa",
      `Company registration no. ${REGISTRATION}`,
      `${PHONE_DISPLAY} · ${EMAIL}`,
      "",
      "RECEIPT FOR ORIGINAL DOCUMENTS",
      `Date: ${day(new Date().toISOString())}`,
      `Received from: ${orBlank(d.customer)}`,
      d.phone.trim() ? `Phone: ${d.phone.trim()}` : null,
      "",
      "We have received these original documents:",
      "",
      ...list(d.documents),
      "",
      "Please bring this receipt when you collect them.",
      "",
      "",
      "Customer's signature: ______________________",
      "",
      "",
      "Received by (signature and stamp): ______________________",
    ],
    true,
  );
}
