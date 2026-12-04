// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SLACK_CHANNEL_ID = "REPLACE_SLACK_CHANNEL_ID"; // Ask the user which channel hears about new leads, then look up its ID (C…) with their Slack connection. The Slack app must be in that channel.
export const SHEET_URL = "REPLACE_SHEET_URL"; // Ask the user for the lead sheet's link, copied from the browser, so each post links back to it.

// Which column holds each detail (COL$A = column A). A blank column is left out of the post.
export const NAME_COLUMN = "COL$A";
export const EMAIL_COLUMN = "COL$B";
export const COMPANY_COLUMN = "COL$C";
export const SOURCE_COLUMN = "COL$D";
export const NOTES_COLUMN = "COL$E";
