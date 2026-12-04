---
name: notify-slack-when-gmail-email-is-labeled
description: Build a Zap on Zapier that shares an email with a Slack channel whenever the user adds a chosen Gmail label to it, posting the subject, sender, a preview and a link to the email. Use when someone reads an inbox the team depends on (facilities, vendors, partners) and wants one click to pass an email on.
license: MIT
metadata:
  author: zapier
  summary: "Add a Gmail label to an email and your team's Slack channel gets its subject, sender, a preview and a link to open it."
  apps: "Gmail, Slack"
  category: "Personal Productivity"
  job: "Email management"
  source: "https://zapier.com/templates/details/cc869b07596b80beafc3a3ff659b0df5688bea8b470956b0b1744297a726faca"
---

# Notify team channel in Slack when specific email is labeled in Gmail

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/notify-slack-when-gmail-email-is-labeled. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** the user adds the chosen label to an email in Gmail (`gmail`, `label_message_v2`). Other labels, stars included, don't start it.
2. **Slack** posts to the channel: the subject in bold, who sent it, the first `PREVIEW_LENGTH` (200) characters of Gmail's preview as a quote, and a link that opens the email in Gmail. It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                    | Where                                      | What goes there                                                                                                                         |
| -------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `REPLACE_GMAIL_LABEL_ID`   | `label_ids` in `triggers/labeled-email.ts` | The label that means "share with the team". Suggest creating one, such as "Share with team"; look up its ID with their Gmail connection |
| `REPLACE_SLACK_CHANNEL_ID` | `SLACK_CHANNEL_ID` in `config.ts`          | The channel that gets the emails. Look up its ID with their Slack connection                                                            |

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `gmail` to the user's Gmail connection for the inbox they label in, and `slack` to their Slack connection for the workspace with the channel.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/labeled-email.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the `label_message_v2` trigger's fields and the Slack `channel_message` action with the user's connections before the first test run, and fix any key in `workflow.ts` or `triggers/labeled-email.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `SLACK_CHANNEL_ID` set to a test channel the user owns, and this input:

```json
{
  "message_id": "19a0c0ffee000002",
  "subject": "Office move: new address from 1 February",
  "message_url": "https://mail.google.com/mail/u/0/#inbox/19a0c0ffee000002",
  "from": { "name": "Facilities Team", "email": "facilities@example.com" },
  "raw": { "snippet": "The office moves to the new address on 1 February." }
}
```

Confirm the post shows the subject, "From Facilities Team <facilities@example.com>", the preview and an "Open in Gmail" link. Then set `SLACK_CHANNEL_ID` to the real channel; the user deletes the test post, not the agent.

## Notes

- The Gmail link opens only for people who can read that inbox. Others see the subject, sender and preview in Slack.
- Gmail checks for new labels every few minutes, so the post can take that long to appear. Removing and re-adding the label shares the email again.
- **Alternatives:** Gmail's `search` trigger (new email matching a search) shares emails without labeling them by hand; Microsoft Outlook (`microsoft-outlook`, new email in a folder or with a category) for Microsoft 365 inboxes; Microsoft Teams (send channel message) in place of Slack.
