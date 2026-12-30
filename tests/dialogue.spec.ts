import{test,expect}from'@playwright/test'

test('TC-1 - handling dialogue Box - Accept', async ({page})=>{
    await page.goto('/')
    
    //    await page.pause()
     page.on('dialog',dialog=>dialog.accept())
await page.locator('button#alertBtn').click()
await page.waitForTimeout(5000)
})

test('TC-2 - handling dialogue Box - Accept @E2E', async ({page})=>{
    await page.goto('/')
    
        // await page.pause()
     page.on('dialog',dialog=>dialog.accept())
await page.locator('button#confirmBtn').click()
 await page.waitForTimeout(5000)
})

test('TC-3 - handling dialogue Box - dismiss @E2E', async ({page})=>{
    await page.goto('/')
    
    //    await page.pause()
     page.on('dialog',dialog=>dialog.dismiss())
await page.locator('button#confirmBtn').click()

})

test('TC-4 - handling dialogue Box - Prompt Btn @E2E', async ({page})=>{
    await page.goto('/')
    
    //    await page.pause()
     page.on('dialog',dialog=>dialog.accept('arun singh'))
await page.locator('button#promptBtn').click()
 await page.waitForTimeout(5000)
await expect(page.locator('p#demo')).toContainText('Hello ')
})

test(' @E2E TC-5 - Hover ', async ({page})=>{
    await page.goto('/')
        // await page.pause()
await page.getByText('Point Me').hover()
await page.getByRole('link',{name:'Mobiles'}).click()




})
