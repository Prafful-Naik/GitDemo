const {expect , test}= require('playwright/test');

test('@Web Sign in to a login page', async ({browser})=>
{

const context = await browser.newContext();
const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const EmailID= page.locator('#userEmail');
const UserPassword= page.locator('#userPassword');
const LoginButton= page.locator("[value='Login']");
await EmailID.fill("praffulnaik2709@gmail.com");
await UserPassword.fill("Prafful@2020");
await LoginButton.click();
  await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
});




test.only('client App login', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 const productName= 'ZARA COAT 3';
 const email= 'praffulnaik2709@gmail.com';
  const products= page.locator('.card-body');
const emailID = page.locator('#userEmail');
const userPassword = page.locator('#userPassword');
const loginButton = page.locator("[value='Login']");
await emailID.fill(email);
await userPassword.fill("Prafful@2020");
await loginButton.click();
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);
const productCount = await products.count();
for(let i=0; i<productCount; ++i)
{
  if(await products.nth(i).locator('b').textContent()=== productName){
    await products.nth(i).locator('text= Add To Cart').click();
    break;
  }
}
await page.locator("[routerlink='/dashboard/cart']").click();
await page.locator('.cart li').last().waitFor();
const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
await page.locator('text=Checkout').click();
await page.locator("[placeholder*='Country']").pressSequentially("Ind");
const dropdown = page.locator("[class*='ta-results']");
await dropdown.waitFor();
const optionscount=await dropdown.locator('button').count();
for(let i=0; i<optionscount; ++i)
{
       const Text=await dropdown.locator('button').nth(i).textContent();
       if(Text ===" India")
       {
        await dropdown.locator('button').nth(i).click();
        break;
       }

}
await expect( page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".field [class='input txt text-validated']").fill('');
await page.locator(".field [class='input txt text-validated']").fill('4444-5555-6666');
await page.locator(".form__cc [class='input ddl']").first().selectOption('03');
await page.locator(".form__cc [class='input ddl']").last().selectOption('27');
await page.locator(".form__cc [class='input txt']").first().fill('7070');
await page.locator(".form__cc [class='input txt']").last().fill('Prafful Naik');
await page.locator("[class='btnn action__submit ng-star-inserted']").click();
await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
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
//await page.pause();
});



