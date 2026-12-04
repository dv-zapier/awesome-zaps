# Monitor Slack for resource availability messages, and notify another Slack channel with details

When someone posts in a Slack channel that a room, a device or a slot is available, another channel hears about it right away: who posted it, what they said and a link back to the message. Everything else in the channel is ignored.

**Apps:** Slack

**Based on:** [Monitor Slack for resource availability messages, and notify another Slack channel with details](https://zapier.com/templates/details/1319af3c4d7e27410bf4962f09e8b909191ba1dd2240594d435b507f1e250c95) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/forward-slack-resource-availability-messages-to-another-channel

The agent follows `SKILL.md`: it asks which channel to watch, which channel to notify and which words mean "available", then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Smarter matching:** let AI by Zapier decide whether a message says something became available, so "not available" doesn't count.
- **Track it:** log each notice in a Google Sheet or Zapier Table of resources and when they freed up.
- **Notify the right person:** look up who's waiting for that resource and send them a direct message.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the notify channel and the keywords
- `connections/`: the account it uses (`slack`)
- `triggers/`: what starts it
