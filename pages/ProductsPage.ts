import { Page } from '@playwright/test';

export class ProductsPage {
    constructor(private page: Page) {}

    async addToCart() {
        await this.page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        await this.page.getByTestId('shopping-cart-link').click();
    }
}