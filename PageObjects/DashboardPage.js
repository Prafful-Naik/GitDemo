class DashboardPage {

    constructor(page){

        this.products=page.locator('.card-body');
        this.productstext=page.locator(".card-body b");
        this.addtocartbutton=page.locator("[routerlink='/dashboard/cart']");


    }

    async searchProduct(productName){
       await this.productstext.first().waitFor();
       const titles = await this.productstext.allTextContents();
       console.log(titles);
       const productCount = await this.products.count();
       for(let i=0; i<productCount; ++i)
    {
  if(await this.products.nth(i).locator('b').textContent()=== productName){
    await this.products.nth(i).locator('text= Add To Cart').click();
    break;
  }
}
    }

    async navigateToCart(){
       await this.addtocartbutton.click();
    }
}
module.exports = {DashboardPage};