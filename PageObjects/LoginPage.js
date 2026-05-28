class LoginPage{

    constructor(page){

        this.page=page;
        this.emailId=page.locator('#userEmail');
        this.userpassword=page.locator('#userPassword');
        this.loginbutton =page.locator("[value='Login']");
        this.products=page.locator('.card-body');
    }

    async goTo(){
       await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(email, userpassword){
        await  this.emailId.fill(email);
        await  this.userpassword.fill(userpassword);
        await  this.loginbutton.click();
        await page.waitForLoadState('networkidle');

    }


}
module.exports = {LoginPage};