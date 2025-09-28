import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,

  // Performance Monitoring
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  // Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  integrations: [
    Sentry.replayIntegration({
      maskAllText: false,
      blockAllMedia: false,
    }),
  ],

  // Additional options
  debug: false,
  beforeSend(event, hint) {
    // Filter out specific errors in production
    if (process.env.NODE_ENV === "production") {
      // Ignore network errors
      if (event.exception?.values?.[0]?.type === "NetworkError") {
        return null;
      }
    }
    return event;
  },
});