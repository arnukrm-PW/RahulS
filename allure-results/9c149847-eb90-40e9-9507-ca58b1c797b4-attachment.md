# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: security.spec.ts >> security 403 error message @E2E
- Location: tests\security.spec.ts:29:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('You are not authorize to view')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('You are not authorize to view') with timeout 5000ms
  - waiting for getByText('You are not authorize to view')

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart"
    - listitem:
      - button "Sign Out"
- paragraph: Thank you for Shopping With Us
- text: order summary Order Id 6b346e8be8731b327001f2fa Billing Address
- paragraph: arnukrm0@gmail.com
- paragraph: Country - Russian Federation
- text: Delivery Address
- paragraph: arnukrm0@gmail.com
- paragraph: Country - Russian Federation
- text: Product Ordered
- img
- text: iphone 13 pro by ECOM $ 55000 View Orders
```

# Test source

```ts
  1  | import{test,expect}from'@playwright/test'
  2  | import { url } from 'node:inspector'
  3  | 
  4  | const fakeResponse = {data:[],message: 'No Orders'}
  5  | 
  6  | test('security Testing @E2E',async ({page})=>{
  7  | 
  8  | 
  9  |   
  10 | 
  11 | 
  12 |    page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',async route=>{
  13 |    
  14 |    
  15 |    const response =  await route.fetch()
  16 |   await  route.fulfill({response, json: fakeResponse})    
  17 |      })
  18 |      
  19 |         await page.goto('https://rahulshettyacademy.com/client/')
  20 |    await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
  21 |    await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
  22 |     await page.getByRole('button',{name:'Login'}).click()
  23 |     await page.getByRole('button',{name:'ORDERS'}).click()
  24 |     await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
  25 | await expect(page.locator('//h3')).toHaveText('Automation')
  26 | 
  27 | })
  28 | 
  29 | test('security 403 error message @E2E',async ({page})=>{
  30 |     page.route(
  31 |         "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b313e9ce8731b3270fb126b", route=>{
  32 | 
  33 |             route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
  34 |         }
  35 |     )
  36 | 
  37 |     await page.goto('https://rahulshettyacademy.com/client/')
  38 |    await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
  39 |    await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
  40 |     await page.getByRole('button',{name:'Login'}).click()
  41 |     await page.getByRole('button',{name:'ORDERS'}).click()
  42 |     await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
  43 |     await page.locator('button:has-text("View")').last().click()
> 44 | await     expect(page.getByText('You are not authorize to view')).toBeVisible()
     |                                                                   ^ Error: expect(locator).toBeVisible() failed
  45 | })
  46 | 
  47 | 
```