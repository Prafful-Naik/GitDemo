const {test, expect} = require ('@playwright/test');

test('Handling frames in Playwright', async ({browser})=>
{
 
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   // await page.goto("https://www.google.com/");
   // await page.goBack();
   // await page.goForward();
   await expect(page.getByRole('textbox', { name: 'Hide/Show Example' })).toBeVisible();
   await page.getByRole('button', { name: 'Hide' }).click();
   await expect(page.getByRole('textbox', { name: 'Hide/Show Example' })).toBeHidden();
   await page.getByRole('button', { name: 'Show' }).click();
   await expect(page.getByRole('textbox', { name: 'Hide/Show Example' })).toBeVisible();
   page.on('dialog', dialog => dialog.accept());
   await page.locator('#confirmbtn').click();
   const framepage =page.frameLocator('#courses-iframe');
   await framepage.locator("a[class*='new-navbar-highlighter']").first().click();
   const textcheck = await framepage.locator('div.text h2').textContent();
   console.log(textcheck.split(" ")[1]);


});