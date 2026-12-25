// Same job as integrations/supabase/auth-attacher.ts, but the database library is
// only downloaded when a server function is first called.
import { createMiddleware } from "@tanstack/react-start";

export const attachSupabaseAuthLazy = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const { supabase } = await import("@/integrations/supabase/client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
