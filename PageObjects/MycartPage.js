const {expect} = require('playwright/test');

class MycartPage{

constructor(page, productName){
    this.mycart=page.locator('.cart li');
    this.mycarttext=page.locator('h3').filter({ hasText: productName });
    this.checkoutbutton=page.locator('text=Checkout');
}

async checkout(){
    await this.mycart.last().waitFor();
    const bool=await this.mycarttext.isVisible();
    expect(bool).toBeTruthy();
    await this.checkoutbutton.click();

}
}
module.exports={MycartPage}