// Who may use the admin panel. Accepts a Cloudflare Access sign-in or, for now,
// the older email and password sign-in.
import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { accessEmail } from "./access.server";

export type Staff = {
  userId: string;
  roles: string[];
  via: "cloudflare" | "password";
  /** The old database, when this browser still has a password sign-in. */
  supabase: SupabaseClient<Database> | null;
};

async function identify(): Promise<Staff> {
  const request = getRequest();
  const token = request.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const supabase =
    token && url && publishableKey
      ? createClient<Database>(url, publishableKey, {
          global: { headers: { Authorization: `Bearer ${token}` } },
          auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
        })
      : null;

  const email = await accessEmail(request);
  if (email) return { userId: email, roles: ["admin"], via: "cloudflare", supabase };

  if (!supabase || !token) throw new Error("Unauthorized: please sign in");
  const { data, error } = await supabase.auth.getClaims(token);
  const userId = data?.claims?.sub;
  if (error || !userId) throw new Error("Unauthorized: please sign in");
  const roles = await supabase.from("user_roles").select("role").eq("user_id", userId);
  if (roles.error) throw new Error(roles.error.message);
  return {
    userId,
    roles: (roles.data ?? []).map((r) => r.role as string),
    via: "password",
    supabase,
  };
}

export const requireStaff = createMiddleware({ type: "function" }).server(async ({ next }) =>
  next({ context: { staff: await identify() } }),
);

export function assertAdmin({ staff }: { staff: Staff }) {
  if (!staff.roles.includes("admin")) throw new Error("Forbidden: admin role required");
}

export function assertEditor({ staff }: { staff: Staff }) {
  if (!staff.roles.some((r) => r === "admin" || r === "editor")) {
    throw new Error("Forbidden: editor role required");
  }
}
