# Notify team channel in Slack when specific email is labeled in Gmail

Add a chosen Gmail label to an email and your team's Slack channel gets its subject, the sender, a short preview and a link to open it in Gmail. One click passes an email on, with no forwarding.

**Apps:** Gmail, Slack

**Based on:** [Notify team channel in Slack when specific email is labeled in Gmail](https://zapier.com/templates/details/cc869b07596b80beafc3a3ff659b0df5688bea8b470956b0b1744297a726faca) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/notify-slack-when-gmail-email-is-labeled

The agent follows `SKILL.md`: it asks which label to use and which channel to post in, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Summarise it:** let AI by Zapier pull out the dates, places and actions in the email.
- **One label per channel:** a label for each team, each posting to its own channel.
- **Track it:** log each shared email in a Google Sheet with who shared it and when.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, the channel and the preview length
- `connections/`: the accounts it uses (`gmail`, `slack`)
- `triggers/`: what starts it
