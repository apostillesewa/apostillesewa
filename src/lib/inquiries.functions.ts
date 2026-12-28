import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin, requireStaff } from "@/lib/staff-auth";
import type { Database } from "@/integrations/supabase/types";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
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

    // 1) Primary store: Cloudflare KV (env.KV). Returns null when KV isn't bound (local dev).
    let kvLead: Awaited<ReturnType<typeof saveLead>> = null;
    try {
      kvLead = await saveLead(record);
    } catch (e) {
      console.error("KV lead save failed", e);
    }

    // 2) Mirror to Supabase (keeps the existing admin dashboard working).
    //    Reuse the KV id so the two copies merge into one row in the admin list.
    // The database client throws when its secret key is not set, so catch that too.
    let failed: string | null = null;
    try {
      const { error } = await supabaseAdmin
        .from("inquiries")
        .insert({ ...(kvLead ? { id: kvLead.id } : {}), ...record });
      failed = error?.message ?? null;
    } catch (e) {
      failed = e instanceof Error ? e.message : String(e);
    }
    if (failed && !kvLead) throw new Error(failed); // both stores failed
    if (failed) console.error("Supabase mirror failed", failed);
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
    // Very old requests exist only in the old database. New ones are in Cloudflare.
    type Row = Database["public"]["Tables"]["inquiries"]["Row"];
    let rows: Row[] = [];
    const old = await context.staff.supabase
      ?.from("inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (old?.error) console.error("Old database read failed", old.error.message);
    else rows = old?.data ?? [];
    // Merge leads that only exist in KV (e.g. Supabase was down) — KV wins on status.
    let kvRows: Awaited<ReturnType<typeof listLeads>> = [];
    try {
      kvRows = await listLeads(500);
    } catch (e) {
      console.error("KV list failed", e);
    }
    const byId = new Map(rows.map((r) => [r.id, r]));
    for (const l of kvRows) {
      byId.set(l.id, {
        ...(byId.get(l.id) ?? {}),
        id: l.id,
        name: l.name,
        email: l.email,
        phone: l.phone,
        country: l.country,
        message: l.message,
        source: l.source,
        status: l.status,
        created_at: l.createdAt,
      } as (typeof rows)[number]);
    }
    return [...byId.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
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
    const old = await context.staff.supabase
      ?.from("inquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    let kvOk = false;
    try {
      kvOk = await setLeadStatus(data.id, data.status);
    } catch (e) {
      console.error("KV status update failed", e);
    }
    if (!kvOk && (!old || old.error)) {
      throw new Error(old?.error?.message ?? "Could not update this request.");
    }
    return { ok: true };
  });
