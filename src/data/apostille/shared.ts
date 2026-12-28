// Wording and sources used by both the US and UK pages.
import type { Source, Step } from "./types";

export const CHECKED = "28 December 2026";

/** The three-step workflow shown on every US and UK page. */
export const WORKFLOW = (desk: string): Step[] => [
  {
    step: "Send a photo on WhatsApp",
    detail:
      "Free pre-check. We look at the document and the country it is going to, so the wrong paper is not posted.",
  },
  {
    step: `Post your original to our ${desk} partner`,
    detail:
      "We send the address on WhatsApp after the check. Where the office accepts a copy or an electronic file, we tell you and nothing needs posting.",
  },
  {
    step: "We certify, legalise, translate and deliver",
    detail:
      "Certification if needed, apostille or embassy legalisation, certified translation if needed, then tracked DHL or FedEx delivery worldwide.",
  },
];

export const WHO_WE_ARE =
  "Apostille Sewa is a private service based in Nepal, working with trusted local partners in the United States and the United Kingdom. We are not a government office or a law firm. Government offices decide whether to issue an apostille, and the receiving office decides whether to accept it.";

export const SOURCE = {
  dos: {
    label: "US Department of State: authentication services",
    url: "https://travel.state.gov/content/travel/en/replace-certify-docs/authenticate-your-document/requesting-authentication-services.html",
  },
  uaeUs: {
    label: "UAE Embassy in Washington: legalisation of documents",
    url: "https://www.uae-embassy.org/services-resources/legalization-documents",
  },
  uaeUk: {
    label: "UAE Embassy in London: attestation information",
    url: "https://www.mofa.gov.ae/en/missions/london/services/attestation-information",
  },
  govuk: {
    label: "GOV.UK: get a document legalised",
    url: "https://www.gov.uk/get-document-legalised",
  },
  eligible: {
    label: "GOV.UK: documents excluded from e-Apostille",
    url: "https://www.get-document-legalised.service.gov.uk/eligibility/check-documents-are-eligible",
  },
  abroad: {
    label: "GOV.UK: legalising documents for non-apostille countries",
    url: "https://www.gov.uk/guidance/documents-for-british-people-abroad",
  },
  qatar: {
    label: "British Embassy Doha: legalising UK documents for Qatar",
    url: "https://assets.publishing.service.gov.uk/media/5f4abe6a8fa8f57fb79b7cd0/Legalisation_of_UK_Documents_for_use_in_Qatar.pdf",
  },
  uaeGovuk: {
    label: "GOV.UK: documentary services in the UAE",
    url: "https://www.gov.uk/guidance/notarial-and-documentary-services-guide-for-the-united-arab-emirates",
  },
  hcch: {
    label: "HCCH: apostille convention status table",
    url: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
  },
  acro: {
    label: "ACRO: police certificates",
    url: "https://www.acro.police.uk/s/acro-services/police-certificates",
  },
  ca: {
    label: "California Secretary of State: request an apostille",
    url: "https://www.sos.ca.gov/notary/request-apostille",
  },
  tx: {
    label: "Texas Secretary of State: request an apostille",
    url: "https://www.sos.texas.gov/notary-and-apostille/request-an-apostille",
  },
  ny: {
    label: "New York Department of State: apostille",
    url: "https://dos.ny.gov/apostille-certificate-authentication",
  },
  fl: {
    label: "Florida Department of State: apostilles",
    url: "https://dos.fl.gov/sunbiz/other-services/apostille-notarial-certification/",
  },
} satisfies Record<string, Source>;
