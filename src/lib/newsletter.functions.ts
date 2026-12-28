import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import { listSubscribersKV, saveSubscriber } from "./lead-store.server";

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string }) =>
    z.object({ email: z.string().trim().email().max(255) }).parse(d),
  )
  .handler(async ({ data }) => {
    if (!(await saveSubscriber(data.email))) throw new Error("Could not subscribe.");
    return { ok: true };
  });

export const listSubscribers = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }) => {
    assertAdmin(context);
    const subscribers = await listSubscribersKV();
    return subscribers
      .map((s) => ({ id: s.email, email: s.email, created_at: s.createdAt }))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  });
