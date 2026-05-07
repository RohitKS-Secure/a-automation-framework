import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { screenshotOnFailure, getEnv } from '../utils/helpers.js';
import { testData } from '../utils/testData.js';

test.afterEach(async ({ page }, testInfo) => {
  await screenshotOnFailure({ page, testInfo });
});

test.describe('Dashboard / Navigation / Logout', () => {
  test('user can login and logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    const username = getEnv('APP_USERNAME', testData.validUser.username);
    const password = getEnv('APP_PASSWORD', testData.validUser.password);
    await loginPage.login(username, password);

    await dashboardPage.assertOnSecureArea();
    await expect(dashboardPage.logoutLink).toBeVisible();

    await dashboardPage.logout();

    await expect(page).toHaveURL(/\/login(?:\/)?$/);
  });
});

