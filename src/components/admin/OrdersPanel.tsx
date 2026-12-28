import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { deleteOrder, listOrders, saveOrder } from "@/lib/orders.functions";
import { ORDER_STATUSES, formatOrderDate, type Order, type OrderStatus } from "@/lib/orders";
import { SITE_URL } from "@/lib/contact";
import { whatsappDigits } from "@/lib/review-request";
import { printReceipt } from "./receipt";
import { ToolButtons, type OpenTool } from "./ToolButtons";

const input = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm";
const button = "rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted";
const primary =
  "rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-60";

const EMPTY = {
  customer: "",
  phone: "",
  country: "",
  document: "",
  total: "",
  status: "received",
  note: "",
};

/** Details carried over from a website request. */
export type OrderDraft = Pick<typeof EMPTY, "customer" | "phone" | "country" | "document"> & {
  total?: string;
};

/** An empty box means "not entered", which is different from zero. */
const amount = (value: string) => (value === "" ? undefined : Number(value));

export function OrdersPanel({
  draft,
  initialSearch = "",
  onCreated,
  onOpenTool,
}: {
  draft?: OrderDraft;
  initialSearch?: string;
  onCreated?: () => void;
  onOpenTool: OpenTool;
}) {
  const fetchAll = useServerFn(listOrders);
  const save = useServerFn(saveOrder);
  const remove = useServerFn(deleteOrder);
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => fetchAll(),
  });
  const [form, setForm] = useState({ ...EMPTY, ...draft });
  const [search, setSearch] = useState(initialSearch);

  // Update the list from the saved record: storage can take a minute to list it.
  const put = (o: Order): void => {
    qc.setQueryData<Order[]>(["admin-orders"], (rows = []) => [
      o,
      ...rows.filter((r) => r.ref !== o.ref),
    ]);
  };

  const create = useMutation({
    mutationFn: () =>
      save({ data: { ...form, total: amount(form.total), status: form.status as OrderStatus } }),
    onSuccess: (o) => {
      put(o);
      setForm(EMPTY);
      setSearch(o.ref);
      onCreated?.();
    },
  });

  const shown = (data ?? []).filter((o) =>
    `${o.ref} ${o.customer} ${o.country}`.toLowerCase().includes(search.toLowerCase()),
  );
  const field = (key: keyof typeof EMPTY, label: string, required = false, type = "text") => (
    <label className="block text-xs font-semibold">
      {label}
      <input
        className={`${input} mt-1 font-normal`}
        value={form[key]}
        type={type}
        min={type === "number" ? 0 : undefined}
        required={required}
        maxLength={key === "note" ? 300 : 60}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate();
        }}
        className="rounded-xl border border-border bg-card p-5"
      >
        <h2 className="text-lg font-bold text-foreground">New order</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {field("customer", "Customer (only your team sees this)")}
          {field("phone", "Customer WhatsApp (only your team sees this)")}
          {field("country", "Destination country", true)}
          {field("document", "Document", true)}
          {field("total", "Agreed total in NPR (only your team sees this)", false, "number")}
        </div>
        <button className={`${primary} mt-3`} disabled={create.isPending}>
          {create.isPending ? "Saving…" : "Create reference number"}
        </button>
        {create.error && <p className="mt-2 text-xs text-destructive">{create.error.message}</p>}
      </form>

      <input
        className={input}
        aria-label="Search orders"
        placeholder="Search by reference, customer or country"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && <p className="text-sm text-destructive">{error.message}</p>}
      {data && !shown.length && <p className="text-sm text-muted-foreground">No orders found.</p>}
      <ul className="space-y-3">
        {shown.map((o) => (
          <OrderRow
            key={o.ref}
            order={o}
            onOpenTool={onOpenTool}
            onSave={async (next) => put(await save({ data: next }))}
            onDelete={async () => {
              await remove({ data: { ref: o.ref } });
              qc.setQueryData<Order[]>(["admin-orders"], (rows = []) =>
                rows.filter((r) => r.ref !== o.ref),
              );
            }}
          />
        ))}
      </ul>
    </div>
  );
}

function OrderRow({
  order,
  onSave,
  onDelete,
  onOpenTool,
}: {
  order: Order;
  onOpenTool: OpenTool;
  onSave: (next: Order) => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [note, setNote] = useState(order.note);
  const [total, setTotal] = useState(order.total?.toString() ?? "");
  const [paid, setPaid] = useState(order.paid?.toString() ?? "");
  const [message, setMessage] = useState("");
  const changed =
    status !== order.status ||
    note !== order.note ||
    amount(total) !== order.total ||
    amount(paid) !== order.paid;
  const due = (amount(total) ?? 0) - (amount(paid) ?? 0);
  const link = `${SITE_URL}/track?ref=${order.ref}`;
  const share = `Apostille Sewa: your reference number is ${order.ref}. Check the status here: ${link}\n\nतपाईंको रेफरेन्स नम्बर ${order.ref} हो। कागजातको अवस्था माथिको लिङ्कमा हेर्नुहोस्।`;

  const run = async (work: () => Promise<void>, done: string) => {
    setMessage("Saving…");
    try {
      await work();
      setMessage(done);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Something went wrong.");
    }
  };

  return (
    <li className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-bold text-foreground">
        {order.ref} · {order.customer || "No customer name"}
      </p>
      <p className="text-xs text-muted-foreground">
        {order.document} · {order.country} · updated{" "}
        {formatOrderDate(order.history[order.history.length - 1].at)}
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <select
          className={input}
          aria-label={`Status of ${order.ref}`}
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
        >
          {ORDER_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <input
          className={input}
          aria-label={`Message to the customer for ${order.ref}`}
          placeholder="Message the customer can see (no personal details)"
          maxLength={300}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <div className="mt-2 grid items-end gap-2 sm:grid-cols-3">
        <label className="text-xs font-semibold">
          Agreed total (NPR)
          <input
            className={`${input} mt-1 font-normal`}
            type="number"
            min={0}
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />
        </label>
        <label className="text-xs font-semibold">
          Paid so far (NPR)
          <input
            className={`${input} mt-1 font-normal`}
            type="number"
            min={0}
            value={paid}
            onChange={(e) => setPaid(e.target.value)}
          />
        </label>
        {total !== "" && (
          <p className={`text-sm font-bold ${due > 0 ? "text-destructive" : "text-foreground"}`}>
            {due > 0
              ? `Balance due: NPR ${due.toLocaleString("en-IN")}`
              : due < 0
                ? `Paid NPR ${(-due).toLocaleString("en-IN")} more than the total`
                : "Paid in full"}
          </p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          className={primary}
          disabled={!changed}
          onClick={() =>
            run(
              () => onSave({ ...order, status, note, total: amount(total), paid: amount(paid) }),
              "Saved",
            )
          }
        >
          Save update
        </button>
        {Boolean(order.paid) && (
          <button
            className={button}
            disabled={changed}
            onClick={() => {
              if (!printReceipt(order)) setMessage("Allow pop-ups for this site, then try again.");
            }}
          >
            Print receipt
          </button>
        )}
        <a
          className={button}
          target="_blank"
          rel="noreferrer"
          href={`https://wa.me/${whatsappDigits(order.phone ?? "") ?? ""}?text=${encodeURIComponent(share)}`}
        >
          Send on WhatsApp
        </a>
        <ToolButtons
          className={button}
          onOpen={onOpenTool}
          person={{
            customer: order.customer,
            phone: order.phone ?? "",
            country: order.country,
            document: order.document,
          }}
        />
        <button
          className={`${button} text-destructive`}
          onClick={() => {
            if (confirm(`Delete order ${order.ref}?`)) run(onDelete, "Deleted");
          }}
        >
          Delete
        </button>
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {message}
        </span>
      </div>
    </li>
  );
}
