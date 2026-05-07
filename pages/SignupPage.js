export class SignupPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: /username/i });
    this.passwordInput = page.getByRole('textbox', { name: /^password$/i });
    this.confirmPasswordInput = page.getByRole('textbox', { name: /confirm password/i });
    this.registerButton = page.getByRole('button', { name: /register/i });
    this.alert = page.getByRole('alert').first();
  }

  async goto() {
    await this.page.goto('/register');
  }

  async register(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.registerButton.click({ noWaitAfter: true });
  }
}

