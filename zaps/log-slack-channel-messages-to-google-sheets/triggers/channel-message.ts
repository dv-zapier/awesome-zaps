// What starts the zap: a new message posted in the Slack channel below.
export default {
  app: "slack",
  event: "channel_message",
  connection: "slack",
  params: {
    // Ask the user which public channel to log, then look up its ID (C…) with their Slack connection.
    channel: "REPLACE_SLACK_CHANNEL_ID",
    // Messages from bots and apps are left out of the log.
    listen_for_bots: false,
  },
};
