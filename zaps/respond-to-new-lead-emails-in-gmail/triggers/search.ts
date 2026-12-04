// What starts the zap: a new email that matches the Gmail search below.
export default {
  app: "gmail",
  event: "search",
  connection: "gmail",
  params: {
    // Ask the user how lead emails can be told apart, then write it as a Gmail search, e.g. `to:sales@example.com in:inbox -from:me` or `subject:(quote OR inquiry) in:inbox -from:me`. Keep `in:inbox -from:me` so the zap's own replies never match.
    query: "REPLACE_LEAD_SEARCH",
  },
};
