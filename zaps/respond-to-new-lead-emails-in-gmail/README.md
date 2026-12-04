# Respond to new lead emails in Gmail with a personalized message

When a new lead email lands in your Gmail inbox, the lead gets a short reply in the same thread within minutes, with their first name, their subject and your signature. Automated senders and ongoing threads are skipped.

**Apps:** Gmail

**Based on:** [Respond to new lead emails in Gmail with a personalized message](https://zapier.com/templates/details/943f7070e5999603f02d6f59d4b3c0b2943c4dc365b23559bd742703374f434c) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/respond-to-new-lead-emails-in-gmail

The agent follows `SKILL.md`: it asks how to sign replies and how to spot lead emails, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Answer the question:** let AI by Zapier draft the reply from what the lead wrote, with a Slack approval before it sends.
- **Log the lead** in your CRM after the reply goes out.
- **Tell the team:** post each new lead to a Slack channel with a link to the thread.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the signature, the reply text and which senders to skip
- `connections/`: the account it uses (`gmail`)
- `triggers/`: what starts it
