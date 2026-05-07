import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { screenshotOnFailure, getEnv } from '../utils/helpers.js';
import { testData } from '../utils/testData.js';

test.afterEach(async ({ page }, testInfo) => {
  await screenshotOnFailure({ page, testInfo });
});

test.describe('Login', () => {
  test('valid credentials should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const username = getEnv('APP_USERNAME', testData.validUser.username);
    const password = getEnv('APP_PASSWORD', testData.validUser.password);
    await loginPage.login(username, password);

    await expect(page.getByRole('heading', { level: 1, name: /secure area/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /logout/i })).toBeVisible();
  });

  test('invalid credentials should show error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);

    await expect(loginPage.alert).toBeVisible({ timeout: 15000 });
    await expect(loginPage.alert).toContainText(/invalid/i);
  });

  test('empty form validation should prevent login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/\/login(?:\/)?$/);
    await expect(loginPage.alert).toBeVisible({ timeout: 15000 });
    await expect(loginPage.alert).toContainText(/invalid/i);
  });
});

