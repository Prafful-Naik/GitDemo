
const {expect} = require('@playwright/test');
class APIUtils{


constructor(Apicontext, Logindetails)
{
this.Apicontext = Apicontext;
this.Logindetails = Logindetails;
}


    async getToken()
{
  const LoginResponse = await this.Apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {data : this.Logindetails})
  expect(LoginResponse.ok()).toBeTruthy();
  const LoginResponseData = await LoginResponse.json();
  let token = LoginResponseData.token;
  console.log(token);
  return token;
    }

async createOrder(OrderPayload){
    let response = {};
    response.token = await this.getToken();
     
   const OrderResponse = await this.Apicontext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
     {
      data :OrderPayload,
      headers : {
        'authorization' : response.token,
       'content-type' : 'application/json',
      }
    
    })
    expect(OrderResponse.ok()).toBeTruthy();
    const OrderResponseData = await OrderResponse.json();
    let OrderID = OrderResponseData.orders[0];
    response.OrderID = OrderID;
    return response;

}
}
module.exports = {APIUtils};