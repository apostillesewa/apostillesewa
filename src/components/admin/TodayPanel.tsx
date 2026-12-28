// The admin's first screen: what still needs someone to act.
import type { ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listInquiries, updateInquiryStatus } from "@/lib/inquiries.functions";
import { listOrders } from "@/lib/orders.functions";
import { statusLabel, type Order } from "@/lib/orders";
import { whatsappDigits } from "@/lib/review-request";
import { BackupSection } from "./BackupSection";
import { personFrom, ToolButtons, type OpenTool } from "./ToolButtons";

const button = "rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted";
const npr = (n: number) => `NPR ${n.toLocaleString("en-IN")}`;
const due = (o: Order) => (o.total ?? 0) - (o.paid ?? 0);
const updatedAt = (o: Order) => o.history[o.history.length - 1]?.at ?? "";

/** "today", "yesterday" or "5 days ago", counted by the calendar in Nepal. */
function ago(iso: string) {
  const day = (d: Date) =>
    Date.parse(d.toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" }));
  const days = Math.round((day(new Date()) - day(new Date(iso))) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
}

export function TodayPanel({
  onOpenOrder,
  onOpenTool,
}: {
  onOpenOrder: (ref: string) => void;
  onOpenTool: OpenTool;
}) {
  const fetchInquiries = useServerFn(listInquiries);
  const fetchOrders = useServerFn(listOrders);
  const setStatus = useServerFn(updateInquiryStatus);
  const qc = useQueryClient();
  const requests = useQuery({
    queryKey: ["admin-inquiries"],
    queryFn: () => fetchInquiries(),
    refetchOnMount: "always",
  });
  const orders = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => fetchOrders(),
  });
  const answered = useMutation({
    mutationFn: (id: string) => setStatus({ data: { id, status: "in_progress" } }),
    // Change the list straight away: storage can take a minute to catch up.
    onSuccess: (_, id) =>
      qc.setQueryData<typeof requests.data>(["admin-inquiries"], (rows) =>
        rows?.map((r) => (r.id === id ? { ...r, status: "in_progress" as const } : r)),
      ),
  });

  // Longest waiting first.
  const waiting = (requests.data ?? [])
    .filter((r) => r.status === "new")
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
  // Orders that need something from the customer first, then the longest without an update.
  const open = (orders.data ?? [])
    .filter((o) => o.status !== "done")
    .sort(
      (a, b) =>
        Number(b.status === "action") - Number(a.status === "action") ||
        updatedAt(a).localeCompare(updatedAt(b)),
    );
  const unpaid = (orders.data ?? []).filter((o) => due(o) > 0).sort((a, b) => due(b) - due(a));
  const owed = unpaid.reduce((sum, o) => sum + due(o), 0);

  return (
    <div className="space-y-8">
      <Section
        title="Requests waiting for a reply"
        count={requests.data && waiting.length}
        loading={requests.isLoading}
        error={requests.error ?? answered.error}
        empty="Nobody is waiting for a reply."
      >
        {waiting.map((r) => {
          const digits = whatsappDigits(r.phone ?? "");
          return (
            <Card key={r.id}>
              <p className="text-sm font-bold text-foreground">
                {r.name}
                {r.country && ` · ${r.country}`}
              </p>
              <p className="text-xs text-muted-foreground">
                Sent {ago(r.created_at)} from the {r.source} form
              </p>
              {r.message && (
                <p className="mt-1 line-clamp-3 text-xs text-muted-foreground">{r.message}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {digits && (
                  <a
                    className={button}
                    target="_blank"
                    rel="noreferrer"
                    href={`https://wa.me/${digits}`}
                  >
                    WhatsApp
                  </a>
                )}
                {r.phone && (
                  <a className={button} href={`tel:${r.phone}`}>
                    Call {r.phone}
                  </a>
                )}
                {r.email && (
                  <a className={button} href={`mailto:${r.email}`}>
                    Email
                  </a>
                )}
                <ToolButtons className={button} onOpen={onOpenTool} person={personFrom(r)} />
                <button
                  type="button"
                  className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-60"
                  disabled={answered.isPending}
                  onClick={() => answered.mutate(r.id)}
                >
                  I have replied
                </button>
              </div>
            </Card>
          );
        })}
      </Section>

      <Section
        title="Orders in progress"
        count={orders.data && open.length}
        loading={orders.isLoading}
        error={orders.error}
        empty="No orders in progress."
      >
        {open.map((o) => (
          <Card key={o.ref}>
            <p className="text-sm font-bold text-foreground">
              {o.customer || "No customer name"} · {o.ref}
            </p>
            <p className="text-xs text-muted-foreground">
              {o.document} · {o.country}
            </p>
            <p
              className={`mt-1 text-xs font-semibold ${o.status === "action" ? "text-destructive" : "text-foreground"}`}
            >
              {statusLabel(o.status)}
              <span className="font-normal text-muted-foreground">
                {" "}
                · updated {ago(updatedAt(o))}
              </span>
            </p>
            <button type="button" className={`${button} mt-3`} onClick={() => onOpenOrder(o.ref)}>
              Open order
            </button>
          </Card>
        ))}
      </Section>

      <Section
        title="Balances not yet paid"
        count={orders.data && unpaid.length}
        loading={orders.isLoading}
        error={orders.error}
        empty="Nothing is owed."
        note={owed > 0 ? `${npr(owed)} to collect` : undefined}
      >
        {unpaid.map((o) => {
          const digits = whatsappDigits(o.phone ?? "");
          const reminder = `Namaste! This is Apostille Sewa. The balance for your order ${o.ref} (${o.document}) is ${npr(due(o))}. Thank you.`;
          return (
            <Card key={o.ref}>
              <p className="text-sm font-bold text-foreground">
                {o.customer || "No customer name"} ·{" "}
                <span className="text-destructive">{npr(due(o))}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                {o.ref} · paid {npr(o.paid ?? 0)} of {npr(o.total ?? 0)} · {statusLabel(o.status)}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={button} onClick={() => onOpenOrder(o.ref)}>
                  Open order
                </button>
                {digits && (
                  <a
                    className={button}
                    target="_blank"
                    rel="noreferrer"
                    href={`https://wa.me/${digits}?text=${encodeURIComponent(reminder)}`}
                  >
                    WhatsApp reminder
                  </a>
                )}
              </div>
            </Card>
          );
        })}
      </Section>

      <BackupSection />
    </div>
  );
}

function Section({
  title,
  count,
  note,
  loading,
  error,
  empty,
  children,
}: {
  title: string;
  count?: number;
  note?: string;
  loading: boolean;
  error: Error | null;
  empty: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-lg font-bold text-foreground">
        {title}
        {count !== undefined && ` (${count})`}
      </h2>
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
      {loading && <p className="mt-2 text-sm text-muted-foreground">Loading…</p>}
      {error && <p className="mt-2 text-sm text-destructive">{error.message}</p>}
      {count === 0 && <p className="mt-2 text-sm text-muted-foreground">{empty}</p>}
      <ul className="mt-3 grid gap-3 lg:grid-cols-2">{children}</ul>
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return <li className="rounded-xl border border-border bg-card p-4">{children}</li>;
}
