// What starts the zap: a new message in one public Slack channel.
export default {
  app: "slack",
  event: "channel_message",
  connection: "slack",
  params: {
    channel: "REPLACE_WATCHED_CHANNEL_ID", // Ask the user which channel people post availability in, then look up its ID (C…) with their Slack connection.
    listen_for_bots: false,
  },
};
