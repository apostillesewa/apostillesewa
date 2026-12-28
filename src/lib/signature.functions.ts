// The CEO's signature for quotes. Kept in Cloudflare KV, never in the code or public files,
// and only handed to signed-in admins.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { getKV } from "./lead-store.server";

const KEY = "admin:signature";

async function store({ supabase, userId }: { supabase: SupabaseClient<Database>; userId: string }) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Forbidden: admin role required");
  const kv = await getKV();
  if (!kv) throw new Error("Signature storage is not available.");
  return kv;
}

export const getSignature = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => (await store(context)).get(KEY));

export const saveSignature = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { image: string }) =>
    z
      .object({
        image: z
          .string()
          .max(400_000)
          .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await (await store(context)).put(KEY, data.image);
    return data.image;
  });
