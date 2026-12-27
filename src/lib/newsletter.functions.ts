import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { saveSubscriber } from "./lead-store.server";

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
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: roles } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin");
    if (!roles || roles.length === 0) throw new Error("Forbidden");
    const { data, error } = await context.supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw new Error(error.message);
    return data ?? [];
  });
