import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LogoMark } from "@/components/site/Logo";
import { getSignature, saveSignature } from "@/lib/signature.functions";
import { deleteQuote, listQuotes, saveQuote, type SavedQuote } from "@/lib/quotes.functions";
import { EMAIL, PHONE_DISPLAY, SITE_URL } from "@/lib/contact";
import { REGISTRATION } from "@/lib/company";
import { formatOrderDate } from "@/lib/orders";
import { whatsappDigits } from "@/lib/review-request";
import type { OrderDraft } from "./OrdersPanel";

const input = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm";
const button = "rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted";

const SIGNER = { name: "Binita Pahadi", title: "Chief Executive Officer, Apostille Sewa" };

/** Shrinks the chosen picture and returns it as a PNG, keeping a transparent background. */
async function toSmallPng(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 500 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png");
}

const BLANK_FORM = {
  customer: "",
  phone: "",
  country: "",
  document: "",
  time: "",
  days: "",
  note: "",
};
const BLANK_ROWS = [
  { item: "Government and embassy fees", amount: "" },
  { item: "Translation", amount: "" },
  { item: "Our service fee", amount: "" },
];

const rupees = (n: number) => `NPR ${n.toLocaleString("en-IN")}`;

export function QuotePanel({
  draft,
  onCreateOrder,
}: {
  draft?: OrderDraft;
  onCreateOrder?: (draft: OrderDraft) => void;
}) {
  const [form, setForm] = useState({
    ...BLANK_FORM,
    customer: draft?.customer ?? "",
    phone: draft?.phone ?? "",
    country: draft?.country ?? "",
    document: draft?.document ?? "",
  });
  const [rows, setRows] = useState(BLANK_ROWS);
  const [current, setCurrent] = useState<SavedQuote>();
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [signed, setSigned] = useState(true);
  const sheet = useRef<HTMLDivElement>(null);
  const load = useServerFn(getSignature);
  const upload = useServerFn(saveSignature);
  const qc = useQueryClient();
  const signature = useQuery({ queryKey: ["admin-signature"], queryFn: () => load() });

  const chooseSignature = async (file: File) => {
    setMessage("Saving signature…");
    try {
      const saved = await upload({ data: { image: await toSmallPng(file) } });
      qc.setQueryData(["admin-signature"], saved);
      setMessage("Signature saved");
    } catch {
      setMessage("Could not save that picture. Choose a small PNG or JPG.");
    }
  };

  const fetchQuotes = useServerFn(listQuotes);
  const storeQuote = useServerFn(saveQuote);
  const removeQuote = useServerFn(deleteQuote);
  const quotes = useQuery({ queryKey: ["admin-quotes"], queryFn: () => fetchQuotes() });
  const unsaved =
    !current || JSON.stringify([form, rows]) !== JSON.stringify([current.form, current.rows]);

  // Update the list from the saved record: storage can take a minute to list it.
  const keep = (change: (list: SavedQuote[]) => SavedQuote[]) =>
    qc.setQueryData<SavedQuote[]>(["admin-quotes"], (list = []) => change(list));

  const save = async () => {
    setMessage("Saving…");
    try {
      const saved = await storeQuote({ data: { number: current?.number, form, rows } });
      setCurrent(saved);
      setForm(saved.form);
      setRows(saved.rows);
      keep((list) => [saved, ...list.filter((q) => q.number !== saved.number)]);
      setMessage(`Saved as ${saved.number}`);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Could not save the quote.");
    }
  };

  const open = (q?: SavedQuote) => {
    setCurrent(q);
    setForm(q?.form ?? BLANK_FORM);
    setRows(q?.rows ?? BLANK_ROWS);
    setMessage("");
  };

  const remove = async (number: string) => {
    if (!confirm(`Delete quote ${number}?`)) return;
    try {
      await removeQuote({ data: { number } });
      keep((list) => list.filter((q) => q.number !== number));
      if (current?.number === number) open();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Could not delete the quote.");
    }
  };

  const shown = (quotes.data ?? []).filter((q) =>
    `${q.number} ${q.form.customer} ${q.form.country} ${q.form.document}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const lines = rows.filter((r) => r.item.trim() && r.amount !== "");
  const total = lines.reduce((sum, r) => sum + Number(r.amount), 0);
  const ready = Boolean(form.country.trim() && form.document.trim() && lines.length);
  const quote = [
    "Apostille Sewa: quote",
    current ? `Quote no. ${current.number}` : null,
    `Date: ${formatOrderDate(current?.createdAt ?? new Date().toISOString())}`,
    form.customer ? `For: ${form.customer}` : null,
    `Destination: ${form.country}`,
    `Document: ${form.document}`,
    "",
    ...lines.map((r) => `${r.item}: ${rupees(Number(r.amount))}`),
    `Total: ${rupees(total)}`,
    "",
    form.time ? `Expected time: ${form.time} (depends on the offices and embassies)` : null,
    form.days ? `This quote is valid for ${form.days} days.` : null,
    form.note || null,
    "",
    `Phone / WhatsApp: ${PHONE_DISPLAY}`,
    `Email: ${EMAIL}`,
    `Company registration no. ${REGISTRATION}`,
    SITE_URL,
  ]
    // Leave out empty optional lines, and never show two blank lines in a row.
    .filter((line) => line !== null)
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");

  const print = async () => {
    const page = window.open("", "_blank");
    if (!page) return setMessage("Allow pop-ups for this site, then try again.");
    page.document.title = "Apostille Sewa quote";
    page.document.body.style.margin = "32px";
    page.document.body.appendChild(page.document.importNode(sheet.current!, true));
    // The logo gets its size from site styles, which the new window does not have.
    const logo = page.document.querySelector("svg")!;
    logo.setAttribute("width", "48");
    logo.setAttribute("height", "48");
    // Let the signature picture finish loading before the print window opens.
    await Promise.all(Array.from(page.document.images, (img) => img.decode().catch(() => {})));
    page.print();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(quote);
      setMessage("Copied");
    } catch {
      setMessage("Could not copy. Select the text and copy it.");
    }
  };

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <label className="block text-xs font-semibold">
      {label}
      <input
        className={`${input} mt-1 font-normal`}
        type={type}
        min={type === "number" ? 1 : undefined}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </label>
  );
  const setRow = (index: number, change: Partial<(typeof rows)[number]>) =>
    setRows(rows.map((r, i) => (i === index ? { ...r, ...change } : r)));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-foreground">
            {current ? `Quote ${current.number}` : "New quote"}
          </h2>
          <button className={button} onClick={() => open()}>
            Start a blank quote
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("customer", "Customer name")}
          {field("phone", "Customer WhatsApp")}
          {field("country", "Destination country")}
          {field("document", "Document")}
          {field("time", "Expected time, e.g. 3 to 4 weeks")}
          {field("days", "Quote valid for (days)", "number")}
        </div>
        {field("note", "Note, e.g. what the customer must send")}
        <p className="text-xs font-semibold">Charges in NPR (empty rows are left out)</p>
        {rows.map((r, i) => (
          <div key={i} className="flex gap-2">
            <input
              className={input}
              aria-label={`Charge ${i + 1} name`}
              value={r.item}
              onChange={(e) => setRow(i, { item: e.target.value })}
            />
            <input
              className={`${input} max-w-32`}
              aria-label={`Charge ${i + 1} amount`}
              type="number"
              min={0}
              value={r.amount}
              onChange={(e) => setRow(i, { amount: e.target.value })}
            />
          </div>
        ))}
        <button className={button} onClick={() => setRows([...rows, { item: "", amount: "" }])}>
          Add a charge
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-bold text-foreground">What the customer gets</h2>
        {!ready ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Enter the country, document and at least one charge.
          </p>
        ) : (
          <>
            {/* Inline styles, so the printed copy looks the same as this preview. */}
            <div
              ref={sheet}
              style={{ background: "#fff", color: "#111827", padding: 16, marginTop: 12 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  borderBottom: "2px solid #1d6ff2",
                  paddingBottom: 10,
                  marginBottom: 14,
                }}
              >
                <LogoMark className="h-12 w-12" />
                <span
                  style={{ fontFamily: "system-ui, sans-serif", fontSize: 22, fontWeight: 800 }}
                >
                  Apostille <span style={{ fontWeight: 400, color: "#1d6ff2" }}>Sewa</span>
                </span>
              </div>
              <pre
                style={{
                  font: "14px/1.6 system-ui, sans-serif",
                  whiteSpace: "pre-wrap",
                  margin: 0,
                }}
              >
                {quote.replace("Apostille Sewa: quote", "QUOTE")}
              </pre>
              {signed && signature.data && (
                <div
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    marginTop: 24,
                    breakInside: "avoid",
                  }}
                >
                  <img
                    src={signature.data}
                    alt={`Signature of ${SIGNER.name}`}
                    style={{ height: 120, width: "auto", display: "block" }}
                  />
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{SIGNER.name}</div>
                  <div style={{ fontSize: 13 }}>{SIGNER.title}</div>
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <label className="flex items-center gap-1.5 font-semibold">
                <input
                  type="checkbox"
                  checked={signed}
                  onChange={(e) => setSigned(e.target.checked)}
                />
                Add signature
              </label>
              <label className="cursor-pointer font-semibold text-primary underline">
                {signature.data ? "Change signature" : "Upload signature"}
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) chooseSignature(file);
                    e.target.value = "";
                  }}
                />
              </label>
              {signature.error && (
                <span className="text-destructive">{signature.error.message}</span>
              )}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              The logo and signature are on the printed or PDF copy. WhatsApp and Copy send text
              only.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                target="_blank"
                rel="noreferrer"
                href={`https://wa.me/${whatsappDigits(form.phone) ?? ""}?text=${encodeURIComponent(quote)}`}
              >
                Send on WhatsApp
              </a>
              <button className={button} onClick={save} disabled={!unsaved}>
                {current ? (unsaved ? "Save changes" : "Saved") : "Save quote"}
              </button>
              <button
                className={button}
                onClick={() =>
                  onCreateOrder?.({
                    customer: form.customer,
                    phone: form.phone,
                    country: form.country.slice(0, 60),
                    document: form.document.slice(0, 120),
                    total: String(total),
                  })
                }
              >
                Create order
              </button>
              <button className={button} onClick={copy}>
                Copy
              </button>
              <button className={button} onClick={print}>
                Print or save as PDF
              </button>
              <span className="text-xs text-muted-foreground" aria-live="polite">
                {message}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
        <h2 className="text-lg font-bold text-foreground">Saved quotes</h2>
        <input
          className={`${input} mt-3`}
          aria-label="Search saved quotes"
          placeholder="Search by number, customer, country or document"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {quotes.isLoading && <p className="mt-3 text-sm text-muted-foreground">Loading…</p>}
        {quotes.error && <p className="mt-3 text-sm text-destructive">{quotes.error.message}</p>}
        {quotes.data && !shown.length && (
          <p className="mt-3 text-sm text-muted-foreground">No saved quotes found.</p>
        )}
        <ul className="mt-2 divide-y divide-border">
          {shown.map((q) => (
            <li key={q.number} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <p className="text-sm text-foreground">
                <span className="font-bold">{q.number}</span> ·{" "}
                {q.form.customer || "No customer name"}
                <span className="block text-xs text-muted-foreground">
                  {q.form.document} · {q.form.country} · {formatOrderDate(q.createdAt)} ·{" "}
                  {rupees(
                    q.rows.reduce((sum, r) => sum + (r.item.trim() ? Number(r.amount) : 0), 0),
                  )}
                </span>
              </p>
              <span className="flex gap-2">
                <button className={button} onClick={() => open(q)}>
                  Open
                </button>
                <button className={`${button} text-destructive`} onClick={() => remove(q.number)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
