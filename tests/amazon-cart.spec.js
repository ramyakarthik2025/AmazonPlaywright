const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pageobjects/loginPage');
const { customTest } = require('../fixtures/loginFixture');
const cartUrl = 'https://www.amazon.com/gp/cart/view.html?ref_=nav_cart';

customTest("go to cart page and verify the title", async ({ authenticatedPage }) => {
    await authenticatedPage.locator('#nav-cart-text-container').click();
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await expect(authenticatedPage).toHaveURL(cartUrl);
    await expect(authenticatedPage).toHaveTitle('Amazon.com Shopping Cart');
})







