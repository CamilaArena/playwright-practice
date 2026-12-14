class DynamicProductsPage {

    constructor(page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.pageTitle = page.getByText('Products', { exact: true });
}

    getProductButton(product) {
        return this.page.locator(`[data-test="add-to-cart-${product}"]`);
    }

    async addProduct(product) {
        await this.getProductButton(product).click();
    }

    async openCart(){
        await this.cartLink.click();
    }
}

module.exports = { DynamicProductsPage };