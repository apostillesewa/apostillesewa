// Order tracking records live in Cloudflare KV under order:{ref}.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { getKV } from "./lead-store.server";
import { ORDER_STATUSES, normalizeRef, type Order, type PublicOrder } from "./orders";

const StatusId = z.enum(ORDER_STATUSES.map((s) => s.id) as [Order["status"], ...Order["status"][]]);

async function store() {
  const kv = await getKV();
  if (!kv) throw new Error("Order storage is not available.");
  return kv;
}

type AuthContext = { supabase: SupabaseClient<Database>; userId: string };

async function assertAdmin({ supabase, userId }: AuthContext) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Forbidden: admin role required");
}

function newRef() {
  // No 0/O or 1/I/L, so a reference is easy to read out on the phone.
  const chars = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return `AS-${Array.from(bytes, (b) => chars[b % chars.length]).join("")}`;
}

export const trackOrder = createServerFn({ method: "POST" })
  .inputValidator((d: { ref: string }) => z.object({ ref: z.string().max(40) }).parse(d))
  .handler(async ({ data }): Promise<PublicOrder | null> => {
    const kv = await store();
    const raw = await kv.get(`order:${normalizeRef(data.ref)}`);
    if (!raw) return null;
    const { ref, country, document, status, note, history } = JSON.parse(raw) as Order;
    return { ref, country, document, status, note, history };
  });

export const listOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<Order[]> => {
    await assertAdmin(context);
    const kv = await store();
    const names: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await kv.list({ prefix: "order:", cursor, limit: 1000 });
      names.push(...page.keys.map((k) => k.name));
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    const rows = await Promise.all(names.map((n) => kv.get(n)));
    const last = (o: Order) => o.history[o.history.length - 1]?.at ?? "";
    return rows
      .flatMap((r) => (r ? [JSON.parse(r) as Order] : []))
      .sort((a, b) => last(b).localeCompare(last(a)));
  });

const OrderInput = z.object({
  ref: z.string().max(40).optional(),
  customer: z.string().trim().max(200),
  phone: z.string().trim().max(30).optional(),
  total: z.number().min(0).max(100_000_000).optional(),
  paid: z.number().min(0).max(100_000_000).optional(),
  country: z.string().trim().min(1).max(60),
  document: z.string().trim().min(1).max(120),
  status: StatusId,
  note: z.string().trim().max(300),
});

export const saveOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: z.input<typeof OrderInput>) => OrderInput.parse(d))
  .handler(async ({ data, context }): Promise<Order> => {
    await assertAdmin(context);
    const kv = await store();
    const ref = data.ref ? normalizeRef(data.ref) : newRef();
    const raw = data.ref ? await kv.get(`order:${ref}`) : null;
    if (data.ref && !raw) throw new Error("Order not found.");
    const history = raw ? (JSON.parse(raw) as Order).history : [];
    if (history[history.length - 1]?.status !== data.status) {
      history.push({ status: data.status, at: new Date().toISOString() });
    }
    const order: Order = { ...data, ref, history };
    await kv.put(`order:${ref}`, JSON.stringify(order));
    return order;
  });

export const deleteOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { ref: string }) => z.object({ ref: z.string().max(40) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const kv = await store();
    await kv.delete(`order:${normalizeRef(data.ref)}`);
    return { ok: true };
  });
