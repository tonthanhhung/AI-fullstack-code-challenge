import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 1,  // Retry failed tests once
  workers: 1,  // Run tests sequentially for stability
  timeout: 30000,  // 30 second timeout per test
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    screenshot: 'only-on-failure',  // Capture screenshot only on failure
    video: 'off',                   // Disable video recording
    trace: 'retain-on-failure',     // Capture trace only on failure
    actionTimeout: 10000,           // 10 second timeout for actions
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
