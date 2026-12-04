import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

import {
  SLACK_CHANNEL_ID,
  FAILED_STATUSES,
  ORDER_URL_TEMPLATE,
} from "./config.ts";

const sdk = createZapierSdk();

// The order update the store POSTs to the webhook.
const InputSchema = z
  .object({
    order_id: z.coerce.string(),
    status: z.string(),
    reason: z.string().nullable().optional(),
    customer_name: z.string().nullable().optional(),
    customer_email: z.string().nullable().optional(),
    total: z.coerce.string().nullable().optional(),
    currency: z.string().nullable().optional(),
  })
  .loose();

const workflow = defineDurable(
  "alert-slack-to-failed-orders-from-webhooks",
  async (ctx, rawInput) => {
    const order = InputSchema.parse(
      typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput,
    );
    const status = order.status.toLowerCase();
    if (!FAILED_STATUSES.includes(status)) {
      return { alerted: false, orderId: order.order_id, status };
    }

    const customer = [order.customer_name, order.customer_email]
      .filter(Boolean)
      .join(", ");
    const amount = order.total
      ? `${order.total}${order.currency ? ` ${order.currency.toUpperCase()}` : ""}`
      : "";
    const link = ORDER_URL_TEMPLATE.replace(
      "{order_id}",
      encodeURIComponent(order.order_id),
    );
    const text = [
      `:rotating_light: *Order ${order.order_id} ${status.replace(/_/g, " ")}*`,
      order.reason ? `Reason: ${order.reason}` : "",
      customer ? `Customer: ${customer}` : "",
      amount ? `Amount: ${amount}` : "",
      `<${link}|Open the order>`,
    ]
      .filter(Boolean)
      .join("\n");

    const post = await ctx.step("alert-failed-order", async () =>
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

    return {
      alerted: true,
      orderId: order.order_id,
      status,
      message: post.data?.[0] ?? null,
    };
  },
);

export default workflow;
