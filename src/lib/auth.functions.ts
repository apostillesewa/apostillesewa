import { createServerFn } from "@tanstack/react-start";
import { requireStaff } from "@/lib/staff-auth";

export const getMyRoles = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }) => {
    const { userId, roles, via } = context.staff;
    return { userId, roles, via };
  });
