---
name: notify-slack-of-new-google-sheets-leads
description: Build a Zap on Zapier that posts each new lead added to a Google Sheet to a Slack channel, with the lead's name, company, email, source and notes and a link back to the sheet. Use when leads land in a spreadsheet (from forms, imports or by hand) and the sales team should hear about each one right away.
license: MIT
metadata:
  author: zapier
  summary: "When a new lead row is added to your Google Sheet, your sales channel in Slack gets the lead's name, company, email, source and notes."
  apps: "Google Sheets, Slack"
  category: "Sales"
  job: "Lead management"
  source: "https://zapier.com/templates/details/8af38170bc3aa2b011884befd77cb6de56ebf18903d9c268394e45e50c73a4fc"
---

# Notify the team in Slack when a new lead is added in Google Sheets

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/notify-slack-of-new-google-sheets-leads. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** a new row is added to the bottom of the lead sheet (`google-sheets`, `new_row_notify_hook`). Google Sheets sends the row number and each cell by column.
2. The Zap reads the name, email, company, source and notes from the columns set in `config.ts` (A to E by default). A row with neither a name nor an email finishes with `"notified": false` and posts nothing.
3. **Slack** posts the lead to the channel, leaving out any blank detail, with a link to the sheet and the row number. It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                    | Where                                  | What goes there                                                                    |
| -------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------- |
| `REPLACE_SPREADSHEET_ID`   | `spreadsheet` in `triggers/new-row.ts` | The sheet that collects leads. Look up its ID with their Google Sheets connection  |
| `REPLACE_SHEET_URL`        | `SHEET_URL` in `config.ts`             | The same sheet's link, copied from the browser                                     |
| `REPLACE_SLACK_CHANNEL_ID` | `SLACK_CHANNEL_ID` in `config.ts`      | The channel that hears about new leads. Look up its ID with their Slack connection |

Then ask which column holds each detail and set the `*_COLUMN` values in `config.ts`. For a tab other than the first, change `worksheet` in the trigger. The tab needs a header row.

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `google-sheets` to the user's Google Sheets connection that can open the lead sheet, and `slack` to their Slack connection for the workspace with the channel.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/new-row.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the `new_row_notify_hook` trigger's fields and the Slack `channel_message` action with the user's connections before the first test run, and fix any key in `workflow.ts` or `triggers/new-row.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `SLACK_CHANNEL_ID` set to a test channel the user owns, and this input:

```json
{
  "id": 3,
  "row": 3,
  "COL$A": "Test Lead",
  "COL$B": "test-lead@example.com",
  "COL$C": "Example Co",
  "COL$D": "Pricing page",
  "COL$E": "Wants a demo next week"
}
```

Confirm the post reads "New lead: Test Lead at Example Co" with the email, source and notes, and links to the sheet. Then set `SLACK_CHANNEL_ID` to the real channel; the user deletes the test post, not the agent.

## Notes

- The trigger fires for rows added at the bottom. Editing an existing row doesn't post; Google Sheets' `updated_row_notify_hook` trigger covers that with a second Zap.
- Sheets in a shared drive need the `new_row` trigger instead, which checks every few minutes rather than straight away.
- **Alternatives:** Microsoft Excel (`excel`, new row), Airtable (new record) or Zapier Tables (new record) in place of Google Sheets; Microsoft Teams (send channel message) in place of Slack.
