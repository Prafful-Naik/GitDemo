const { expect } = require('playwright/test');
class OrderSummaryPage{

    constructor(page){
        this.orderID=page.locator('.col-text');
    }

    async ValidateOrderIDinOrderSummaryPage(getOrderId){
        const orderIDdetails= await this.orderID.textContent();
        expect(getOrderId.includes(orderIDdetails)).toBeTruthy();
    }

}
module.exports={OrderSummaryPage}