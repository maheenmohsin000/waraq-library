import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  timeout: 60000,

  workers: 1,

  retries: 1,

  reporter: [
    ["list"],
    ["html", { open: "never" }],
  ],

  use: {
    baseURL: "http://localhost:3003",

    screenshot: "only-on-failure",

    trace: "retain-on-failure",

    reducedMotion: "reduce",
  },

  projects: [
    {
      name: "Desktop",
      use: {
        browserName: "chromium",
        viewport: {
          width: 1440,
          height: 900,
        },
      },
    },

    {
      name: "Mobile",
      use: {
        browserName: "chromium",
        viewport: {
          width: 390,
          height: 844,
        },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],

  webServer: {
    command: "npm run dev -- -p 3003",

    url: "http://localhost:3003",

    reuseExistingServer: true,

    timeout: 120000,
  },
});