// Saved quotes, kept in Cloudflare KV under quote:{number}. Admins only.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import { getKV } from "./lead-store.server";

const text = z.string().max(300);
const QuoteInput = z.object({
  number: z
    .string()
    .regex(/^Q-[A-Z0-9]{6}$/)
    .optional(),
  form: z.object({
    customer: text,
    phone: text,
    country: text,
    document: text,
    time: text,
    days: text,
    note: text,
  }),
  rows: z.array(z.object({ item: text, amount: z.string().max(12) })).max(20),
});

export type SavedQuote = z.infer<typeof QuoteInput> & { number: string; createdAt: string };

async function store(context: Parameters<typeof assertAdmin>[0]) {
  assertAdmin(context);
  const kv = await getKV();
  if (!kv) throw new Error("Quote storage is not available.");
  return kv;
}

export const listQuotes = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }): Promise<SavedQuote[]> => {
    const kv = await store(context);
    const names: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await kv.list({ prefix: "quote:", cursor, limit: 1000 });
      names.push(...page.keys.map((k) => k.name));
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    const rows = await Promise.all(names.map((n) => kv.get(n)));
    return rows
      .flatMap((r) => (r ? [JSON.parse(r) as SavedQuote] : []))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  });

export const saveQuote = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((d: z.input<typeof QuoteInput>) => QuoteInput.parse(d))
  .handler(async ({ data, context }): Promise<SavedQuote> => {
    const kv = await store(context);
    // No 0/O or 1/I/L, so a number is easy to read out on the phone.
    const chars = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
    const number =
      data.number ??
      `Q-${Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => chars[b % chars.length]).join("")}`;
    const raw = data.number ? await kv.get(`quote:${number}`) : null;
    const createdAt = raw ? (JSON.parse(raw) as SavedQuote).createdAt : new Date().toISOString();
    const quote: SavedQuote = { ...data, number, createdAt };
    await kv.put(`quote:${number}`, JSON.stringify(quote));
    return quote;
  });

export const deleteQuote = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((d: { number: string }) =>
    z.object({ number: z.string().regex(/^Q-[A-Z0-9]{6}$/) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await (await store(context)).delete(`quote:${data.number}`);
    return { ok: true };
  });
