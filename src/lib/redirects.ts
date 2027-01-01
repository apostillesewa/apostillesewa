// Permanent (301) redirects for overlapping articles. Delete a line to restore the old page.
export const BLOG_REDIRECTS: Record<string, string> = {
  "pcc-legalization-lithuania-nepal-denmark-route":
    "lithuania-pcc-legalization-nepal-new-delhi-route",
  "bulgaria-work-visa-nepal-apostille-attestation-guide":
    "pcc-slc-legalization-bulgarian-embassy-delhi-nepal",
  "portugal-aima-trc-document-legalization-nepal": "portugal-pcc-legalization-nepal-aima-vfs-guide",
  "croatia-document-legalization-delhi-embassy-nep":
    "moving-nepal-to-croatia-pcc-degree-legalization-guide",
  "moving-eu-country-to-slovenia-pcc-passport-legalization-nepal":
    "slovenia-apostille-pcc-trc-legalization-nepal",
  // Old addresses Search Console reports as "Not found". A leading "/" means a non-blog page.
  "portugal-pcc-legalization-nepal-mofa-vfs-delhi-guide":
    "portugal-pcc-legalization-nepal-aima-vfs-guide",
  // Older MOFA guide, written before the online attestation system.
  "mofa-consular-services-nepal-document-legalization-guide":
    "how-to-attest-documents-nepal-mofa-consular-online",
  "canada-express-entry-nepali-documents-legalization-guide": "/services/wes-canada-eca",
  "chinese-embassy-legalization-nepal-guide-2026": "/services/embassy-legalization",
  "russian-embassy-legalization-nepal-guide": "/services/embassy-legalization",
  "police-clearance-certificate-nepal-guide-2026": "/services/pcc-authentication",
  "affidavit-notarization-nepal-guide-2026": "/documents/power-of-attorney-and-affidavit",
  "unofficial-documents-translation-nepal-guide": "/services/translation",
  "certified-document-translation-nepal-notary-guide": "certified-vs-sworn-translation-nepal-visa-guide",
  "korea-eps-topik-document-requirements-before-you-fly": "/destinations/south-korea",
  "foreigner-marriage-act-translation-nepal-guide": "/services/court-marriage-nepal",
  "business-visa-nepal-long-term-foreign-investor-guide": "/services/foreign-company-setup",
  "company-registration-process-nepal-2026-guide": "/company-registration-accounting",
};

// Route templates that Google picked up as if they were real addresses.
export const PATH_REDIRECTS: Record<string, string> = {
  "/blog/$slug": "/blog",
  "/services/$slug": "/",
  "/destinations/$country": "/destinations",
  "/nrn-desk/$service": "/nrn-desk",
};
