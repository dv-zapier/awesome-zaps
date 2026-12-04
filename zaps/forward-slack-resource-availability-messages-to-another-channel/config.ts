// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const NOTIFY_CHANNEL_ID = "REPLACE_NOTIFY_CHANNEL_ID"; // Ask the user which channel should hear about availability, then look up its ID (C…) with their Slack connection. The Slack app must be in that channel.

// A message is forwarded when its text contains any of these, ignoring case.
export const AVAILABILITY_KEYWORDS = [
  "available",
  "availability",
  "freed up",
  "open slot",
];
