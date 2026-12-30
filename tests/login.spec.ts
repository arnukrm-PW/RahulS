import{test,expect,chromium}from'@playwright/test'


let webContext : any

test.beforeAll('TC_01 - login to app ',async()=>{
//Browser Setup
  const browser =  await chromium.launch()
const context = await browser.newContext()
   const page =  await context.newPage()

   // login setup
   await page.goto('https://rahulshettyacademy.com/client/')
   await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
   await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
    await page.getByRole('button',{name:'Login'}).click()
    
await expect(page.locator('//h3')).toHaveText('Automation')

await context.storageState({path:'state.json'})
    const browser1 = await chromium.launch()
     webContext = await browser1.newContext({storageState:'state.json'})     


})

test(" @E2E TC-01-verify header-Automation @sanity",async()=>{
   
const  page = await webContext.newPage()
// await page.pause()
await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
await expect(page.locator('//h3')).toHaveText('Automation')

})

test(' @E2E TC-02-verify Title @sanity',async ()=>{
    const page = await webContext.newPage()
await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
await expect(page).toHaveTitle("Let's Shop")

})