import{test,expect}from'@playwright/test'

test("@sanity verify visual testing",async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeVisible()
    await page.getByRole('textbox',{name:'Hide/Show Example'}).screenshot({path:'locatorScreenshot.jpeg'})
    await page.getByRole('button',{name:'Hide'}).click()
    await page.screenshot({fullPage:true,path:'screenshot.png'})
await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeHidden()
 expect.soft(await page.screenshot()).toMatchSnapshot('screenshot.png')

})

test('@sanity @E2E TC-2- visual testing on flight app' ,async ({page})=>{
    await page.goto('https://www.flightaware.com/')
    await page.screenshot({path:'flightScreenshot.png'})
     expect(await page.screenshot()).toMatchSnapshot('flightScreenshot.png')

})
test('@sanity TC-3- visual testing on SD' ,async ({page})=>{
    await page.goto('https://www.saucedemo.com/')
    // await page.screenshot({path:'flightScreenshot.png'})
     expect(await page.screenshot()).toMatchSnapshot('SD.png')

})
test("@E2E visual testing on orangeHRM - Login Page",async ({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
expect(await page.screenshot({path:'OrangeHRM_Login.png'})).toMatchSnapshot("Expected_OrangeHRM.png")


})