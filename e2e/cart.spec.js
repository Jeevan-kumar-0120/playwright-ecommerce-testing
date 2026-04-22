const { test, expect } = require('@playwright/test');

test('User adds product to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add product to cart
  await page.click('.inventory_item button');

  // Go to cart
  await page.click('.shopping_cart_link');

  // Verify product is added
  await expect(page.locator('.cart_item')).toBeVisible();
});