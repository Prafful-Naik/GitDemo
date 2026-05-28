const {test , expect, request} = require('@playwright/test')
const {APIUtils} = require('../Utils/APIUtils');

const Logindetails = {userEmail : 'praffulnaik2709@gmail.com', userPassword : 'Prafful@2020'};
const OrderPayload = {orders: [{country: "India", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}

let response;
let Apicontext;


test.beforeAll( async () => {
Apicontext = await request.newContext();
const Apiutil = new APIUtils(Apicontext, Logindetails);
response = await Apiutil.createOrder(OrderPayload);
});

test('@API client App login', async ({browser})=>
{
const context = await browser.newContext();
const Apiutil = new APIUtils(Apicontext, Logindetails);
await context.addInitScript((value) => {
  window.localStorage.setItem('token', value);
}, response.token);

const page = await context.newPage();

const productName= 'ZARA COAT 3';
await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
/*await page.locator('.card-body').filter({ hasText: 'ZARA COAT 3' }).getByRole('button',{name :' Add To Cart'}).click();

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
console.log('Order ID = ' + OrderID);*/
await page.locator("button[routerlink='/dashboard/myorders']").click();
await page.locator('tbody tr').last().waitFor();
const Totalorder=  page.locator('tbody tr');
const ordercount= await Totalorder.count()
console.log('Total order count = ' + ordercount);
const cleanOrderID = response.OrderID.replace(/\|/g, '').trim();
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
expect(cleanOrderID.includes(orderIDdetails)).toBeTruthy();
//await page.pause()
});