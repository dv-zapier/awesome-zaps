// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SLACK_CHANNEL_ID = "REPLACE_SLACK_CHANNEL_ID"; // Ask the user which channel gets the weekly update, then look up its ID (C…) with their Slack connection. The Slack app must be in that channel.

// The update posted under the weekly heading.
export const UPDATE_TEXT =
  "Here's this week's social round-up. Reply in the thread with your best-performing post, anything scheduled for next week, and any comments that need an answer.";

// The profiles linked under the update, one bullet each. Leave empty to post the text only.
export const SOCIAL_LINKS: { label: string; url: string }[] = [];
