// Order tracking: statuses and types shared by the public page and the admin panel.

export const ORDER_STATUSES = [
  { id: "received", label: "We received your documents", ne: "हामीले तपाईंका कागजात पायौं" },
  {
    id: "source",
    label: "Being verified at the issuing office",
    ne: "जारी गर्ने कार्यालयमा प्रमाणीकरण हुँदैछ",
  },
  { id: "mofa", label: "At MOFA, Kathmandu", ne: "काठमाडौंस्थित परराष्ट्र मन्त्रालयमा" },
  { id: "translation", label: "Being translated", ne: "अनुवाद हुँदैछ" },
  { id: "nepal_embassy", label: "At the Nepal Embassy", ne: "नेपाली दूतावासमा" },
  {
    id: "foreign_embassy",
    label: "At the destination embassy or consulate",
    ne: "गन्तव्य देशको दूतावास वा कन्सुलेटमा",
  },
  { id: "return", label: "On the way back to Kathmandu", ne: "काठमाडौं फिर्ता आउँदैछ" },
  { id: "ready", label: "Ready to collect or send", ne: "लिन वा पठाउन तयार छ" },
  { id: "done", label: "Delivered", ne: "बुझाइयो" },
  { id: "action", label: "We need something from you", ne: "हामीलाई तपाईंबाट केही चाहिएको छ" },
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number]["id"];

export const statusLabel = (id: string) => ORDER_STATUSES.find((s) => s.id === id)?.label ?? id;

/** What a customer may see. No names or phone numbers. */
export type PublicOrder = {
  ref: string;
  country: string;
  document: string;
  status: OrderStatus;
  note: string;
  history: { status: OrderStatus; at: string }[];
};

/** The stored record. `customer` is for the team only. */
export type Order = PublicOrder & {
  customer: string;
  phone?: string;
  /** Amounts in NPR, for the team only. */
  total?: number;
  paid?: number;
};

/** Accepts "as 7k3p 9qx2", "7K3P9QX2" or "AS-7K3P9QX2". */
export function normalizeRef(input: string) {
  const code = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return `AS-${code.length > 8 && code.startsWith("AS") ? code.slice(2) : code}`;
}

export const statusNepali = (id: string) => ORDER_STATUSES.find((s) => s.id === id)?.ne ?? "";

export const formatOrderDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });
