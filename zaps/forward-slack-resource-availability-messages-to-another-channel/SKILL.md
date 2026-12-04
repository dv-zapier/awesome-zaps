---
name: forward-slack-resource-availability-messages-to-another-channel
description: Build a Zap on Zapier that watches one Slack channel for messages saying a resource is available (a room, a device, a slot, a person's time) and posts the details to another channel, with who said it and a link back. Use when a team shares equipment, rooms or capacity and the people who book them shouldn't have to watch a busy channel.
license: MIT
metadata:
  author: zapier
  summary: "When someone posts in a Slack channel that a resource is available, another channel hears about it right away, with who posted it, what they said and a link back."
  apps: "Slack"
  category: "Business Owners"
  job: "Team communication"
  source: "https://zapier.com/templates/details/1319af3c4d7e27410bf4962f09e8b909191ba1dd2240594d435b507f1e250c95"
---

# Monitor Slack for resource availability messages, and notify another Slack channel with details

The Zap's code lives at https://github.com/zapier/awesome-zaps/tree/main/zaps/forward-slack-resource-availability-messages-to-another-channel. Read the files there if this skill was installed on its own.

## What it does

1. **Trigger:** a new message is posted in the watched public Slack channel (`slack`, `channel_message`). Messages from bots and apps are left out.
2. The Zap checks the message text for any of `AVAILABILITY_KEYWORDS` ("available", "availability", "freed up", "open slot"), ignoring case. When none match, the run finishes with `"forwarded": false` and posts nothing.
3. **Slack** posts to the notify channel: who posted the update and in which channel, the message quoted, and a link to the original. It posts as the Zapier bot.

## Ask the user

Each `REPLACE_…` value is set per person.

| Setting                      | Where                                      | What goes there                                                                               |
| ---------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `REPLACE_WATCHED_CHANNEL_ID` | `channel` in `triggers/channel-message.ts` | The public channel where people post availability. Look up its ID with their Slack connection |
| `REPLACE_NOTIFY_CHANNEL_ID`  | `NOTIFY_CHANNEL_ID` in `config.ts`         | The channel that gets the notices. Look up its ID with their Slack connection                 |

Also ask which words their team uses for "available" and set `AVAILABILITY_KEYWORDS` to match.

## Build it

Build with Zapier MCP. If the user wants the Zap kept in their project, copy this folder into `zaps/` there first, then deploy those files. No Zapier MCP tools? Read https://docs.zapier.com/mcp/get-started/quickstart.md and follow the page for the app you are running in to get the user connected, then continue with this build.

1. **Accounts:** bind `slack` to the user's Slack connection for the workspace with both channels.
2. **Source:** publish `workflow.ts` and `config.ts`, with the `REPLACE_` values set to the user's answers. `triggers/channel-message.ts` and `connections/` are settings, not code: set the workflow's trigger and connection bindings from them. The trigger file names the app by its slug; for the trigger's `selected_api`, call `search_triggers` with that slug, find the row whose `key` is the trigger's `event`, and use `<app_key>@<app_version>` from it.
3. **Build guide:** load Zapier's build guide with `get_zapier_skill("zapier:build-workflows")` and follow it to create, test and publish the workflow.
4. **Fields:** inspect the Slack `channel_message` action and the `channel_message` trigger's fields with the user's connection before the first test run, and fix any key in `workflow.ts` or `triggers/channel-message.ts` that doesn't match.

## Test it

Run a draft test (`run_workflow_draft` in Zapier MCP) with `NOTIFY_CHANNEL_ID` set to a test channel the user owns, and this input:

```json
{
  "ts": "1767225630.000100",
  "text": "Projector B is available again from 2pm",
  "permalink": "https://example.slack.com/archives/C0TEST/p1767225630000100",
  "user": { "name": "test", "real_name": "Test Person" },
  "channel": { "name": "equipment-desk" }
}
```

Confirm the notice names Test Person and #equipment-desk and quotes the message. Running it with `"text": "Who's bringing snacks?"` finishes with `"forwarded": false` and posts nothing. Then set `NOTIFY_CHANNEL_ID` to the real channel; the user deletes the test post, not the agent.

## Notes

- Keyword matching is simple: "not available" matches "available" too. If that happens often, replace the keyword check with an AI by Zapier step that decides whether the message says something became available.
- **Alternatives:** Microsoft Teams (`microsoft-teams`, new channel message and send channel message) in place of Slack on both ends, or send the notice as a Slack direct message to the person who books resources.
