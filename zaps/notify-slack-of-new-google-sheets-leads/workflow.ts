import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import {
  SLACK_CHANNEL_ID,
  SHEET_URL,
  NAME_COLUMN,
  EMAIL_COLUMN,
  COMPANY_COLUMN,
  SOURCE_COLUMN,
  NOTES_COLUMN,
} from "./config.ts";

const sdk = createZapierSdk();

// The new row as the Google Sheets trigger delivers it: its row number and each cell by column (COL$A, COL$B, …).
const InputSchema = z.object({ row: z.coerce.number() }).catchall(z.unknown());

const cell = (row: Record<string, unknown>, column: string) => {
  const value = row[column];
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim()
    : "";
};

const workflow = defineDurable(
  "notify-slack-of-new-google-sheets-leads",
  async (ctx, rawInput) => {
    const row = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const name = cell(row, NAME_COLUMN);
    const email = cell(row, EMAIL_COLUMN);
    if (!name && !email) return { notified: false, row: row.row };

    const company = cell(row, COMPANY_COLUMN);
    const source = cell(row, SOURCE_COLUMN);
    const notes = cell(row, NOTES_COLUMN);
    const text = [
      `*New lead:* ${name || email}${company ? ` at ${company}` : ""}`,
      email ? `Email: ${email}` : "",
      source ? `Source: ${source}` : "",
      notes ? `Notes: ${notes}` : "",
      `<${SHEET_URL}|Open the lead sheet> (row ${row.row})`,
    ]
      .filter(Boolean)
      .join("\n");

    const post = await ctx.step("post-new-lead", async () =>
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

    return { notified: true, row: row.row, message: post.data?.[0] ?? null };
  },
);

export default workflow;
