---
name: log-slack-channel-messages-to-google-sheets
description: Build a Zap on Zapier that adds a Google Sheets row for every new message posted in one Slack channel, with when it was posted, who posted it, the text and a link back to it. Use when a team wants a searchable, shareable record of a feedback, requests or announcements channel outside Slack.
license: MIT
metadata:
  author: zapier
  summary: "Every new message in a Slack channel becomes a row in Google Sheets with the time, the author, the text and a link back to Slack."
  apps: "Slack, Google Sheets"
  category: "Data & Analytics"
  job: "Data automation"
  source: "https://zapier.com/templates/details/42f2c4502315a3f058d309a367d46a1d36a0055dd388053c0f69559a244e4c0e"
---

# Capture messages from Slack and log them in Google Sheets

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/log-slack-channel-messages-to-google-sheets. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** a new message is posted in one public Slack channel (`slack`, `channel_message`). Messages from bots and apps are left out.
2. **Google Sheets** adds one row to the log sheet: when the message was posted (UTC), the author's full name, the message text and its Slack link, in the columns set in `config.ts` (A to D by default).

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                    | Where                                      | What goes there                                                                  |
| -------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------- |
| `REPLACE_SLACK_CHANNEL_ID` | `channel` in `triggers/channel-message.ts` | The public channel to log. Look up its ID with their Slack connection            |
| `REPLACE_SPREADSHEET_ID`   | `SPREADSHEET_ID` in `config.ts`            | The sheet that holds the log. Look up its ID with their Google Sheets connection |

The sheet's first tab needs a header row, such as Posted at, Author, Text and Link. If their columns are in another order, change the `*_COLUMN` values in `config.ts`; for another tab, change `WORKSHEET_ID`.

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `slack` to the user's Slack connection for the workspace with the channel, and `google-sheets` to their Google Sheets connection that can edit the log sheet.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/channel-message.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Google Sheets `add_row` action with the user's connection and sheet before the first test run. Its column fields are named after the sheet's columns (`COL$A` and so on); fix the `*_COLUMN` values in `config.ts` if they don't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with this input, then confirm a new row appears at the bottom of the sheet and delete it:

```json
{
  "ts": "1767225630.000100",
  "ts_time": "2026-01-01T00:00:30.000Z",
  "text": "Test message for the Slack log",
  "permalink": "https://example.slack.com/archives/C0TEST/p1767225630000100",
  "user": { "name": "test", "real_name": "Test Person" }
}
```

## Notes

- Only new top-level messages are logged. Edits, deletions and thread replies are not; Slack's `new_message_in_thread` trigger can log replies with a second Zap.
- **Alternatives:** Microsoft Teams (`microsoft-teams`, new channel message) in place of Slack; Airtable (create record), Notion (create database item) or Zapier Tables (create record) in place of Google Sheets.
