// What starts the zap: a new row added to the bottom of the lead sheet.
export default {
  app: "google-sheets",
  event: "new_row_notify_hook",
  connection: "google-sheets",
  params: {
    spreadsheet: "REPLACE_SPREADSHEET_ID", // Ask the user which sheet collects leads, then look up its ID (the long ID in the sheet's URL) with their Google Sheets connection.
    worksheet: "0", // The tab's ID; the first tab is "0". The tab needs a header row.
  },
};
