// tests/add_to_cart.spec.js
import { test } from '@playwright/test';
import HomePage from '../pages/HomePage.js';

test('Demo Web Shop - Add to Cart', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.addFirstProductToCart();
});