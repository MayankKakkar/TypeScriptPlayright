import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export class ScreenshotUtils {
  /**
   * Capture a screenshot
   */
  static async takeScreenshot(page: Page, testName: string): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotDir = path.join('test-results', 'screenshots');

    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const screenshotPath = path.join(screenshotDir, `${testName}_${timestamp}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    return screenshotPath;
  }

  /**
   * Capture a screenshot of a specific element
   */
  static async takeElementScreenshot(page: Page, selector: string, testName: string): Promise<string> {
    const element = page.locator(selector);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotDir = path.join('test-results', 'screenshots');

    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const screenshotPath = path.join(screenshotDir, `${testName}_element_${timestamp}.png`);
    await element.screenshot({ path: screenshotPath });
    return screenshotPath;
  }
}
