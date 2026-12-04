# Notify the team in Slack when a new lead is added in Google Sheets

When a new lead row is added to your Google Sheet, your sales channel in Slack gets the lead's name, company, email, source and notes, with a link back to the sheet.

**Apps:** Google Sheets, Slack

**Based on:** [Notify the team in Slack when a new lead is added in Google Sheets](https://zapier.com/templates/details/8af38170bc3aa2b011884befd77cb6de56ebf18903d9c268394e45e50c73a4fc) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/notify-slack-of-new-google-sheets-leads

The agent follows `SKILL.md`: it asks which sheet holds your leads, which column holds what and which channel to post in, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Assign an owner:** rotate leads between reps and mention the owner in the post.
- **Enrich the lead:** look the company up with AI by Zapier and add a one-line summary.
- **Add to your CRM:** create the contact in HubSpot or Pipedrive as well.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the channel, the sheet link and which column holds each detail
- `connections/`: the accounts it uses (`google-sheets`, `slack`)
- `triggers/`: what starts it
