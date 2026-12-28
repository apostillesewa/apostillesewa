import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getMyRoles } from "@/lib/auth.functions";
import { sanitizeRedirect } from "@/lib/safe-redirect";

export const Route = createFileRoute("/_authenticated")({
  // The password session lives in localStorage, which does not exist during SSR.
  ssr: false,
  beforeLoad: async ({ location }) => {
    // Signed in with email and password?
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
    if (data.user) return;
    // Signed in through Cloudflare?
    const signedIn = await getMyRoles().then(
      () => true,
      () => false,
    );
    if (!signedIn) {
      throw redirect({ to: "/login", search: { redirect: sanitizeRedirect(location.pathname) } });
    }
  },
  component: () => <Outlet />,
});
