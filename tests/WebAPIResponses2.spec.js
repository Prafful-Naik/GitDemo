import { test, expect } from '@playwright/test';

let webContext;
test.beforeAll( async ({browser}) => {
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 const productName= 'ZARA COAT 3';
 await page.getByPlaceholder('email@example.com').fill('praffulnaik2709@gmail.com');
 await page.getByPlaceholder('enter your passsword').fill('Prafful@2020');
await page.getByRole('button',{name : 'Login'}).click();
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
await context.storageState({path:'state.json'});
webContext = await browser.newContext({storageState:'state.json'});

})


test('client App login 1', async ({})=>
{
const page = await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.waitForLoadState('networkidle');
await page.locator('.card-body').filter({ hasText: 'ZARA COAT 3' }).getByRole('button',{name :' Add To Cart'}).click();

await page.getByRole("listitem").getByRole('button',{name :'  Cart '}).click();
await page.locator('.cart li').last().waitFor();
await expect(page.getByText('ZARA COAT 3')).toBeVisible();

await page.getByRole('button',{name :'Checkout'}).click();

await page.getByPlaceholder('Select Country').pressSequentially("Ind");
await page.getByRole('button',{name :'India'}).nth(1).click();

await expect( page.locator(".user__name [type='text']").first()).toHaveText('praffulnaik2709@gmail.com');
await page.locator(".field [class='input txt text-validated']").fill('');
await page.locator(".field [class='input txt text-validated']").fill('4444-5555-6666');
await page.locator(".form__cc [class='input ddl']").first().selectOption('03');
await page.locator(".form__cc [class='input ddl']").last().selectOption('27');
await page.locator(".form__cc [class='input txt']").first().fill('7070');
await page.locator(".form__cc [class='input txt']").last().fill('Prafful Naik');
await page.getByText('Place Order ').click();

await expect(page.getByText('Thankyou for the order.')).toBeVisible();
await page.locator('.hero-primary').waitFor();
const text = await page.locator(".hero-primary").innerText();
console.log(text);
const OrderID = await page.locator('td.em-spacer-1 > label.ng-star-inserted').textContent();
console.log('Order ID = ' + OrderID);
await page.locator("button[routerlink='/dashboard/myorders']").click();
await page.locator('tbody tr').last().waitFor();
const Totalorder=  page.locator('tbody tr');
const ordercount= await Totalorder.count()
console.log('Total order count = ' + ordercount);
const cleanOrderID = OrderID.replace(/\|/g, '').trim();
for(let i=0; i<ordercount; ++i)
{
  const rowOrderID=await Totalorder.nth(i).locator('th').textContent();
  console.log('Row order ID = ' + rowOrderID);
if(rowOrderID.includes(cleanOrderID))
{
  console.log('Order ID matched');
  await Totalorder.nth(i).locator('button').first().click();
  break;
}
}

const orderIDdetails= await page.locator('.col-text').textContent();
expect(OrderID.includes(orderIDdetails)).toBeTruthy();
//await page.pause()
});

test('client App login 2', async ({})=>
{
const page = await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.waitForLoadState('networkidle');
await page.locator('.card-body').filter({ hasText: 'ZARA COAT 3' }).getByRole('button',{name :' Add To Cart'}).click();

await page.getByRole("listitem").getByRole('button',{name :'  Cart '}).click();
await page.locator('.cart li').last().waitFor();
await expect(page.getByText('ZARA COAT 3')).toBeVisible();
});



test('client App login 3', async ({})=>
{
const page = await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.waitForLoadState('networkidle');
await page.locator('.card-body').filter({ hasText: 'ZARA COAT 3' }).getByRole('button',{name :' Add To Cart'}).click();

await page.getByRole("listitem").getByRole('button',{name :'  Cart '}).click();
await page.locator('.cart li').last().waitFor();
await expect(page.getByText('ZARA COAT 3')).toBeVisible();

await page.getByRole('button',{name :'Checkout'}).click();

await page.getByPlaceholder('Select Country').pressSequentially("Ind");
await page.getByRole('button',{name :'India'}).nth(1).click();

await expect( page.locator(".user__name [type='text']").first()).toHaveText('praffulnaik2709@gmail.com');
await page.locator(".field [class='input txt text-validated']").fill('');
await page.locator(".field [class='input txt text-validated']").fill('4444-5555-6666');
await page.locator(".form__cc [class='input ddl']").first().selectOption('03');
await page.locator(".form__cc [class='input ddl']").last().selectOption('27');
await page.locator(".form__cc [class='input txt']").first().fill('7070');
await page.locator(".form__cc [class='input txt']").last().fill('Prafful Naik');
await page.getByText('Place Order ').click();
});