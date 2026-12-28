import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import { sendTeamAlert } from "./notify.server";
import { saveLead, listLeads, setLeadStatus } from "./lead-store.server";

const InquiryInput = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  country: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  source: z
    .enum(["contact", "screening", "country", "path-finder", "newsletter", "nrn-desk"])
    .default("contact"),
});

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => InquiryInput.parse(d))
  .handler(async ({ data }) => {
    const record = {
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      country: data.country || null,
      message: data.message || null,
      source: data.source,
    };

    // Stored in Cloudflare KV. Fail loudly so the visitor knows to try again.
    if (!(await saveLead(record))) throw new Error("Could not save your request.");
    // No name, phone or message: those stay in the admin panel.
    const problem = await sendTeamAlert([
      "New website request",
      `From: ${record.source} form`,
      ...(record.country ? [`Country: ${record.country}`] : []),
    ]);
    if (problem) console.warn("Team alert not sent.", problem);
    return { ok: true };
  });

export const testTeamAlert = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .handler(async ({ context }) => {
    assertAdmin(context);
    return { problem: await sendTeamAlert(["Test alert: your website alerts are working."]) };
  });

export const listInquiries = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async ({ context }) => {
    assertAdmin(context);
    const leads = await listLeads(500);
    return leads
      .map(({ createdAt, ...lead }) => ({ ...lead, created_at: createdAt }))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  });

export const updateInquiryStatus = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((d: { id: string; status: "new" | "in_progress" | "closed" }) =>
    z
      .object({
        id: z.string().uuid(),
        status: z.enum(["new", "in_progress", "closed"]),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    assertAdmin(context);
    if (!(await setLeadStatus(data.id, data.status))) {
      throw new Error("Could not update this request.");
    }
    return { ok: true };
  });
