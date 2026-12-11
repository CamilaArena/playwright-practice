class ProductsPage {
    constructor(page) {
        this.page = page;
        this.backpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.bikeLightButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.pageTitle = page.getByText("Products");
    }

    async addBackpack() {
        await this.backpackButton.click();
    }

    async addBikeLight() {
        await this.bikeLightButton.click();
    }

    async openCart(){
        await this.cartLink.click();
    }
}

module.exports = { ProductsPage };