import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('should complete a checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await productsPage.addToCart();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

    await checkoutPage.fillForm('Jorge', 'Toledo', '37245000');
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
});