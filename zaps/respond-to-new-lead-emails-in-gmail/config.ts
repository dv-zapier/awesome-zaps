// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SENDER_NAME = "REPLACE_SENDER_NAME"; // Ask the user how replies should be signed (their name or the team's), e.g. "Dana from Acme".

// The reply sent to each lead. {first_name} is the lead's first name ("there" when the email has no name),
// {subject} is their email's subject and {sender_name} is SENDER_NAME.
export const REPLY_TEMPLATE = `Hi {first_name},

Thanks for reaching out about "{subject}". We've got your message and someone from our team will get back to you within one business day.

If it helps to talk sooner, just reply with a few times that suit you.

Best,
{sender_name}`;

// Senders that never get a reply: automated mailers, so the zap never answers a robot or loops with one.
export const SKIP_SENDER_PATTERN = "no-?reply|mailer-daemon|notifications?@";
