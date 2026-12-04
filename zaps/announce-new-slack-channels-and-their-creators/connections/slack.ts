// The account this zap uses as "slack"; workflow.ts and triggers/ refer to it by that alias.
export default {
  app: "slack",
  description:
    "The Slack workspace to watch for new channels and post the announcements in",
};
