const {expect} = require('playwright/test');
class CheckoutPage{

    constructor(page, email){

        this.email=email;
        this.selectcountrytextfield=page.locator("[placeholder*='Country']");
        this.dropdown=page.locator("[class*='ta-results']");
        this.allcountryoptions=this.dropdown.locator('button');
        this.emaillabel=page.locator(".user__name [type='text']");
        this.creditcardnumbertextfield=page.locator(".field [class='input txt text-validated']");
        this.Dateselectdropdown=page.locator(".form__cc [class='input ddl']");
        this.cvvandnametextfield=page.locator(".form__cc [class='input txt']");
        this.placeorderbutton=page.locator("[class='btnn action__submit ng-star-inserted']");


    }

    async fillshippingInformation(){
        await this.selectcountrytextfield.pressSequentially("Ind");
        const dropdown = this.dropdown;
        await dropdown.waitFor();
        const optionscount=await this.allcountryoptions.count();
        for(let i=0; i<optionscount; ++i)
      {
       const Text=await this.allcountryoptions.nth(i).textContent();
       if(Text ===" India")
       {
        await this.allcountryoptions.nth(i).click();
        break;
       }
}
  await expect(this.emaillabel.first()).toHaveText(this.email)

    }

async fillPersonalInformation(){
await this.creditcardnumbertextfield.fill('');
await this.creditcardnumbertextfield.fill('4444-5555-6666');
await this.Dateselectdropdown.first().selectOption('03');
await this.Dateselectdropdown.last().selectOption('27');
await this.cvvandnametextfield.first().fill('7070');
await this.cvvandnametextfield.last().fill('Prafful Naik');
}

async placeOrder(){
    await this.placeorderbutton.click();
}
}
module.exports={CheckoutPage}