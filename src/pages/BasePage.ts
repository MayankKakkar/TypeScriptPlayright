import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for an element to be visible
   */
  async waitForElement(selector: string, timeout: number = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click an element
   */
  async click(locator: Locator | string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.click(locator);
    } else {
      await locator.click();
    }
  }

  /**
   * Fill text in an input field
   */
  async fill(locator: Locator | string, text: string): Promise<void> {
    if (typeof locator === 'string') {
      await this.page.fill(locator, text);
    } else {
      await locator.fill(text);
    }
  }

  /**
   * Get text content of an element
   */
  async getText(locator: Locator | string): Promise<string> {
    if (typeof locator === 'string') {
      return await this.page.textContent(locator) || '';
    } else {
      return await locator.textContent() || '';
    }
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator: Locator | string): Promise<boolean> {
    if (typeof locator === 'string') {
      return await this.page.isVisible(locator);
    } else {
      return await locator.isVisible();
    }
  }

  /**
   * Press a key
   */
  async pressKey(key: string): Promise<void> {
    await this.page.press('body', key);
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
