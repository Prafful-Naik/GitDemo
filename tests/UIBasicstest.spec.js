const {test, expect} = require('playwright/test')


test('broweser context first playwright test', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const Username= page.locator('#username');
const Password= page.locator("[type='password']");
const Signin=page.locator('#signInBtn');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await Username.fill("rahulshettyacademy");
await Password.fill("prafful@123");
await Signin.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect username/password.');
await Username.fill('');
await Username.fill('rahulshettyacademy');
await Password.fill('');
await Password.fill('Learning@830$3mK2');
await Signin.click();
console.log(await page.locator('.card-body a').first().textContent());
console.log(await page.locator('.card-body a').nth(1).textContent());
});

test('Sign in to a login page', async ({browser})=>
{
const context = await browser.newContext();
const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const EmailID= page.locator('#userEmail');
const UserPassword= page.locator('#userPassword');
const LoginButton= page.locator('#login');
await EmailID.fill("praffulnaik2709@gmail.com");
await UserPassword.fill("Prafful@2020");
await LoginButton.click();
console.log(await page.locator('.card-body a').first().textContent());
});




test('Page first playwright test', async ({page})=>
{
await page.goto("https://google.com/");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
});


test('UI Basicstest', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const Username= page.locator('#username');
const Password= page.locator("[type='password']");
const Signin=page.locator('#signInBtn');
const documentlink=page.locator("[href*='qasummit']");
await Username.fill("rahulshettyacademy");
await Password.fill("Learning@830$3mK2");
 const Dropdown = page.locator('select.form-control');
 Dropdown.selectOption('consult');
 await page.locator('.radiotextsty').last().click();
 await expect(page.locator('.radiotextsty').last()).toBeChecked();
 console.log(await page.locator('.radiotextsty').last().isChecked());
 await page.locator('#okayBtn').click();
await page.locator('#terms').click();
await expect(page.locator('#terms')).toBeChecked();
await page.locator('#terms').uncheck();
//expect (await page.locator('#terms').isChecked()).toBeFalsy();
expect (await expect(page.locator('#terms')).not.toBeChecked());
await expect(documentlink).toHaveAttribute("class","blinkingText");
});



test.only('child window handling', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const Username= page.locator('#username');
const documentlink=page.locator("[href*='documents-request']");

const [NewPage]= await Promise.all(
[
context.waitForEvent('page'),//listen for any new page
documentlink.click(),// new page is opened
])

const text = await NewPage.locator('.red').textContent();
const arraytext=text.split('@');
const domain=arraytext[1].split(' ')[0];
await Username.fill(domain);
const enteredvalue = await Username.inputValue();
console.log(enteredvalue);
//page.pause();
});
