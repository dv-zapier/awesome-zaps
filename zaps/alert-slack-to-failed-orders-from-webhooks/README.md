# Notify team members in Slack when an order fails with details and link

When your store or payment system reports a failed or cancelled order by webhook, your team's Slack channel gets the order number, the reason, the customer, the amount and a link to open the order. Successful orders are ignored.

**Apps:** Webhooks by Zapier, Slack

**Based on:** [Notify team members in Slack when an order fails with details and link](https://zapier.com/templates/details/4586c72ed1b4939403768d41d9f40becfb0ec8c88b2effb2d7e8e2c328ed6065) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/alert-slack-to-failed-orders-from-webhooks

The agent follows `SKILL.md`: it asks which channel to alert, how to link to an order and which statuses count as failed, then builds, tests and turns on the Zap in your account and gives you the webhook URL for your store.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Email the customer:** send a "your payment didn't go through" email with a link to retry.
- **Track the follow-up:** log each failed order in a Google Sheet with who picked it up.
- **Escalate big orders:** mention the on-call person when the amount is over a threshold.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the channel, the order link and which statuses raise an alert
- `connections/`: the account it uses (`slack`)
- `triggers/`: what starts it
