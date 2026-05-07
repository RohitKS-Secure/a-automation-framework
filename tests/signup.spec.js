import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage.js';
import { uniqueId, screenshotOnFailure } from '../utils/helpers.js';

test.afterEach(async ({ page }, testInfo) => {
  await screenshotOnFailure({ page, testInfo });
});

test.describe('Signup', () => {
  test('user should be able to register with valid data', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    const username = uniqueId('pw_user');
    const password = `Pw!${uniqueId('A').slice(-8)}1`;

    await signupPage.register(username, password);

    // The practice app typically redirects to login or shows a success alert.
    await expect(signupPage.alert).toBeVisible();
  });

  test('mismatched confirm password should show validation error', async ({ page }) => {
    const signupPage = new SignupPage(page);
    await signupPage.goto();

    await signupPage.usernameInput.fill(uniqueId('pw_user'));
    await signupPage.passwordInput.fill('Pw!Password123');
    await signupPage.confirmPasswordInput.fill('Pw!Password124');
    await signupPage.registerButton.click();

    await expect(page).toHaveURL(/\/register(?:\/)?$/);
    await expect(signupPage.alert).toBeVisible();
  });
});

