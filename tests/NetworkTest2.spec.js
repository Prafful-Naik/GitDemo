const { test, expect } = require('@playwright/test');

test('Intercepting Network request with continue method', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const EmailID = page.locator('#userEmail');
    const UserPassword = page.locator('#userPassword');
    await EmailID.fill("praffulnaik2709@gmail.com");
    await UserPassword.fill("Prafful@2020");
    await page.getByRole('button',{name : 'Login'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button:has-text('  ORDERS')").click();

    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69e73f98f86ba51a6578a222' }));
    await page.locator('button.btn.btn-primary').first().click();
    await expect(page.getByText('You are not authorize to view')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Automation' })).toBeVisible();
    await expect(page.getByText('Automation Practice')).toBeVisible();
    //await page.pause();
    
});