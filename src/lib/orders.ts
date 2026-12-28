// Order tracking: statuses and types shared by the public page and the admin panel.

export const ORDER_STATUSES = [
  { id: "received", label: "We received your documents" },
  { id: "source", label: "Being verified at the issuing office" },
  { id: "mofa", label: "At MOFA, Kathmandu" },
  { id: "translation", label: "Being translated" },
  { id: "nepal_embassy", label: "At the Nepal Embassy" },
  { id: "foreign_embassy", label: "At the destination embassy or consulate" },
  { id: "return", label: "On the way back to Kathmandu" },
  { id: "ready", label: "Ready to collect or send" },
  { id: "done", label: "Delivered" },
  { id: "action", label: "We need something from you" },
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

export const formatOrderDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });
