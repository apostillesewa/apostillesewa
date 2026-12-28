export type Region = "us" | "uk";
export type Item = { label: string; text: string };
export type Step = { step: string; detail: string };
export type Source = { label: string; url: string };

export type ApostillePage = {
  region: Region;
  kind: "document" | "state" | "destination";
  slug: string;
  /** Short name used in menus, lists and breadcrumbs. */
  label: string;
  h1: string;
  metaTitle: string;
  description: string;
  answer: string;
  facts: Item[];
  steps: Step[];
  mistakes: string[];
  faqs: { q: string; a: string }[];
  sources: Source[];
};
