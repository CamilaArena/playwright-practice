const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

let loginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
});


test('Successful login using POM', async ({ page }) => {
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page.getByText("Products")).toBeVisible();
});

test('Unsuccessful login using POM', async ({ page }) => {
    await loginPage.login("test", "test");
    await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Username and password do not match any user in this service');
});
