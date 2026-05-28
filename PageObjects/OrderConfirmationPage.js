const { expect } = require('playwright/test');
class OrderConfirmationPage {

    constructor(page) {

        this.thankyouforordertext = page.locator('h1.hero-primary');
        this.orderID = page.locator('td.em-spacer-1 > label.ng-star-inserted');
        this.ordersbutton = page.locator("button[routerlink='/dashboard/myorders']");

    }

    async confirmOrdertext() {
        await this.thankyouforordertext.waitFor();
        await expect(this.thankyouforordertext).toHaveText(' Thankyou for the order. ');
        const text = await this.thankyouforordertext.innerText();
        console.log(text);
    }

    async getOrderID() {
        const OrderID = await this.orderID.textContent();
        console.log('Order ID = ' + OrderID);
        return OrderID;
    }

    async navigatetoMyOrdersPage() {
        this.ordersbutton.click();
    }

}
module.exports = { OrderConfirmationPage }