// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SPREADSHEET_ID = "REPLACE_SPREADSHEET_ID"; // Ask the user which sheet is the message log, then look up its ID (the long ID in the sheet's URL) with their Google Sheets connection.

// Worksheet (tab) ID; the first tab is "0".
export const WORKSHEET_ID = "0";
// Column for when the message was posted, in UTC (COL$A = column A).
export const POSTED_AT_COLUMN = "COL$A";
// Column for who posted it.
export const AUTHOR_COLUMN = "COL$B";
// Column for the message text.
export const TEXT_COLUMN = "COL$C";
// Column for the link to the message in Slack.
export const LINK_COLUMN = "COL$D";
