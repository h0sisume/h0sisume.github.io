import { chromium, defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';

// Prefer Playwright's bundled browser, with a fallback for managed Linux workspaces.
const systemChromium = (process.env.PATH ?? '').split(delimiter)
  .map(dir => join(dir, 'chromium')).find(existsSync);
const executablePath = process.env.CHROMIUM_PATH ||
  (existsSync(chromium.executablePath()) ? undefined : systemChromium);

export default defineConfig({
  testMatch: '*.spec.mjs',
  use: {
    browserName: 'chromium',
    launchOptions: { executablePath },
    viewport: { width: 1440, height: 900 },
    actionTimeout: 5000,
  },
});
