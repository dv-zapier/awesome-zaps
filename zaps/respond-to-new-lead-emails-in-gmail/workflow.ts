import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import { REPLY_TEMPLATE, SENDER_NAME, SKIP_SENDER_PATTERN } from "./config.ts";

const sdk = createZapierSdk();

// The matching email as the Gmail search trigger delivers it.
const InputSchema = z
  .object({
    message_id: z.string(),
    thread_id: z.string(),
    subject: z.string().nullable().optional(),
    from: z
      .object({
        name: z.string().nullable().optional(),
        email: z.string().nullable().optional(),
      })
      .loose(),
  })
  .loose();

function firstName(name: string | null | undefined): string {
  return (name ?? "").trim().split(/\s+/)[0] || "there";
}

const workflow = defineDurable(
  "respond-to-new-lead-emails-in-gmail",
  async (ctx, rawInput) => {
    const input = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const subject = input.subject ?? "";
    const leadEmail = input.from.email ?? "";

    if (!leadEmail || new RegExp(SKIP_SENDER_PATTERN, "i").test(leadEmail)) {
      return { skipped: true, reason: "automated-sender", from: leadEmail };
    }
    if (/^\s*re:/i.test(subject)) {
      return { skipped: true, reason: "reply-thread", from: leadEmail };
    }

    const body = REPLY_TEMPLATE.replace(
      /\{first_name\}/g,
      firstName(input.from.name),
    )
      .replace(/\{subject\}/g, subject)
      .replace(/\{sender_name\}/g, SENDER_NAME);

    const reply = await ctx.step("reply-to-lead", async () =>
      sdk.runAction({
        appKey: "gmail",
        actionType: "write",
        actionKey: "reply_to_message",
        connection: "gmail",
        inputs: {
          thread_id: input.thread_id,
          to: [leadEmail],
          from_name: SENDER_NAME,
          body,
          body_type: "plain",
        },
      }),
    );

    return {
      replied: true,
      to: leadEmail,
      threadId: input.thread_id,
      reply: reply.data?.[0] ?? null,
    };
  },
);

export default workflow;
