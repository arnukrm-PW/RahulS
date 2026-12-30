import{test,expect}from'@playwright/test'
import { url } from 'node:inspector'

const fakeResponse = {data:[],message: 'No Orders'}

test('security Testing @E2E',async ({page})=>{


  


   page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',async route=>{
   
   
   const response =  await route.fetch()
  await  route.fulfill({response, json: fakeResponse})    
     })
     
        await page.goto('https://rahulshettyacademy.com/client/')
   await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
   await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('button',{name:'ORDERS'}).click()
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
await expect(page.locator('//h3')).toHaveText('Automation')

})

test('security 403 error message @E2E',async ({page})=>{
    page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b313e9ce8731b3270fb126b", route=>{

            route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
        }
    )

    await page.goto('https://rahulshettyacademy.com/client/')
   await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
   await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('button',{name:'ORDERS'}).click()
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
    await page.locator('button:has-text("View")').last().click()
await     expect(page.getByText('You are not authorize to view')).toBeVisible()
})

