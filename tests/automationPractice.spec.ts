import {test,expect} from '@playwright/test'

test('TC_01_Navigation GoBack and GoForward Testing',{tag:'@sanity'},async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByPlaceholder('Enter Name').fill('Arun Kumar') //
await page.goto("https://www.saucedemo.com/")
await expect (page).toHaveURL(/saucedemo/)
// await page.close()     
await page.goBack()
await expect(page.locator('//h3')).toHaveText('Data Entry Form')
})

test("TC_02_hidden Element @E2E",{tag:'@sanity'},async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
    await expect(page.getByRole('textbox',{name: 'Input Box 2:'})).toBeHidden()
    await page.locator('button#toggleInput').click()
    await expect(page.getByRole('textbox',{name: 'Input Box 2:'})).toBeVisible()
})
test("TC_03_toggle CheckBox 2 @E2E",async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
    await expect(page.locator('#checkbox2')).toBeHidden()
    await page.getByText('Toggle Checkbox 2').click()
await expect(page.locator('#checkbox2')).toBeVisible()

})
test("TC_04_ajax loaded check @E2E",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
    await expect(page.getByRole('heading',{name:'AJAX Content Loaded'})).toBeHidden()
    await page.getByRole('button',{name: 'Load AJAX Content'}).click()
    await expect(page.getByRole('heading',{name:'AJAX Content Loaded'})).toBeVisible()
})
test("TC_05_upload file @E2E",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
    await page.locator('#singleFileInput').setInputFiles('C:/Users/user/Pictures/TRADE TIP         .jpg')
    await page.getByRole('button',{name:'Upload Single File'}).click()
    await expect(page.locator('#singleFileStatus')).toContainText('Single file selected:')
    // await page.waitForTimeout(5000)
})
test("TC_06_upload multiple files @E2E",async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/user/Pictures/Screenshots/arun.png','C:/Users/user/Pictures/Screenshots/shiva.png'])
await page.getByRole('button',{name: 'Upload Multiple Files'}).click()
await page.waitForTimeout(5000)
await expect(page.locator('#multipleFilesStatus')).toContainText('Multiple files selected:')
await page.waitForTimeout(5000)
})
