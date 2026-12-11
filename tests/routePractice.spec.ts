import { test, expect } from '@playwright/test'
import cred from "../testData/liveCode.json"

test('route test', async ({ page }) => {

    await page.route('**/*{png,jpg,jpeg}', async route => {
        await route.abort();
    })

    await page.goto('https://www.saucedemo.com/');
    await page.locator("#user-name").fill(cred.username);
    await page.locator("#password").fill(cred.password);
    await page.locator('#login-button').click();
    await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');





})