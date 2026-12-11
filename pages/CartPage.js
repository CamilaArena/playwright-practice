class CartPage {
    constructor(page) {
        this.page = page;
        this.backpackItem = page.getByText('Sauce Labs Backpack', { exact: true });
        this.bikeLightItem = page.getByText('Sauce Labs Bike Light', { exact: true });
        this.removeBackpackButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async removeBackpack() {
        await this.removeBackpackButton.click();
    }
}

module.exports = { CartPage };