// What starts the zap: Schedule by Zapier, once a week. Days run from "0" (Monday) to "6" (Sunday).
export default {
  app: "schedule",
  event: "everyWeek",
  params: { dow: ["0"], hod: "9:00 AM" },
};
