import { test } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import { user } from '../test-data/user.js';

test('Successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('https://demowebshop.tricentis.com/login');

  await loginPage.login(user.email, user.password);
  await loginPage.isLoggedIn();
});