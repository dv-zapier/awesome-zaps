import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import { SLACK_CHANNEL_ID, UPDATE_TEXT, SOCIAL_LINKS } from "./config.ts";

const sdk = createZapierSdk();

// Schedule by Zapier sends the time it fired; the post only needs to know it ran.
const InputSchema = z.object({}).loose();

const workflow = defineDurable(
  "post-weekly-social-media-updates-to-slack-channel",
  async (ctx, rawInput) => {
    InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );

    const weekOf = await ctx.step("capture-week-of", async () =>
      new Date().toISOString().slice(0, 10),
    );

    const links = SOCIAL_LINKS.map(({ label, url }) => `• <${url}|${label}>`);
    const text = [
      `*Social media update, week of ${weekOf}*`,
      UPDATE_TEXT,
      ...links,
    ].join("\n");

    const post = await ctx.step("post-weekly-update", async () =>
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

    return { weekOf, posted: true, message: post.data?.[0] ?? null };
  },
);

export default workflow;
