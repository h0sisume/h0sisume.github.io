import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testMatch: '*.spec.mjs',
  use: {
    viewport: { width: 1440, height: 900 },
    actionTimeout: 5000,
  },
  projects: [
    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
});
