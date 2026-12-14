const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { CartPage } = require('../../pages/CartPage');
const { DynamicProductsPage } = require('../../pages/DynamicProductsPage');

let loginPage;
let cartPage;
let dynamicProductsPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    cartPage = new CartPage(page);
    dynamicProductsPage = new DynamicProductsPage(page);

    await loginPage.navigate();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(dynamicProductsPage.pageTitle).toBeVisible();
});

test('Add one product dynamically', async () => {
    await dynamicProductsPage.addProduct("sauce-labs-backpack");
    await expect(dynamicProductsPage.cartBadge).toHaveText("1");
    await dynamicProductsPage.openCart();
    await expect(cartPage.backpackItem).toBeVisible();
});


test('Add multiple products dynamically', async () => {
    await dynamicProductsPage.addProduct("sauce-labs-backpack");
    await dynamicProductsPage.addProduct("sauce-labs-bike-light");
    await expect(dynamicProductsPage.cartBadge).toHaveText("2");
    await dynamicProductsPage.openCart();
    await expect(cartPage.backpackItem).toBeVisible();
    await expect(cartPage.bikeLightItem).toBeVisible();
});