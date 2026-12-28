// People who submit documents for customers, remembered for authority letters.
// Kept in Cloudflare KV and only handed to signed-in admins.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import { getKV } from "./lead-store.server";

const KEY = "admin:representatives";

const Representative = z.object({
  name: z.string().trim().min(1).max(120),
  idType: z.string().trim().min(1).max(40),
  idNumber: z.string().trim().min(1).max(60),
});
export type Representative = z.infer<typeof Representative>;

async function store(context: Parameters<typeof assertAdmin>[0]) {
  assertAdmin(context);
  const kv = await getKV();
  if (!kv) throw new Error("Storage is not available.");
  return kv;
}

const read = async (kv: Awaited<ReturnType<typeof store>>) =>
  JSON.parse((await kv.get(KEY)) ?? "[]") as Representative[];

export const listRepresentatives = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }) => read(await store(context)));

export const saveRepresentative = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((d: Representative) => Representative.parse(d))
  .handler(async ({ data, context }) => {
    const kv = await store(context);
    // Newest first; saving the same name again replaces the old details.
    const others = (await read(kv)).filter((r) => r.name !== data.name);
    const list = [data, ...others].slice(0, 10);
    await kv.put(KEY, JSON.stringify(list));
    return list;
  });

export const deleteRepresentative = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((d: { name: string }) => z.object({ name: z.string().max(120) }).parse(d))
  .handler(async ({ data, context }) => {
    const kv = await store(context);
    const list = (await read(kv)).filter((r) => r.name !== data.name);
    await kv.put(KEY, JSON.stringify(list));
    return list;
  });
