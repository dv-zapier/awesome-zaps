---
name: post-weekly-social-media-updates-to-slack-channel
description: Build a Zap on Zapier that posts a weekly social media round-up to a Slack channel every Monday morning, with a dated heading, a prompt for the team and links to the company's social profiles. Use when a marketing or social team wants a regular place each week to share what was posted, what's coming and what needs a reply.
license: MIT
metadata:
  author: zapier
  summary: "Every Monday at 9 AM, Slack gets a dated social media round-up that asks the team for their best post, next week's plans and comments to answer."
  apps: "Slack, Schedule by Zapier"
  category: "Marketing"
  job: "Team communication"
  source: "https://zapier.com/templates/details/c4c7e51da8f0f1764c98cd241e5b4438250edf79c7fcc4e317bdf6e4e18689bc"
---

# Post weekly social media updates to Slack channel

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/post-weekly-social-media-updates-to-slack-channel. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** every Monday at 9:00 AM in the account's timezone (`schedule`, `everyWeek`).
2. **Slack** posts the round-up to the channel: a bold "Social media update, week of" heading with the date, `UPDATE_TEXT`, and one bullet link per entry in `SOCIAL_LINKS` (none by default). It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                    | Where                             | What goes there                                                                |
| -------------------------- | --------------------------------- | ------------------------------------------------------------------------------ |
| `REPLACE_SLACK_CHANNEL_ID` | `SLACK_CHANNEL_ID` in `config.ts` | The channel that gets the round-up. Look up its ID with their Slack connection |

Also offer to change `UPDATE_TEXT`, add their profiles to `SOCIAL_LINKS` as `{ label, url }` entries, and move the day or time in `triggers/every-week.ts` (`dow` runs from "0" for Monday to "6" for Sunday).

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `slack` to the user's Slack connection for the workspace with the channel. Schedule by Zapier needs no account.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/every-week.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Slack `channel_message` action and the schedule trigger's fields with the user's connection before the first test run, and fix any key in `workflow.ts` or `triggers/every-week.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `SLACK_CHANNEL_ID` set to a test channel the user owns. The schedule trigger sends nothing the Zap reads, so any input works:

```json
{}
```

Confirm the post has the heading with today's date and the update text, then set `SLACK_CHANNEL_ID` to the real channel. The user deletes the test post, not the agent.

## Notes

- The post is the same each week apart from the date. To fill it with real numbers, add steps that read the week's posts or stats (for example from a Google Sheet the team keeps, or Buffer) before the Slack step.
- **Alternatives:** Microsoft Teams (`microsoft-teams`, send channel message) or Google Chat (send message) in place of Slack.
