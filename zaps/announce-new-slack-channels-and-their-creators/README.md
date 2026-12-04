# Notify team members about new Slack channel and its creator

When someone creates a public Slack channel, your announcements channel gets a post that links the new channel and mentions who created it, so people find new channels without browsing for them.

**Apps:** Slack

**Based on:** [Notify team members about new Slack channel and its creator](https://zapier.com/templates/details/172bbc86b49818e01d1dfe6a0888fe4d2bf75ec960f36652d00c381edfac6184) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/announce-new-slack-channels-and-their-creators

The agent follows `SKILL.md`: it asks which channel gets the announcements, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Show the purpose:** wait a few minutes, look up the channel's purpose and include it.
- **Weekly digest:** collect new channels in a Zapier Table and post one list on Fridays instead of a post each time.
- **Channel naming check:** warn the creator by direct message when a name doesn't follow your team's prefixes.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, the announcements channel
- `connections/`: the account it uses (`slack`)
- `triggers/`: what starts it
