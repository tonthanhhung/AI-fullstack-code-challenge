import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 1,
  workers: 1,
  timeout: 30000,
  reporter: [
    ['list'],
    ['html', { 
      open: 'never',
      outputFolder: 'playwright-report'
    }]
  ],
  use: {
    baseURL: 'https://campaign-manager.fly.dev',
    headless: true,
    screenshot: 'on',              // ✅ Capture screenshot after EVERY test
    video: 'retain-on-failure',     // Keep video only on failure
    trace: 'retain-on-failure',     // Keep trace only on failure
    actionTimeout: 10000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
