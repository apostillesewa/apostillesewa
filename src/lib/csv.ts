// Spreadsheet files for the admin backup.

type Cell = string | number | null | undefined;

function cell(value: Cell) {
  if (typeof value === "number") return String(value);
  let text = value ?? "";
  // Visitors type some of this. A leading tab stops Excel running it as a formula,
  // and stops long phone numbers turning into 9.8E+12.
  if (/^[=+\-@\t\r]/.test(text) || /^\d{8,}$/.test(text)) text = `\t${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function downloadCsv(name: string, header: string[], rows: Cell[][]) {
  const body = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" });
  // The leading mark tells Excel the file holds Nepali text correctly (UTF-8).
  const url = URL.createObjectURL(new Blob([`\uFEFF${body}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name} ${today}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export const nepalTime = (iso: string) =>
  iso ? new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Kathmandu" }) : "";
