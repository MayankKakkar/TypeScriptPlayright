import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly navbar: Locator;

  constructor(page: Page) {
    super(page);
    // Update these selectors based on your application
    this.heading = page.locator('h1');
    this.searchBox = page.locator('input[placeholder="Search"]');
    this.searchButton = page.locator('button:has-text("Search")');
    this.navbar = page.locator('[role="navigation"]');
  }

  /**
   * Navigate to home page
   */
  async goto(): Promise<void> {
    await super.goto('/');
  }

  /**
   * Get page heading text
   */
  async getHeading(): Promise<string> {
    return await this.heading.textContent() || '';
  }

  /**
   * Search for a term
   */
  async search(searchTerm: string): Promise<void> {
    await this.searchBox.fill(searchTerm);
    await this.searchButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Check if navbar is visible
   */
  async isNavbarVisible(): Promise<boolean> {
    return await this.navbar.isVisible();
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<boolean> {
    const title = await this.page.title();
    return title.includes(expectedTitle);
  }
}
