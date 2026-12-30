# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidation.spec.ts >> @E2E visual testing on orangeHRM - Login Page
- Location: tests\moreValidation.spec.ts:26:1

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  240260 pixels (ratio 0.27 of all image pixels) are different.

  Snapshot: Expected_OrangeHRM.png

```

# Test source

```ts
  1  | import{test,expect}from'@playwright/test'
  2  | 
  3  | test("@sanity verify visual testing",async ({page})=>{
  4  |     await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
  5  |     await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeVisible()
  6  |     await page.getByRole('textbox',{name:'Hide/Show Example'}).screenshot({path:'locatorScreenshot.jpeg'})
  7  |     await page.getByRole('button',{name:'Hide'}).click()
  8  |     await page.screenshot({fullPage:true,path:'screenshot.png'})
  9  | await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeHidden()
  10 |  expect.soft(await page.screenshot()).toMatchSnapshot('screenshot.png')
  11 | 
  12 | })
  13 | 
  14 | test('@sanity @E2E TC-2- visual testing on flight app' ,async ({page})=>{
  15 |     await page.goto('https://www.flightaware.com/')
  16 |     await page.screenshot({path:'flightScreenshot.png'})
  17 |      expect(await page.screenshot()).toMatchSnapshot('flightScreenshot.png')
  18 | 
  19 | })
  20 | test('@sanity TC-3- visual testing on SD' ,async ({page})=>{
  21 |     await page.goto('https://www.saucedemo.com/')
  22 |     // await page.screenshot({path:'flightScreenshot.png'})
  23 |      expect(await page.screenshot()).toMatchSnapshot('SD.png')
  24 | 
  25 | })
  26 | test("@E2E visual testing on orangeHRM - Login Page",async ({page})=>{
  27 | 
  28 | await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
> 29 | expect(await page.screenshot({path:'OrangeHRM_Login.png'})).toMatchSnapshot("Expected_OrangeHRM.png")
     |                                                             ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  30 | 
  31 | 
  32 | })
```