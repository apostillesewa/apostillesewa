import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { listSubscribersKV, saveSubscriber } from "./lead-store.server";

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string }) =>
    z.object({ email: z.string().trim().email().max(255) }).parse(d),
  )
  .handler(async ({ data }) => {
    let kvOk = false;
    try {
      kvOk = await saveSubscriber(data.email); // Cloudflare KV (env.KV)
    } catch (e) {
      console.error("KV subscriber save failed", e);
    }
    // The database client throws when its secret key is not set, so catch that too.
    let failed: string | null = null;
    try {
      const { error } = await supabaseAdmin
        .from("newsletter_subscribers")
        .upsert({ email: data.email.toLowerCase() }, { onConflict: "email" });
      failed = error?.message ?? null;
    } catch (e) {
      failed = e instanceof Error ? e.message : String(e);
    }
    if (failed && !kvOk) throw new Error(failed);
    return { ok: true };
  });

export const listSubscribers = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }) => {
    assertAdmin(context);
    const byEmail = new Map<string, { id: string; email: string; created_at: string }>();
    // Older sign-ups are in the old database, newer ones in Cloudflare.
    const old = await context.staff.supabase
      ?.from("newsletter_subscribers")
      .select("*")
      .limit(1000);
    if (old?.error) console.error("Old database read failed", old.error.message);
    for (const row of old?.data ?? []) byEmail.set(row.email, row);
    for (const s of await listSubscribersKV()) {
      byEmail.set(s.email, { id: s.email, email: s.email, created_at: s.createdAt });
    }
    return [...byEmail.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
  });
