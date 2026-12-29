import * as Sentry from "@sentry/node"


Sentry.init({
  dsn: "https://cb03198fd779613c73aa7fd30f00c4d5@o4511286874013696.ingest.us.sentry.io/4511286930243584",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});