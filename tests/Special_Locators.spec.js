import {expect, test} from '@playwright/test';

test('Playright special locator', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");
    await expect(page.getByRole('link', { name: 'ProtoCommerce' })).toHaveText('ProtoCommerce');
    await page.getByPlaceholder('Password').fill("abc123");
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole('link',{name:'Shop'}).click();
    await page.locator('app-card').filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    

});