import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import {
  SPREADSHEET_ID,
  WORKSHEET_ID,
  POSTED_AT_COLUMN,
  AUTHOR_COLUMN,
  TEXT_COLUMN,
  LINK_COLUMN,
} from "./config.ts";

const sdk = createZapierSdk();

// The new channel message as the Slack trigger delivers it.
const InputSchema = z
  .object({
    ts: z.string(),
    ts_time: z.string().nullable().optional(),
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
  })
  .loose();

const workflow = defineDurable(
  "log-slack-channel-messages-to-google-sheets",
  async (ctx, rawInput) => {
    const input = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const postedAt =
      input.ts_time ?? new Date(Number(input.ts) * 1000).toISOString();
    const author = input.user?.real_name || input.user?.name || "";

    const row = await ctx.step("log-message-row", async () =>
      sdk.runAction({
        appKey: "google-sheets",
        actionType: "write",
        actionKey: "add_row",
        connection: "google-sheets",
        inputs: {
          spreadsheet: SPREADSHEET_ID,
          worksheet: WORKSHEET_ID,
          [POSTED_AT_COLUMN]: postedAt,
          [AUTHOR_COLUMN]: author,
          [TEXT_COLUMN]: input.text ?? "",
          [LINK_COLUMN]: input.permalink ?? "",
        },
      }),
    );

    return { ts: input.ts, postedAt, author, row: row.data?.[0] ?? null };
  },
);

export default workflow;
