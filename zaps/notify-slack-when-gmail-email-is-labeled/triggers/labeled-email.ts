// What starts the zap: someone adds a Gmail label to an email.
export default {
  app: "gmail",
  event: "label_message_v2",
  connection: "gmail",
  params: {
    label_ids: "REPLACE_GMAIL_LABEL_ID", // Ask the user which label means "share with the team" (suggest creating one, such as "Share with team"), then look up its ID (Label_…) with their Gmail connection.
  },
};
