// This zap's settings. Each "REPLACE_…" value is set per person before deploying; its comment says how to get it.
// The other values are defaults you can change.

export const SLACK_CHANNEL_ID = "REPLACE_SLACK_CHANNEL_ID"; // Ask the user which channel hears about failed orders (a private channel works once the Slack app is invited), then look up its ID (C…) with their Slack connection.
export const ORDER_URL_TEMPLATE = "REPLACE_ORDER_URL_TEMPLATE"; // Ask the user for the link to one order in their store's admin, then swap the order number in it for {order_id}, e.g. https://admin.example.com/orders/{order_id}.

// The order statuses that raise an alert, lowercase. Updates with any other status are ignored.
export const FAILED_STATUSES = [
  "failed",
  "payment_failed",
  "declined",
  "cancelled",
];
