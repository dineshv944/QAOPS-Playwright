import { test, expect } from '@playwright/test'
import testData from "../testData/liveCode.json"

test('live coding sauceDemo', async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill(testData.username);
    await page.locator("#password").fill(testData.password);
    await page.locator('#login-button').click();
    await expect(page.locator('.app_logo')).toContainText('Swag');
    const dropdown = await page.locator('.product_sort_container');
    await dropdown.selectOption('Price (low to high)');

    await page.locator('.inventory_item').filter({ hasText: "Sauce Labs Onesie" }).getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_badge').click();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Onesie');

})








