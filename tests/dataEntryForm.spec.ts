import{test,expect}from'@playwright/test'

test('TC_01-DEF-Name @E2E',async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/')
  await page.locator('input#name').fill("arun singh")
  await expect(page.locator('input#name')).toHaveValue("arun singh")
})

test('TC_01-DEF-Email @E2E',async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/')
  await page.locator('input#email').fill("arun@singh")
  await expect(page.locator('input#email')).toContainText('arun@singh')
  await page.goBack()
  await page.goForward()
})