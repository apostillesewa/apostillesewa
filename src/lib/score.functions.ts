import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sendTeamAlert } from "./notify.server";
import { saveLead } from "./lead-store.server";
import { CHECKS, CHECK_SLUGS, type CheckSlug } from "./score";
import { summarise } from "./score/common";

export const submitScore = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        country: z.enum(CHECK_SLUGS as [CheckSlug, ...CheckSlug[]]),
        name: z.string().trim().max(100),
        email: z.string().trim().email().max(255),
        phone: z.string().regex(/^\+[1-9][0-9]{0,3} [0-9]{6,14}$/),
        answers: z.record(z.string().max(30), z.string().max(80)),
        consent: z.literal(true),
        website: z.string().max(0), // hidden field that only bots fill
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const check = CHECKS[data.country];
    const saved = await saveLead({
      name: data.name || data.email,
      email: data.email.toLowerCase(),
      phone: data.phone,
      country: check.name,
      message: summarise(check.name, check, data.answers),
      source: "eligibility",
    });
    if (!saved) throw new Error("Could not save your request.");
    const problem = await sendTeamAlert(["New family eligibility lead", `Country: ${check.name}`]);
    if (problem) console.warn("Team alert not sent.", problem);
    return { ok: true };
  });
