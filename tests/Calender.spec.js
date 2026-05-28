const {expect, test} = require('@playwright/test');

test('Calender Playwright automation', async({browser})=>
    
{
    const Month= 4;
    const Year=2026;
    const Date=10;

    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator('.react-date-picker__inputGroup').first().click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(Year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(Number(Month-1)).click();
    await page.locator("button.react-calendar__tile:has-text('"+Date+"')").click();
    //await page.pause();

});