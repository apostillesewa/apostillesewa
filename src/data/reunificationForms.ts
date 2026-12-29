// Forms & Checklists Registry. Files live in public/downloads/family-reunification/{country}/.
// See scripts/forms/README.md for how to add or replace a file.

export type ReunificationForm = {
  id: string;
  /** Destination slug from reunificationDestinations.ts */
  country: string;
  title: string;
  description: string;
  /** Who issued the source, and the edition printed on or stored in the file. */
  issuer: string;
  edition: string;
  /** Date we added or last re-checked the file (YYYY-MM-DD). */
  updated: string;
  /** Omit `files` to show a "coming soon" card. */
  files?: { format: "PDF" | "DOCX"; path: string; sizeKB: number; note: string }[];
};

const MT = "/downloads/family-reunification/malta";

export const FORMS: ReunificationForm[] = [
  {
    id: "mx-visa-form",
    country: "mexico",
    title: "Visa application form",
    description:
      "Each applicant fills in their own. See our box-by-box guide in the articles below.",
    issuer: "Secretaría de Relaciones Exteriores, Mexico",
    edition: "File dated March 2024",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/mexico/mexico-visa-application-form.pdf",
        sizeKB: 351,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/mexico/mexico-visa-application-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mx-checklist",
    country: "mexico",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the family. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/mexico/mexico-family-reunification-checklist.pdf",
        sizeKB: 50,
        note: "Print and tick",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/mexico/mexico-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-form-g01",
    country: "malta",
    title: "Form G.01 (family reunification)",
    description: "Filed with Identità by a non-EU sponsor, for each family member.",
    issuer: "Identità, Expatriates Unit",
    edition: "Version 3.2, dated 20/09/2024",
    updated: "2026-12-27",
    files: [
      { format: "PDF", path: `${MT}/malta-form-g01.pdf`, sizeKB: 158, note: "Reference copy" },
      {
        format: "DOCX",
        path: `${MT}/malta-form-g01.docx`,
        sizeKB: 39,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-cvu-checklist",
    country: "malta",
    title: "Family reunification visa checklist (Identità)",
    description: "The long-stay (D) checklist linked on the VFS extended service page.",
    issuer: "Identità, Central Visa Unit (copy from VFS)",
    edition: "Version 2.1, dated 18.11.2023. Identità also publishes 2.2",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-cvu-family-reunification-checklist.pdf`,
        sizeKB: 137,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-cvu-family-reunification-checklist.docx`,
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-d-visa-application",
    country: "malta",
    title: "Long-stay (D) visa application form",
    description:
      "The national visa form. It has purposes for Family Reunification and for Family Member of an EU National.",
    issuer: "Identità, Central Visa Unit (copy from VFS)",
    edition: "Version 3, dated 17.03.2025",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-long-stay-d-visa-application-form.pdf`,
        sizeKB: 640,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-long-stay-d-visa-application-form.docx`,
        sizeKB: 40,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-declaration-of-proof",
    country: "malta",
    title: "Declaration of Proof",
    description:
      "Filled in by the host in Malta, where applicable, for accommodation and living costs. The signature must be witnessed.",
    issuer: "Government of Malta (copy from VFS)",
    edition: "No edition date printed",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-declaration-of-proof.pdf`,
        sizeKB: 115,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-declaration-of-proof.docx`,
        sizeKB: 39,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-documentation-declaration",
    country: "malta",
    title: "VAC Documentation Declaration",
    description:
      "Handed in at the appointment. You declare your file complete, or say what is missing.",
    issuer: "Identità, Central Visa Unit (copy from VFS)",
    edition: "Version 1, dated 21.03.2025",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-vac-documentation-declaration.pdf`,
        sizeKB: 33,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-vac-documentation-declaration.docx`,
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-visa-application",
    country: "malta",
    title: "Visa application form (Schengen, harmonised)",
    description:
      "The Schengen form, used by family members of EU/EEA/Swiss citizens (some fields are skipped). For a long-stay (D) visa, use the D visa form.",
    issuer: "Harmonised Schengen form naming Maltese authorities",
    edition: "PDF dated July 2024",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-schengen-visa-application-form.pdf`,
        sizeKB: 172,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-schengen-visa-application-form.docx`,
        sizeKB: 40,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "mt-vfs-checklist",
    country: "malta",
    title: "High Commission checklist (standard service)",
    description: "Malta High Commission (India) checklist used at VFS.",
    issuer: "High Commission of Malta, New Delhi",
    edition: "PDF dated November 2023",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: `${MT}/malta-family-reunification-vfs-checklist.pdf`,
        sizeKB: 208,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: `${MT}/malta-family-reunification-vfs-checklist.docx`,
        sizeKB: 38,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "ro-approval-list",
    country: "romania",
    title: "Sponsor's document list (IGI approval)",
    description:
      "The 13 papers for the approval. The PDF is in Romanian; the Word file is an English checklist.",
    issuer: "IGI, Romania",
    edition: "Not dated",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/romania/romania-sponsor-approval-document-list.pdf",
        sizeKB: 274,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/romania/romania-sponsor-approval-document-list.docx",
        sizeKB: 36,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "ro-d-visa",
    country: "romania",
    title: "Long-stay (D) visa application form",
    description: "The Romanian national visa form. Tick Family reunification (D/VF).",
    issuer: "Romanian consular form",
    edition: "File marked final, June 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/romania/romania-long-stay-d-visa-application-form.pdf",
        sizeKB: 264,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/romania/romania-long-stay-d-visa-application-form.docx",
        sizeKB: 40,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "ro-authorization",
    country: "romania",
    title: "Authorization letter",
    description:
      "For someone else to submit your visa file or documents. The template shows an older Embassy address.",
    issuer: "Embassy of Romania, New Delhi",
    edition: "Template dated 2015",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/romania/romania-authorization-letter.pdf",
        sizeKB: 205,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/romania/romania-authorization-letter.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "ro-permit",
    country: "romania",
    title: "Residence permit application form",
    description: "For after arrival: extends temporary stay for family reunification.",
    issuer: "IGI, Romania",
    edition: "2022 upload",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/romania/romania-residence-permit-application-form.pdf",
        sizeKB: 261,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/romania/romania-residence-permit-application-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "pt-visa",
    country: "portugal",
    title: "National visa application form",
    description: "Fill one for each applicant. Tick Familiar Regrouping.",
    issuer: "Portuguese MFA",
    edition: "2026 copy",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/portugal/portugal-national-visa-application-form.pdf",
        sizeKB: 100,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/portugal/portugal-national-visa-application-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "pt-d6-checklist",
    country: "portugal",
    title: "D6 checklist (New Delhi)",
    description: "The list for Nepali applicants. The Word file is an English tick list.",
    issuer: "Embassy of Portugal, New Delhi",
    edition: "June 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/portugal/portugal-d6-checklist-new-delhi.pdf",
        sizeKB: 260,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/portugal/portugal-d6-checklist-new-delhi.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "pt-modelo4",
    country: "portugal",
    title: "Responsibility statement (Modelo 4)",
    description: "Signed by the sponsor for AIMA, where it applies.",
    issuer: "AIMA",
    edition: "Mod. 4",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/portugal/portugal-aima-responsibility-statement-modelo-4.pdf",
        sizeKB: 630,
        note: "Reference copy",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/portugal/portugal-aima-responsibility-statement-modelo-4.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "be-spouse-checklist",
    country: "belgium",
    title: "Spouse visa D checklist (art. 10 and 10bis)",
    description:
      "For joining a non-EU husband or wife. Written for India; Part 4 of our series gives the Nepal offices.",
    issuer: "Embassy of Belgium, New Delhi",
    edition: "2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/belgium/belgium-spouse-visa-d-checklist.pdf",
        sizeKB: 169,
        note: "Official list",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/belgium/belgium-spouse-visa-d-checklist-nepal.docx",
        sizeKB: 37,
        note: "Tick list adapted for Nepal",
      },
    ],
  },
  {
    id: "be-vow-sheet",
    country: "belgium",
    title: "Visa On Web: preparation sheet",
    description: "Collect your details before you open the online form.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/belgium/belgium-visa-on-web-preparation-sheet.pdf",
        sizeKB: 65,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/belgium/belgium-visa-on-web-preparation-sheet.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "bg-visa-d",
    country: "bulgaria",
    title: "Visa D application form",
    description: "One for each applicant. Our guide explains every box.",
    issuer: "Republic of Bulgaria",
    edition: "National visa (type D)",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/bulgaria/bulgaria-visa-d-form.pdf",
        sizeKB: 139,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/bulgaria/bulgaria-visa-d-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "bg-visa-d-info",
    country: "bulgaria",
    title: "Visa D information sheet",
    description: "General rules for the long-stay visa: interview, papers and conditions.",
    issuer: "Bulgarian MFA",
    edition: "Type D",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/bulgaria/bulgaria-visa-d-information.pdf",
        sizeKB: 49,
        note: "Official sheet",
      },
    ],
  },
  {
    id: "bg-checklist",
    country: "bulgaria",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/bulgaria/bulgaria-family-reunification-checklist.pdf",
        sizeKB: 54,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/bulgaria/bulgaria-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "cz-long-stay-visa",
    country: "czech-republic",
    title: "Long-stay visa application form",
    description: "For the long-term visa route only. The residence permit uses a different form.",
    issuer: "Czech Republic",
    edition: "Application for long-stay visa",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/czech-republic/czech-long-stay-visa-form.pdf",
        sizeKB: 526,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/czech-republic/czech-long-stay-visa-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "cz-checklist",
    country: "czech-republic",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/czech-republic/czech-family-reunification-checklist.pdf",
        sizeKB: 55,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/czech-republic/czech-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "dk-spouse-list",
    country: "denmark",
    title: "Spouse reunification tick list",
    description: "Our own tick list for husbands, wives and partners. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/denmark/denmark-spouse-reunification-checklist.pdf",
        sizeKB: 52,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/denmark/denmark-spouse-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "dk-remarriage-list",
    country: "denmark",
    title: "Divorce and remarriage tick list",
    description: "Papers for a divorce certificate, unmarried certificate and a new marriage.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/denmark/denmark-divorce-remarriage-checklist.pdf",
        sizeKB: 50,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/denmark/denmark-divorce-remarriage-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "dk-sg1",
    country: "denmark",
    title: "SG1: other adult relatives",
    description:
      "Only for adults who are not a spouse, partner or minor child. Husbands and wives use FA1.",
    issuer: "Danish Immigration Service",
    edition: "SG1_en_250326",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/denmark/denmark-sg1-other-adult-relative.pdf",
        sizeKB: 1221,
        note: "Official form",
      },
    ],
  },
  {
    id: "ee-spouse-list",
    country: "estonia",
    title: "Spouse residence permit tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/estonia/estonia-spouse-residence-permit-checklist.pdf",
        sizeKB: 53,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/estonia/estonia-spouse-residence-permit-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "fi-spouse-list",
    country: "finland",
    title: "Spouse residence permit tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/finland/finland-spouse-residence-permit-checklist.pdf",
        sizeKB: 52,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/finland/finland-spouse-residence-permit-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "fr-reunification-list",
    country: "france",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the family. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/france/france-family-reunification-checklist.pdf",
        sizeKB: 53,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/france/france-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "de-reunification-list",
    country: "germany",
    title: "Family reunion tick list",
    description:
      "Our own tick list for the sponsor, spouse and children. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/germany/germany-family-reunification-checklist.pdf",
        sizeKB: 54,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/germany/germany-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "gr-reunification-list",
    country: "greece",
    title: "Family reunion tick list",
    description: "Our own tick list for both stages. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/greece/greece-family-reunification-checklist.pdf",
        sizeKB: 54,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/greece/greece-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "hu-permit-form",
    country: "hungary",
    title: "Residence permit application form",
    description: "The main form, used by every applicant. Annex 9 to Decree 9/2024.",
    issuer: "Hungarian immigration authority",
    edition: "Annex no. 9",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/hungary/hungary-residence-permit-form.pdf",
        sizeKB: 249,
        note: "Official form",
      },
    ],
  },
  {
    id: "hu-appendix-923",
    country: "hungary",
    title: "Appendix 9.23: family reunification",
    description: "Attach this to the main form.",
    issuer: "Hungarian immigration authority",
    edition: "Appendix 9.23",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/hungary/hungary-appendix-9-23.pdf",
        sizeKB: 80,
        note: "Official form",
      },
    ],
  },
  {
    id: "hu-reunification-list",
    country: "hungary",
    title: "Family reunion tick list",
    description: "Our own tick list for sponsor and applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/hungary/hungary-family-reunification-checklist.pdf",
        sizeKB: 53,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/hungary/hungary-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "is-d101",
    country: "iceland",
    title: "Residence permit for spouse (D-101)",
    description: "Application for a first permit. Both husband and wife sign it.",
    issuer: "Directorate of Immigration",
    edition: "D-101",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/iceland/iceland-spouse-form-d-101.pdf",
        sizeKB: 305,
        note: "Official form",
      },
    ],
  },
  {
    id: "is-reunification-list",
    country: "iceland",
    title: "Family reunion tick list",
    description: "Our own tick list for a spouse permit. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-29",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/iceland/iceland-family-reunification-checklist.pdf",
        sizeKB: 52,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/iceland/iceland-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "at-visa-d",
    country: "austria",
    title: "Visa D application form (D1)",
    description: "For after approval, to travel and collect the card. Lodged at VFS.",
    issuer: "Republic of Austria",
    edition: "Formular D1",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/austria/austria-visa-d-form.pdf",
        sizeKB: 305,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/austria/austria-visa-d-form.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "at-visit-checklist",
    country: "austria",
    title: "Visit visa checklist",
    description: "For a family visit only. Not the list for a residence permit.",
    issuer: "Austrian Embassy New Delhi",
    edition: "August 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/austria/austria-visit-visa-checklist.pdf",
        sizeKB: 266,
        note: "Official list",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/austria/austria-visit-visa-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "at-checklist",
    country: "austria",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/austria/austria-family-reunification-checklist.pdf",
        sizeKB: 49,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/austria/austria-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "at-form-sheet",
    country: "austria",
    title: "Application form: preparation sheet",
    description: "Write your answers by box number, then copy them onto the official form.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-28",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/austria/austria-application-preparation-sheet.pdf",
        sizeKB: 76,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/austria/austria-application-preparation-sheet.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "hr-form-1a",
    country: "croatia",
    title: "Form 1a: temporary stay application",
    description: "One for each applicant. Part 4 of our series explains every box.",
    issuer: "Republic of Croatia",
    edition: "Obrazac 1a",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/croatia/croatia-temporary-stay-form-1a.pdf",
        sizeKB: 30,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/croatia/croatia-temporary-stay-form-1a.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "hr-checklist",
    country: "croatia",
    title: "Family reunification tick list",
    description: "Our own tick list for the sponsor and the applicant. Not an official checklist.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/croatia/croatia-family-reunification-checklist.pdf",
        sizeKB: 47,
        note: "Print and tick",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/croatia/croatia-family-reunification-checklist.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "hr-visa-d",
    country: "croatia",
    title: "Visa D preparation sheet",
    description:
      "Our worksheet of the official visa D fields, used after approval. Not the official form.",
    issuer: "Apostille Sewa",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/croatia/croatia-visa-d-preparation-sheet.pdf",
        sizeKB: 76,
        note: "Print and fill",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/croatia/croatia-visa-d-preparation-sheet.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "hr-guarantee",
    country: "croatia",
    title: "Letter of Guarantee (visit visa)",
    description: "For a short family visit only, not for reunification. Certified by a notary.",
    issuer: "Government of Croatia",
    edition: "Annex 5, July 2026 copy",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/croatia/croatia-letter-of-guarantee.pdf",
        sizeKB: 2043,
        note: "Official form",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/croatia/croatia-letter-of-guarantee.docx",
        sizeKB: 37,
        note: "Editable working copy",
      },
    ],
  },
  {
    id: "uae-family-visa-checklist",
    country: "uae",
    title: "Family visa tick list",
    description: "Sponsor and family member papers on one sheet.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/uae/uae-family-visa-checklist.pdf",
        sizeKB: 48,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/uae/uae-family-visa-checklist.docx",
        sizeKB: 37,
        note: "Editable",
      },
    ],
  },
  {
    id: "uae-family-visa-details-sheet",
    country: "uae",
    title: "Family visa details sheet",
    description: "Write down details before visiting a typing or Amer centre.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/uae/uae-family-visa-details-sheet.pdf",
        sizeKB: 70,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/uae/uae-family-visa-details-sheet.docx",
        sizeKB: 37,
        note: "Editable",
      },
    ],
  },
  {
    id: "poland-national-visa-form",
    country: "poland",
    title: "National visa application form",
    description: "The blank form. VFS also asks you to complete its online form.",
    issuer: "Republic of Poland",
    edition: "As supplied",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-national-visa-form.pdf",
        sizeKB: 173,
        note: "Official form",
      },
    ],
  },
  {
    id: "poland-checklist-dependent",
    country: "poland",
    title: "National visa checklist: dependent",
    description: "For spouse and children. Written for applicants in India.",
    issuer: "Embassy of Poland checklist",
    edition: "18-02-26 copy",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-checklist-dependent.pdf",
        sizeKB: 579,
        note: "Checklist",
      },
    ],
  },
  {
    id: "poland-checklist-others",
    country: "poland",
    title: "National visa checklist: others",
    description: "Includes family visits on a national visa.",
    issuer: "Embassy of Poland checklist",
    edition: "18-02-26 copy",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-checklist-others.pdf",
        sizeKB: 219,
        note: "Checklist",
      },
    ],
  },
  {
    id: "poland-visa-preparation-sheet",
    country: "poland",
    title: "Visa form preparation sheet",
    description: "Write your answers before using the online form.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-visa-preparation-sheet.pdf",
        sizeKB: 72,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/poland/poland-visa-preparation-sheet.docx",
        sizeKB: 37,
        note: "Editable",
      },
    ],
  },
  {
    id: "poland-cover-letter-sample",
    country: "poland",
    title: "Covering letter sample",
    description: "The checklist asks for a covering letter.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-cover-letter-sample.pdf",
        sizeKB: 41,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/poland/poland-cover-letter-sample.docx",
        sizeKB: 36,
        note: "Editable",
      },
    ],
  },
  {
    id: "poland-invitation-letter-sample",
    country: "poland",
    title: "Invitation letter sample",
    description: "From the family member in Poland.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/poland/poland-invitation-letter-sample.pdf",
        sizeKB: 53,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/poland/poland-invitation-letter-sample.docx",
        sizeKB: 37,
        note: "Editable",
      },
    ],
  },
  {
    id: "slovenia-family-checklist",
    country: "slovenia",
    title: "Family reunification tick list",
    description: "Sponsor and family member papers on one sheet.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/slovenia/slovenia-family-checklist.pdf",
        sizeKB: 46,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/slovenia/slovenia-family-checklist.docx",
        sizeKB: 37,
        note: "Editable",
      },
    ],
  },
  {
    id: "slovenia-residence-details-sheet",
    country: "slovenia",
    title: "Residence permit details sheet",
    description: "Prepare your details before the application. Not form 14/1.",
    issuer: "Apostille Sewa (not an official form)",
    edition: "December 2026",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/slovenia/slovenia-residence-details-sheet.pdf",
        sizeKB: 56,
        note: "Print",
      },
      {
        format: "DOCX",
        path: "/downloads/family-reunification/slovenia/slovenia-residence-details-sheet.docx",
        sizeKB: 36,
        note: "Editable",
      },
    ],
  },
  {
    id: "slovenia-long-stay-visa-form",
    country: "slovenia",
    title: "Long-stay (D) visa application form",
    description: "Mainly for family of Slovenian or EU citizens. Read Part 5 first.",
    issuer: "Republic of Slovenia",
    edition: "As supplied",
    updated: "2026-12-27",
    files: [
      {
        format: "PDF",
        path: "/downloads/family-reunification/slovenia/slovenia-long-stay-visa-form.pdf",
        sizeKB: 181,
        note: "Official form",
      },
    ],
  },
  {
    id: "slovenia-long-stay-visa-documents",
    country: "slovenia",
    title: "Long-stay visa supporting documents",
    description: "Official information sheet on who gets a D visa.",
    issuer: "Republic of Slovenia",
    edition: "As supplied",
    updated: "2026-12-27",
    files: [
      {
        format: "DOCX",
        path: "/downloads/family-reunification/slovenia/slovenia-long-stay-visa-documents.docx",
        sizeKB: 17,
        note: "Official information",
      },
    ],
  },
];

export const FORMS_DISCLAIMER =
  "Forms change. Before you submit to an immigration office, visa centre or embassy, check that you have the latest official edition. The Word files are working copies we prepared, not official editions.";

export function formsFor(country: string) {
  return FORMS.filter((f) => f.country === country);
}
