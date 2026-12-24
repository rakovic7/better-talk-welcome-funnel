import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { accessRequestSchema } from "./access";

export const requestAccess = createServerFn({ method: "POST" })
  .inputValidator((d) => accessRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const { email, source, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("access_requests").insert({ id, email, source });
    if (error) {
      console.error("access request not stored", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New Beyond Self access request",
        text: `Email: ${email}\nForm: ${source}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `access-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
