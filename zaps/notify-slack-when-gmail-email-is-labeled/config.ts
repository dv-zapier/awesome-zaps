// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SLACK_CHANNEL_ID = "REPLACE_SLACK_CHANNEL_ID"; // Ask the user which channel gets the labeled emails, then look up its ID (C…) with their Slack connection. The Slack app must be in that channel.

// How many characters of the email's preview go in the post. Gmail's preview is about the first 200.
export const PREVIEW_LENGTH = 200;
