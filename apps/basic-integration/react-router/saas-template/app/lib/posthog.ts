import posthog from "posthog-js";

export function initPostHog() {
  const apiKey = import.meta.env.VITE_POSTHOG_KEY;
  const apiHost = import.meta.env.VITE_POSTHOG_HOST;

  if (!apiKey || !apiHost) {
    throw new Error(
      "Missing VITE_POSTHOG_KEY or VITE_POSTHOG_HOST environment variable",
    );
  }

  posthog.init(apiKey, { api_host: apiHost });
  initialized = true;
}

export { posthog };
