const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');

let loginPage;
let cartPage;
let productsPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    cartPage = new CartPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigate();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(productsPage.pageTitle).toBeVisible();
});

test('Add one product to cart', async () => {
    await productsPage.addBackpack();
    await expect(productsPage.cartBadge).toHaveText("1");
    await productsPage.openCart();
    await expect(cartPage.backpackItem).toBeVisible();
});

test('Add multiple products to cart', async () => {
    await productsPage.addBackpack();
    await productsPage.addBikeLight();
    await expect(productsPage.cartBadge).toHaveText("2");
    await productsPage.openCart();
    await expect(cartPage.backpackItem).toBeVisible();
    await expect(cartPage.bikeLightItem).toBeVisible();
});

test('Remove product from cart', async () => {
    await productsPage.addBackpack();
    await productsPage.openCart();
    await expect(cartPage.backpackItem).toBeVisible();
    await cartPage.removeBackpack();
    await expect(cartPage.backpackItem).not.toBeVisible();
    await expect(cartPage.cartBadge).not.toBeVisible();
});