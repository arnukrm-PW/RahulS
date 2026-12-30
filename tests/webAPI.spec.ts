import{test,expect,request}from'@playwright/test'

let userToken : any;
let loginPayload = {
        userEmail: "arnukrm0@gmail.com",
        userPassword: "Satyam@143"}
let orderPayload={orders: [{country: "Russian Federation", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}   


test.beforeAll(async()=>{

const apiContext =  await  request.newContext()
 const apiResponse = await  apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {data:loginPayload})

expect(apiResponse.ok()).toBeTruthy()

const apiData = await  apiResponse.json()
 userToken = apiData.token
console.log(userToken)


//

const apiContextLogin= await request.newContext()
const apiOrder = await  apiContextLogin.post('https://rahulshettyacademy.com/api/ecom/order/create-order',{
    data:orderPayload,
    headers:{
        'Authorization' : userToken,
        'Content-Type'  : 'application/json'
    }
    })

    const apiOrderJson = await apiOrder.json()
console.log(apiOrderJson)

})



test("validate API for login to UI @E2E", async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('userToken',value);
    },userToken)

 
})