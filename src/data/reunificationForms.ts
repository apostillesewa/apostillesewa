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
];

export const FORMS_DISCLAIMER =
  "Forms change. Before you submit to Identità, VFS or an embassy, check that you have the latest official edition. The Word files are working copies we prepared, not official editions.";

export function formsFor(country: string) {
  return FORMS.filter((f) => f.country === country);
}
