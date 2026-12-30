# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: automationPractice.spec.ts >> TC_01_Navigation GoBack and GoForward Testing
- Location: tests\automationPractice.spec.ts:3:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('TC_01_Navigation GoBack and GoForward Testing',{tag:'@sanity'},async ({page})=>{
  4  | 
> 5  |     await page.goto('/')
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  6  |     await page.getByPlaceholder('Enter Name').type('arun kumar',{delay:500}) //
  7  | await page.goto("https://www.saucedemo.com/")
  8  | await expect (page).toHaveURL(/saucedemo/)
  9  | // await page.close()     
  10 | await page.goBack()
  11 | await expect(page.locator('//h3')).toHaveText('Data Entry Form')
  12 | })
  13 | 
  14 | test("TC_02_hidden Element @E2E",{tag:'@sanity'},async({page})=>{
  15 |     await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
  16 |     await expect(page.getByRole('textbox',{name: 'Input Box 2:'})).toBeHidden()
  17 |     await page.locator('button#toggleInput').click()
  18 |     await expect(page.getByRole('textbox',{name: 'Input Box 2:'})).toBeVisible()
  19 | })
  20 | test("TC_03_toggle CheckBox 2 @E2E",async ({page})=>{
  21 |     await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
  22 |     await expect(page.locator('#checkbox2')).toBeHidden()
  23 |     await page.getByText('Toggle Checkbox 2').click()
  24 | await expect(page.locator('#checkbox2')).toBeVisible()
  25 | 
  26 | })
  27 | test("TC_04_ajax loaded check @E2E",async({page})=>{
  28 |     await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
  29 |     await expect(page.getByRole('heading',{name:'AJAX Content Loaded'})).toBeHidden()
  30 |     await page.getByRole('button',{name: 'Load AJAX Content'}).click()
  31 |     await expect(page.getByRole('heading',{name:'AJAX Content Loaded'})).toBeVisible()
  32 | })
  33 | test("TC_05_upload file @E2E",async({page})=>{
  34 |     await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
  35 |     await page.locator('#singleFileInput').setInputFiles('C:/Users/user/Pictures/TRADE TIP         .jpg')
  36 |     await page.getByRole('button',{name:'Upload Single File'}).click()
  37 |     await expect(page.locator('#singleFileStatus')).toContainText('Single file selected:')
  38 |     // await page.waitForTimeout(5000)
  39 | })
  40 | test("TC_06_upload multiple files @E2E",async ({page})=>{
  41 |     await page.goto('https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html')
  42 | await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/user/Pictures/Screenshots/arun.png','C:/Users/user/Pictures/Screenshots/shiva.png'])
  43 | await page.getByRole('button',{name: 'Upload Multiple Files'}).click()
  44 | await page.waitForTimeout(5000)
  45 | await expect(page.locator('#multipleFilesStatus')).toContainText('Multiple files selected:')
  46 | await page.waitForTimeout(5000)
  47 | })
  48 | 
```