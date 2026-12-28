// Copies of the admin records, saved to the computer as spreadsheet files.
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { downloadCsv, nepalTime } from "@/lib/csv";
import { listInquiries } from "@/lib/inquiries.functions";
import { listSubscribers } from "@/lib/newsletter.functions";
import { listOrders } from "@/lib/orders.functions";
import { statusLabel } from "@/lib/orders";
import { listQuotes } from "@/lib/quotes.functions";

export function BackupSection() {
  const orders = useServerFn(listOrders);
  const requests = useServerFn(listInquiries);
  const quotes = useServerFn(listQuotes);
  const subscribers = useServerFn(listSubscribers);

  const files: Record<string, () => Promise<number>> = {
    Orders: async () => {
      const rows = await orders();
      downloadCsv(
        "Orders",
        [
          "Reference",
          "Customer",
          "WhatsApp",
          "Country",
          "Document",
          "Status",
          "Total NPR",
          "Paid NPR",
          "Customer message",
          "History",
        ],
        rows.map((o) => [
          o.ref,
          o.customer,
          o.phone,
          o.country,
          o.document,
          statusLabel(o.status),
          o.total,
          o.paid,
          o.note,
          o.history.map((h) => `${nepalTime(h.at)} ${statusLabel(h.status)}`).join("; "),
        ]),
      );
      return rows.length;
    },
    Requests: async () => {
      const rows = await requests();
      downloadCsv(
        "Requests",
        ["Received", "Name", "Phone", "Email", "Country", "Message", "Form", "Status"],
        rows.map((r) => [
          nepalTime(r.created_at),
          r.name,
          r.phone,
          r.email,
          r.country,
          r.message,
          r.source,
          r.status,
        ]),
      );
      return rows.length;
    },
    Quotes: async () => {
      const rows = await quotes();
      downloadCsv(
        "Quotes",
        [
          "Number",
          "Created",
          "Customer",
          "WhatsApp",
          "Country",
          "Document",
          "Charges",
          "Total NPR",
          "Time needed",
          "Valid for days",
          "Note",
        ],
        rows.map(({ number, createdAt, form, rows: charges }) => [
          number,
          nepalTime(createdAt),
          form.customer,
          form.phone,
          form.country,
          form.document,
          charges
            .filter((c) => c.amount)
            .map((c) => `${c.item}: ${c.amount}`)
            .join("; "),
          charges.reduce((sum, c) => sum + (Number(c.amount) || 0), 0),
          form.time,
          form.days,
          form.note,
        ]),
      );
      return rows.length;
    },
    Newsletter: async () => {
      const rows = await subscribers();
      downloadCsv(
        "Newsletter",
        ["Email", "Subscribed"],
        rows.map((s) => [s.email, nepalTime(s.created_at)]),
      );
      return rows.length;
    },
  };

  const download = useMutation({
    mutationFn: async (name: string) => ({ name, count: await files[name]() }),
  });

  return (
    <section className="border-t border-border pt-6">
      <h2 className="text-lg font-bold text-foreground">Backup</h2>
      <p className="text-xs text-muted-foreground">
        Download a copy once a week. The files hold customer details, so keep them on an office
        computer only.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {Object.keys(files).map((name) => (
          <button
            key={name}
            type="button"
            className="rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-muted disabled:opacity-60"
            disabled={download.isPending}
            onClick={() => download.mutate(name)}
          >
            Download {name.toLowerCase()}
          </button>
        ))}
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {download.isPending
            ? "Preparing…"
            : download.error
              ? download.error.message
              : download.data && `${download.data.name}: ${download.data.count} rows downloaded.`}
        </span>
      </div>
    </section>
  );
}
