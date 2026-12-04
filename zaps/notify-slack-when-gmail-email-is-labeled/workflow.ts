import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import { SLACK_CHANNEL_ID, PREVIEW_LENGTH } from "./config.ts";

const sdk = createZapierSdk();

// The labeled email as the Gmail trigger delivers it.
const InputSchema = z
  .object({
    message_id: z.string(),
    subject: z.string().nullable().optional(),
    message_url: z.string().nullable().optional(),
    from: z
      .object({
        name: z.string().nullable().optional(),
        email: z.string().nullable().optional(),
      })
      .loose()
      .nullable()
      .optional(),
    raw: z
      .object({ snippet: z.string().nullable().optional() })
      .loose()
      .nullable()
      .optional(),
  })
  .loose();

const workflow = defineDurable(
  "notify-slack-when-gmail-email-is-labeled",
  async (ctx, rawInput) => {
    const email = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const sender = email.from?.name || email.from?.email || "Unknown sender";
    const preview = (email.raw?.snippet ?? "").slice(0, PREVIEW_LENGTH);
    const text = [
      `*${email.subject || "(no subject)"}*`,
      `From ${sender}${email.from?.email && email.from.name ? ` <${email.from.email}>` : ""}`,
      preview ? `> ${preview}` : "",
      email.message_url ? `<${email.message_url}|Open in Gmail>` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const post = await ctx.step("share-labeled-email", async () =>
      sdk.runAction({
        appKey: "slack",
        actionType: "write",
        actionKey: "channel_message",
        connection: "slack",
        inputs: {
          channel: SLACK_CHANNEL_ID,
          text,
          as_bot: "yes",
          link_names: "no",
          unfurl: "no",
        },
      }),
    );

    return { shared: email.message_id, message: post.data?.[0] ?? null };
  },
);

export default workflow;
