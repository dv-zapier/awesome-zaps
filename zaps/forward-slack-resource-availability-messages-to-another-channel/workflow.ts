import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import { NOTIFY_CHANNEL_ID, AVAILABILITY_KEYWORDS } from "./config.ts";

const sdk = createZapierSdk();

// The new channel message as the Slack trigger delivers it.
const InputSchema = z
  .object({
    ts: z.string(),
    text: z.string().nullable().optional(),
    permalink: z.string().nullable().optional(),
    user: z
      .object({
        name: z.string().nullable().optional(),
        real_name: z.string().nullable().optional(),
      })
      .loose()
      .nullable()
      .optional(),
    channel: z
      .object({ name: z.string().nullable().optional() })
      .loose()
      .nullable()
      .optional(),
  })
  .loose();

const workflow = defineDurable(
  "forward-slack-resource-availability-messages-to-another-channel",
  async (ctx, rawInput) => {
    const input = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const text = input.text ?? "";
    const lowered = text.toLowerCase();
    const keyword = AVAILABILITY_KEYWORDS.find((word) =>
      lowered.includes(word.toLowerCase()),
    );
    if (!keyword) return { forwarded: false, ts: input.ts };

    const author = input.user?.real_name || input.user?.name || "Someone";
    const source = input.channel?.name ? ` in #${input.channel.name}` : "";
    const notice = [
      `*${author}* posted a resource availability update${source}:`,
      `> ${text.split("\n").join("\n> ")}`,
      input.permalink ? `<${input.permalink}|Open the original message>` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const post = await ctx.step("notify-availability-channel", async () =>
      sdk.runAction({
        appKey: "slack",
        actionType: "write",
        actionKey: "channel_message",
        connection: "slack",
        inputs: {
          channel: NOTIFY_CHANNEL_ID,
          text: notice,
          as_bot: "yes",
          link_names: "no",
          unfurl: "no",
        },
      }),
    );

    return {
      forwarded: true,
      keyword,
      ts: input.ts,
      message: post.data?.[0] ?? null,
    };
  },
);

export default workflow;
