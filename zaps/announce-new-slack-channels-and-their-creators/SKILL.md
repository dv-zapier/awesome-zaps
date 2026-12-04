---
name: announce-new-slack-channels-and-their-creators
description: Build a Zap on Zapier that announces every new public Slack channel in a channel the team reads, linking the new channel and mentioning who created it. Use when a growing workspace wants people to discover new channels without browsing for them.
license: MIT
metadata:
  author: zapier
  summary: "When someone creates a public Slack channel, your announcements channel gets a post linking it and mentioning who made it."
  apps: "Slack"
  category: "IT"
  job: "Team communication"
  source: "https://zapier.com/templates/details/172bbc86b49818e01d1dfe6a0888fe4d2bf75ec960f36652d00c381edfac6184"
---

# Notify team members about new Slack channel and its creator

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/announce-new-slack-channels-and-their-creators. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** a new public channel is created in the Slack workspace (`slack`, `channel`). Slack sends the channel's ID and name and who created it.
2. **Slack** posts to the announcements channel: a link to the new channel, a mention of its creator with their full name, and an invitation to join. It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                       | Where                                | What goes there                                                                                     |
| ----------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `REPLACE_ANNOUNCE_CHANNEL_ID` | `ANNOUNCE_CHANNEL_ID` in `config.ts` | The channel that gets the announcements, often #general. Look up its ID with their Slack connection |

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `slack` to the user's Slack connection for the workspace.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/new-channel.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Slack `channel_message` action with the user's connection before the first test run, and fix any key in `workflow.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `ANNOUNCE_CHANNEL_ID` set to a test channel the user owns, and this input:

```json
{
  "id": "C0123456789",
  "name": "test-new-channel",
  "created": 1767225630,
  "creator": { "id": "U0TEST0001", "name": "test", "real_name": "Test Person" }
}
```

Confirm the post links #test-new-channel and names Test Person. Then set `ANNOUNCE_CHANNEL_ID` to the real channel; the user deletes the test post, not the agent.

## Notes

- Slack's new channel trigger covers public channels only, so private channels are never announced.
- Slack doesn't send the channel's purpose with this trigger. To include it, add a step that looks the channel up after it's created; many people set the purpose a few minutes later, so a short delay first helps.
- **Alternatives:** Microsoft Teams (`microsoft-teams`, new channel, then send channel message) in place of Slack, or send the announcement as an email digest with Gmail instead of a channel post.
