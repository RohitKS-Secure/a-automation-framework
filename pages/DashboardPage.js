export class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.logoutLink = page.getByRole('link', { name: /logout/i });
    this.secureHeading = page.getByRole('heading', { name: /secure area/i }).first();
    this.alert = page.getByRole('alert').first();
  }

  async assertOnSecureArea() {
    await this.secureHeading.waitFor({ state: 'visible' });
  }

  async logout() {
    await this.logoutLink.click({ noWaitAfter: true });
  }
}

