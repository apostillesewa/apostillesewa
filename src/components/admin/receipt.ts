import { EMAIL, PHONE_DISPLAY } from "@/lib/contact";
import { REGISTRATION } from "@/lib/company";
import { formatOrderDate, type Order } from "@/lib/orders";

const rupees = (n: number) => `NPR ${n.toLocaleString("en-IN")}`;

/** Opens a printable receipt. Returns false when the browser blocks the new window. */
export function printReceipt(order: Order) {
  const page = window.open("", "_blank");
  if (!page) return false;
  const doc = page.document;
  doc.title = `Receipt ${order.ref}`;
  doc.body.style.cssText = "font:14px/1.7 system-ui,sans-serif;color:#111827;margin:32px";

  const logo = doc.createElement("img");
  logo.src = `${window.location.origin}/logo.svg`;
  logo.alt = "";
  logo.style.cssText = "height:56px;display:block";
  const text = doc.createElement("pre");
  text.style.cssText = "font:inherit;white-space:pre-wrap;margin:16px 0 0";
  text.textContent = [
    `Company registration no. ${REGISTRATION}`,
    `${PHONE_DISPLAY} · ${EMAIL}`,
    "",
    "PAYMENT RECEIPT",
    `Date printed: ${formatOrderDate(new Date().toISOString())}`,
    `Reference: ${order.ref}`,
    order.customer ? `Received from: ${order.customer}` : null,
    `For: ${order.document}, ${order.country}`,
    "",
    order.total !== undefined ? `Agreed total: ${rupees(order.total)}` : null,
    `Paid so far: ${rupees(order.paid ?? 0)}`,
    order.total !== undefined
      ? `Balance due: ${rupees(Math.max(0, order.total - (order.paid ?? 0)))}`
      : null,
    "",
    "This is a payment receipt, not a tax invoice.",
    "",
    "",
    "Received by (signature and stamp): ______________________",
  ]
    .filter((line) => line !== null)
    .join("\n");

  // Print once the logo has loaded, or straight away if it cannot.
  doc.body.append(logo, text);
  logo
    .decode()
    .catch(() => {})
    .finally(() => page.print());
  return true;
}
