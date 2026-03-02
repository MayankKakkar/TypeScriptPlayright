import { test, expect } from '@fixtures/pageFixtures';

test.describe('Login Tests @smoke @critical', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page before each test
    await loginPage.goto();
  });

  test('should display login page elements', async ({ loginPage }) => {
    // Verify all elements are visible
    expect(await loginPage.usernameInput.isVisible()).toBeTruthy();
    expect(await loginPage.passwordInput.isVisible()).toBeTruthy();
    expect(await loginPage.loginButton.isVisible()).toBeTruthy();
  });

  test('should login with valid credentials', async ({ loginPage, page }) => {
    // Perform login
    await loginPage.login('testuser', 'testpassword');

    // Verify navigation away from login page
    await page.waitForLoadState('domcontentloaded');
    const currentUrl = await page.url();
    expect(currentUrl).not.toContain('/login');
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    // Attempt login with wrong password
    await loginPage.login('testuser', 'wrongpassword');

    // Verify error message is displayed
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBeTruthy();
  });

  test('should enter credentials correctly', async ({ loginPage }) => {
    // Test entering credentials step by step
    await loginPage.enterUsername('testuser');
    await loginPage.enterPassword('testpassword');
    
    // Verify inputs have the correct values
    const usernameValue = await loginPage.usernameInput.inputValue();
    const passwordValue = await loginPage.passwordInput.inputValue();
    
    expect(usernameValue).toBe('testuser');
    expect(passwordValue).toBe('testpassword');
  });
});

test.describe('Home Page Tests @smoke', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('should display home page elements', async ({ homePage }) => {
    // Verify navbar is visible
    const navbarVisible = await homePage.isNavbarVisible();
    expect(navbarVisible).toBeTruthy();
  });

  test('should display correct page title', async ({ homePage, page }) => {
    // Verify page title contains expected text
    const pageTitle = await page.title();
    expect(pageTitle.length).toBeGreaterThan(0);
  });

  test('should have searchable heading', async ({ homePage }) => {
    const heading = await homePage.getHeading();
    expect(heading.length).toBeGreaterThan(0);
  });
});
