// Which /documents/ pages each service page links to.
const POLICE = { document: "police-clearance-certificate", label: "Police clearance certificate" };
const BIRTH = { document: "birth-certificate", label: "Birth certificate" };
const MARRIAGE = {
  document: "marriage-and-divorce-certificate",
  label: "Marriage and divorce certificate",
};
const EDUCATION = { document: "education-certificates", label: "Degree and school certificates" };
const POWER = {
  document: "power-of-attorney-and-affidavit",
  label: "Power of attorney and affidavit",
};
const COMMERCIAL = { document: "commercial-documents", label: "Company and commercial documents" };

export const FOOTER_DOCUMENTS = [POLICE, BIRTH, MARRIAGE, EDUCATION, POWER, COMMERCIAL];

const PERSONAL = [POLICE, BIRTH, MARRIAGE, EDUCATION];

export const SERVICE_DOCUMENTS: Record<string, typeof FOOTER_DOCUMENTS> = {
  "mofa-attestation": PERSONAL,
  "embassy-legalization": PERSONAL,
  translation: PERSONAL,
  "pcc-authentication": [POLICE],
  "document-verification": [EDUCATION, BIRTH, MARRIAGE],
  "attestation-from-abroad": [POWER, POLICE, BIRTH, MARRIAGE],
  "neb-certificate": [EDUCATION],
  "university-certificate": [EDUCATION],
  "degree-equivalence": [EDUCATION],
  "wes-canada-eca": [EDUCATION],
  "commercial-document-legalization": [COMMERCIAL, POWER],
  "vfs-attestation-support": [POLICE, BIRTH, MARRIAGE],
  "health-professional-documents": [EDUCATION, POLICE],
  "manpower-agencies": [POLICE, EDUCATION],
  "education-consultancies": [EDUCATION, POLICE],
};
