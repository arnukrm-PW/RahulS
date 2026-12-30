import{test,expect}from'@playwright/test'


const fakeloadedResponse = { data:[],message:'No Orders'}
test(' @sanity @E2E NetworkMocking',async ({page})=>{

    
    page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',async route =>{
      const response =await  route.fetch()
      await   route.fulfill({response , json:fakeloadedResponse})
    })
await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
await page.locator('#login').click()
await expect(page).toHaveTitle("Let's Shop")
await page.getByRole('button',{name:'ORDERS'}).click()

await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')

await expect(page.getByText('You have No Orders to show at this time.')).toBeVisible()


})