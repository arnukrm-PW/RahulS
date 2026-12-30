import{test,expect,request}from'@playwright/test'


const loginPayload = {userEmail: "arnukrm0@gmail.com", userPassword: "Satyam@143"}
let userApiToken : any;
test.beforeAll(async()=>
{
const apiContext = await request.newContext()
const apiResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',{
    data:loginPayload
})

expect(apiResponse.ok()).toBeTruthy()
const apiJSON = await apiResponse.json()
userApiToken=apiJSON.token
 console.log(apiJSON.token)
expect(apiResponse.status()).toBe(200)
//set token to webUI for autologin

})

test('Test - 01 @E2E' ,async ()=>
{
console.log(userApiToken)
})