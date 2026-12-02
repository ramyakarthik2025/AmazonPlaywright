const base = require('@playwright/test');
const { LoginPage } = require('../pageobjects/loginPage');

exports.customTest = base.test.extend(
    {
        authenticatedPage: async({ browser}, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();
            const loginPage = new LoginPage(page);
            const login = await loginPage.gotoLoginPage();          
            await use(page);
            await context.close();
        },   
})