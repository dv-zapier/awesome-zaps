# Capture messages from Slack and log them in Google Sheets

Every new message in a Slack channel becomes a row in a Google Sheet: when it was posted, who posted it, the text and a link back to the message. Bot and app posts are left out.

**Apps:** Slack, Google Sheets

**Based on:** [Capture messages from Slack and log them in Google Sheets](https://zapier.com/templates/details/42f2c4502315a3f058d309a367d46a1d36a0055dd388053c0f69559a244e4c0e) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/log-slack-channel-messages-to-google-sheets

The agent follows `SKILL.md`: it asks which channel to log and which sheet to log it in, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Tag each message** with AI by Zapier (bug, feature request, praise) in an extra column.
- **Log only some messages:** add a filter for a keyword or an emoji at the start of the message.
- **Weekly summary:** a second Zap that reads the week's rows every Friday and posts the main themes to Slack.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the sheet, the tab and which column gets what
- `connections/`: the accounts it uses (`slack`, `google-sheets`)
- `triggers/`: what starts it
