// What starts the zap: the store POSTs an order update as JSON to this zap's webhook URL.
export default {
  app: "webhook",
  event: "hook_v2",
  params: {},
};
