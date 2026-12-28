// Who may use the admin panel: only people signed in through Cloudflare Access
// whose email is listed in ADMIN_EMAILS (wrangler.jsonc).
import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { accessEmail } from "./access.server";

export type Staff = { userId: string; roles: string[] };

export const requireStaff = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const email = await accessEmail(getRequest());
  if (!email) throw new Error("Unauthorized: please sign in");
  const staff: Staff = { userId: email, roles: ["admin"] };
  return next({ context: { staff } });
});

export function assertAdmin({ staff }: { staff: Staff }) {
  if (!staff.roles.includes("admin")) throw new Error("Forbidden: admin role required");
}

export function assertEditor({ staff }: { staff: Staff }) {
  if (!staff.roles.some((r) => r === "admin" || r === "editor")) {
    throw new Error("Forbidden: editor role required");
  }
}
