import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { LogoMark } from "@/components/site/Logo";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Admin Login — Apostille Sewa" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-card">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Apostille Sewa">
          <LogoMark className="h-9 w-9" />
          <span className="text-base font-extrabold tracking-tight">
            Apostille<span className="font-normal text-primary"> Sewa</span>
          </span>
        </Link>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">Admin sign in</h1>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-success" /> Restricted area · staff only
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Cloudflare will email a one-time code to an approved staff address.
        </p>
        {/* A full page load, so Cloudflare can ask for the code. */}
        <a
          href="/admin"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant"
        >
          Sign in <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
