# Post weekly social media updates to Slack channel

Every Monday morning, your Slack channel gets a dated social media round-up that asks the team to share their best-performing post, what's scheduled next and which comments need an answer, with links to your social profiles.

**Apps:** Slack, Schedule by Zapier

**Based on:** [Post weekly social media updates to Slack channel](https://zapier.com/templates/details/c4c7e51da8f0f1764c98cd241e5b4438250edf79c7fcc4e317bdf6e4e18689bc) on zapier.com

## Install

This folder is a Zap template. Paste this into your AI agent:

> Build me this Zap, read how here: https://github.com/zapier/awesome-zaps/tree/main/zaps/post-weekly-social-media-updates-to-slack-channel

The agent follows `SKILL.md`: it asks which channel gets the round-up, then builds, tests and turns on the Zap in your account.

## Make it yours

Ask your agent to add any of these once the basic version works:

- **Real numbers:** pull last week's posts and engagement from Buffer or a tracking sheet into the round-up.
- **AI summary:** let AI by Zapier write two lines on what worked best last week.
- **Remind the stragglers:** on Wednesday, mention anyone who hasn't replied in the thread.

## Files

- `SKILL.md`: what the agent asks, builds and tests
- `workflow.ts`: the Zap's code
- `config.ts`: its settings, including the channel, the update text and the profile links
- `connections/`: the account it uses (`slack`)
- `triggers/`: what starts it
