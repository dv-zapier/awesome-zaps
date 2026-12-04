import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import { ANNOUNCE_CHANNEL_ID } from "./config.ts";

const sdk = createZapierSdk();

// The new channel as the Slack trigger delivers it, with its creator filled in.
const InputSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    creator: z
      .object({
        id: z.string().nullable().optional(),
        name: z.string().nullable().optional(),
        real_name: z.string().nullable().optional(),
      })
      .loose()
      .nullable()
      .optional(),
  })
  .loose();

const workflow = defineDurable(
  "announce-new-slack-channels-and-their-creators",
  async (ctx, rawInput) => {
    const channel = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const creator = channel.creator?.id
      ? `<@${channel.creator.id}> (${channel.creator.real_name || channel.creator.name})`
      : "someone";
    const text = [
      `New channel: <#${channel.id}|${channel.name}>, created by ${creator}.`,
      `Join if it's relevant to your work.`,
    ].join("\n");

    const post = await ctx.step("announce-new-channel", async () =>
      sdk.runAction({
        appKey: "slack",
        actionType: "write",
        actionKey: "channel_message",
        connection: "slack",
        inputs: {
          channel: ANNOUNCE_CHANNEL_ID,
          text,
          as_bot: "yes",
          link_names: "no",
          unfurl: "no",
        },
      }),
    );

    return { announced: channel.name, message: post.data?.[0] ?? null };
  },
);

export default workflow;
