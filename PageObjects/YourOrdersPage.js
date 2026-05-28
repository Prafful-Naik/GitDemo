class YourordersPage {

    constructor(page) {
        this.listofallorders = page.locator('tbody tr');

    }

   async  validateOrderIDinMyOrdersPage(getOrderId) {
        await this.listofallorders.last().waitFor();
        const Totalorder = this.listofallorders;
        const ordercount = await Totalorder.count()
        console.log('Total order count = ' + ordercount);
        const cleanOrderID = getOrderId.replace(/\|/g, '').trim();
        for (let i = 0; i < ordercount; ++i) {
            const rowOrderID = await Totalorder.nth(i).locator('th').textContent();
            console.log('Row order ID = ' + rowOrderID);
            if (rowOrderID.includes(cleanOrderID)) {
                console.log('Order ID matched');
                await Totalorder.nth(i).locator('button').first().click();
                break;
            }
        }
    }
}
module.exports={YourordersPage}