import { Page, expect } from '@playwright/test';

// =============================================================================
// Test Configuration
// =============================================================================

export const BASE_URL = 'http://localhost:5173';
export const API_URL  = 'http://localhost:3001';

export const DEMO_EMAIL    = 'demo@example.com';
export const DEMO_PASSWORD = 'password123';

// =============================================================================
// Authentication Helpers
// =============================================================================

/**
 * Login to the application using valid credentials.
 * Automatically redirects to /campaigns on success.
 * 
 * @param page - Playwright page instance
 * @param email - User email (default: demo@example.com)
 * @param password - User password (default: password123)
 */
export async function loginAs(page: Page, email = DEMO_EMAIL, password = DEMO_PASSWORD) {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/campaigns/, { timeout: 10000 });
}

/**
 * Logout from the application.
 * Automatically redirects to /login on success.
 */
export async function logout(page: Page) {
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL(/\/login/, { timeout: 10000 });
}

/**
 * Register a new user account.
 * 
 * @param page - Playwright page instance
 * @param name - User name
 * @param email - User email (must be unique)
 * @param password - User password
 */
export async function register(page: Page, name: string, email: string, password: string) {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByLabel('Name').fill(name);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page).toHaveURL(/\/campaigns/, { timeout: 10000 });
}

// =============================================================================
// Campaign Helpers
// =============================================================================

/**
 * Create a new campaign via the UI.
 * 
 * @param page - Playwright page instance
 * @param opts - Campaign options (name, subject, body, recipients)
 * @returns The URL of the newly created campaign detail page
 */
export async function createCampaign(
  page: Page,
  opts: { name: string; subject: string; body: string; recipients: string[] }
) {
  await page.goto('/campaigns/new');
  await page.getByLabel('Campaign Name').fill(opts.name);
  await page.getByLabel('Email Subject').fill(opts.subject);
  await page.getByLabel('Email Body').fill(opts.body);

  for (const email of opts.recipients) {
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByRole('button', { name: 'Add' }).click();
  }

  await page.getByRole('button', { name: 'Create Campaign' }).click();
  await expect(page).toHaveURL(/\/campaigns\/[a-z0-9-]+$/);
  await expect(page.getByRole('button', { name: 'Schedule' })).toBeVisible({ timeout: 10000 });
  return page.url();
}

// =============================================================================
// Date/Time Helpers
// =============================================================================

/**
 * Returns a future datetime-local string (YYYY-MM-DDTHH:MM).
 * 
 * @param offsetMs - Milliseconds to add to current time (default: 1 hour)
 */
export function futureDatetimeLocal(offsetMs = 3_600_000): string {
  const d = new Date(Date.now() + offsetMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Returns a past datetime-local string (YYYY-MM-DDTHH:MM).
 * 
 * @param offsetMs - Milliseconds to subtract from current time (default: 1 hour)
 */
export function pastDatetimeLocal(offsetMs = 3_600_000): string {
  return futureDatetimeLocal(-offsetMs);
}

// =============================================================================
// Assertion Helpers
// =============================================================================

/**
 * Assert that a campaign card exists in the list.
 */
export async function expectCampaignCard(page: Page, name: string) {
  await expect(page.getByText(name, { exact: true })).toBeVisible();
}

/**
 * Assert that a status badge is visible with the correct status.
 */
export async function expectStatusBadge(page: Page, status: string) {
  await expect(page.getByText(status, { exact: true })).toBeVisible();
}

/**
 * Assert that an error message is displayed.
 */
export async function expectError(page: Page, messagePattern: RegExp) {
  await expect(page.getByText(messagePattern)).toBeVisible();
}
