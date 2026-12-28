import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { getMyRoles } from "@/lib/auth.functions";

export const Route = createFileRoute("/_authenticated")({
  // The check runs in the browser, which holds the Cloudflare sign-in.
  ssr: false,
  beforeLoad: async () => {
    const signedIn = await getMyRoles().then(
      () => true,
      () => false,
    );
    if (!signedIn) throw redirect({ to: "/login" });
  },
  component: () => <Outlet />,
});
