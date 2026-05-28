const { expect, test } = require('playwright/test');
const { LoginPage } = require('../PageObjects/LoginPage');
const { DashboardPage } = require('../PageObjects/DashboardPage');
const { MycartPage } = require('../PageObjects/MycartPage');
const { CheckoutPage } = require('../PageObjects/CheckoutPage');
const { OrderConfirmationPage } = require('../PageObjects/OrderConfirmationPage');
const { YourordersPage } = require('../PageObjects/YourOrdersPage');
const { OrderSummaryPage } = require('../PageObjects/OrderSummaryPage');
const testData= JSON.parse(JSON.stringify(require('../Utils/placeorderTestData.json')));

for(const data of testData){
test(`client App login for ${data.productName}`, async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 

  const loginPage = new LoginPage(page);
  await loginPage.goTo();
  await loginPage.validLogin(data.email, data.userpassword);

  const dashboard = new DashboardPage(page);
  await dashboard.searchProduct(data.productName);
  await dashboard.navigateToCart();

  const mycartPagepage = new MycartPage(page, data.productName);
  await mycartPagepage.checkout();

  const checkoutpage = new CheckoutPage(page, data.email);
  await checkoutpage.fillshippingInformation();
  await checkoutpage.fillPersonalInformation();
  await checkoutpage.placeOrder();

  const orderConfirmationpage = new OrderConfirmationPage(page);
  await orderConfirmationpage.confirmOrdertext();
  const getOrderId = await orderConfirmationpage.getOrderID();
  await orderConfirmationpage.navigatetoMyOrdersPage();
  console.log(getOrderId);


  const yourordersPage = new YourordersPage(page);
  await yourordersPage.validateOrderIDinMyOrdersPage(getOrderId);

  const orderSummaryPage = new OrderSummaryPage(page);
  await orderSummaryPage.ValidateOrderIDinOrderSummaryPage(getOrderId);


  //await page.pause();
});

}


