---
name: respond-to-new-lead-emails-in-gmail
description: Build a Zap on Zapier that replies in the same Gmail thread to every new lead email matching a search, with a short personalized message signed by the user. Use when a salesperson or small team wants every inbound inquiry acknowledged within minutes, without writing each reply by hand.
license: MIT
metadata:
  author: zapier
  summary: "When a new lead email lands in Gmail, the lead gets a personal reply in the same thread within minutes, signed by you."
  apps: "Gmail"
  category: "Sales"
  job: "Lead management"
  source: "https://zapier.com/templates/details/943f7070e5999603f02d6f59d4b3c0b2943c4dc365b23559bd742703374f434c"
---

# Respond to new lead emails in Gmail with a personalized message

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/respond-to-new-lead-emails-in-gmail. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** a new email matches the user's Gmail search for lead emails (`gmail`, `search`).
2. The Zap skips the email when the sender looks automated (`SKIP_SENDER_PATTERN`: no-reply, mailer-daemon, notification addresses) or the subject starts with "Re:", so it never answers a robot or a thread that's already going.
3. **Gmail** replies in the email's thread, to the sender, with `REPLY_TEMPLATE` filled in: the lead's first name ("there" when the email has none), their subject, and `SENDER_NAME` as the signature. The reply is plain text.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting               | Where                           | What goes there                                                                                                                                           |
| --------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REPLACE_SENDER_NAME` | `SENDER_NAME` in `config.ts`    | How replies are signed, such as "Dana from Acme"                                                                                                          |
| `REPLACE_LEAD_SEARCH` | `query` in `triggers/search.ts` | A Gmail search that matches only lead emails, such as `to:sales@example.com in:inbox -from:me`. Keep `in:inbox -from:me` so the Zap's replies never match |

Also show them `REPLY_TEMPLATE` in `config.ts` and offer to reword it in their voice.

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `gmail` to the user's Gmail connection for the inbox that receives lead emails. Replies go out from that address.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/search.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Gmail `reply_to_message` action and the `search` trigger's fields with the user's connection before the first test run, and fix any key in `workflow.ts` or `triggers/search.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with an email the user sent themselves from another address, so the reply lands with them and not a real lead. Swap in that email's `message_id` and `thread_id`; this sample shows the shape:

```json
{
  "message_id": "19a0c0ffee000001",
  "thread_id": "19a0c0ffee000001",
  "subject": "Pricing inquiry for 20 seats",
  "from": { "name": "Test Lead", "email": "test-lead@example.com" }
}
```

Confirm the reply sits in the same thread, starts "Hi Test," and ends with `SENDER_NAME`. Running it with `"from": { "email": "no-reply@example.com" }` finishes with `"replied": false` and sends nothing.

## Notes

- The reply is the same template for every lead, filled with their name and subject. For a reply that answers what the lead actually asked, add an AI by Zapier step that drafts the body from the email text, and an approval step if a person should read it first.
- Gmail's search runs every few minutes, so replies go out within minutes, not instantly.
- **Alternatives:** Microsoft Outlook (`microsoft-outlook`, new email matching a search, then reply to email) works the same way for Microsoft 365 inboxes. To log each lead as well, add HubSpot, Pipedrive or Salesforce "create or update contact" after the reply.
