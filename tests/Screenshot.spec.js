const {test, expect}= require('@playwright/test');

test('Screenshot test', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByRole('button', { name: 'Hide' }).click();
    //await page.locator('legend:has-text("Web Table Fixed header")').scrollIntoViewIfNeeded();
    await page.locator('div.totalAmount').scrollIntoViewIfNeeded();
    await page.screenshot({path : 'screenshot.png'});
    await page.getByRole('button', { name: 'Show' }).click();
    await page.locator('input.displayed-class').screenshot({path : 'screenshot2.png'});

});


test('Visual Testing ', async ({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    expect(await page.screenshot()).toMatchSnapshot('AutomationPracticePage.png');
});

