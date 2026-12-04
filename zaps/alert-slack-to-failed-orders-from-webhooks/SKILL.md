---
name: alert-slack-to-failed-orders-from-webhooks
description: Build a Zap on Zapier that receives order updates from a store or payment system by webhook and alerts a Slack channel when an order fails, with the order number, the reason, the customer, the amount and a link to the order. Use when an ecommerce or operations team wants failed payments and cancelled orders followed up quickly, and their store can send webhooks.
license: MIT
metadata:
  author: zapier
  summary: "When your store reports a failed or cancelled order by webhook, Slack gets the order number, the reason, the customer, the amount and a link to the order."
  apps: "Webhooks by Zapier, Slack"
  category: "Customer Service & Success"
  job: "Customer support operations"
  source: "https://zapier.com/templates/details/4586c72ed1b4939403768d41d9f40becfb0ec8c88b2effb2d7e8e2c328ed6065"
---

# Notify team members in Slack when an order fails with details and link

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/alert-slack-to-failed-orders-from-webhooks. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** the store POSTs an order update as JSON to the Zap's webhook URL (`webhook`, `hook_v2`). The Zap needs `order_id` and `status`, and also uses `reason`, `customer_name`, `customer_email`, `total` and `currency` when they're sent. An update without `order_id` or `status` fails the run.
2. The Zap checks the status against `FAILED_STATUSES` (failed, payment_failed, declined, cancelled), ignoring case. Any other status finishes with `"alerted": false` and posts nothing.
3. **Slack** posts the alert: the order number and status, the reason, the customer, the amount, and a link built from `ORDER_URL_TEMPLATE`. Blank details are left out. It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                      | Where                               | What goes there                                                                                                                           |
| ---------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `REPLACE_SLACK_CHANNEL_ID`   | `SLACK_CHANNEL_ID` in `config.ts`   | The channel that hears about failed orders. Look up its ID with their Slack connection; for a private channel, invite the Slack app first |
| `REPLACE_ORDER_URL_TEMPLATE` | `ORDER_URL_TEMPLATE` in `config.ts` | The link to one order in their store's admin, with the order number replaced by `{order_id}`                                              |

Also ask what their store calls a failed order and set `FAILED_STATUSES` to match. If the store names the fields differently (`id` instead of `order_id`, say), change `InputSchema` and the names that read it in `workflow.ts`.

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `slack` to the user's Slack connection for the workspace with the channel. The webhook needs no account.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/hook.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Slack `channel_message` action with the user's connection before the first test run, and fix any key in `workflow.ts` that doesn't match. After publishing, give the user the webhook URL to paste into their store's webhook settings, and ask them to send only order events to it.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `SLACK_CHANNEL_ID` set to a test channel the user owns, and this input:

```json
{
  "order_id": 1001,
  "status": "payment_failed",
  "reason": "Card declined",
  "customer_name": "Test Customer",
  "customer_email": "test-customer@example.com",
  "total": "49.00",
  "currency": "usd"
}
```

Confirm the alert reads "Order 1001 payment failed" with the reason, customer, "Amount: 49.00 USD" and a working order link. Running it with `"status": "paid"` finishes with `"alerted": false` and posts nothing. Then set `SLACK_CHANNEL_ID` to the real channel; the user deletes the test post, not the agent.

## Notes

- Anyone with the webhook URL can post to it. Keep it out of shared documents, and rebuild the trigger to get a new URL if it leaks.
- A store that retries a webhook can send the same failure twice, and both get posted.
- **Alternatives:** if the store has its own Zapier app, use its trigger instead of the webhook: Stripe (`stripe`, failed payment), Shopify (`shopify`, new cancelled order) or WooCommerce (`woocommerce`, order). Microsoft Teams (send channel message) in place of Slack.
