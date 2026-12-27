import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3189";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3189",
    url: baseURL,
    env: { RESEND_API_KEY: "test-only" },
  },
});
