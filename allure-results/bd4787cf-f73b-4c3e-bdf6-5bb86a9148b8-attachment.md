# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dialogue.spec.ts >> TC-4 - handling dialogue Box - Prompt Btn
- Location: tests\dialogue.spec.ts:30:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"

```

# Test source

```ts
  1  | import{test,expect}from'@playwright/test'
  2  | 
  3  | test('TC-1 - handling dialogue Box - Accept', async ({page})=>{
  4  |     await page.goto('/')
  5  |     
  6  |     //    await page.pause()
  7  |      page.on('dialog',dialog=>dialog.accept())
  8  | await page.locator('button#alertBtn').click()
  9  | await page.waitForTimeout(5000)
  10 | })
  11 | 
  12 | test('TC-2 - handling dialogue Box - Accept', async ({page})=>{
  13 |     await page.goto('/')
  14 |     
  15 |         // await page.pause()
  16 |      page.on('dialog',dialog=>dialog.accept())
  17 | await page.locator('button#confirmBtn').click()
  18 |  await page.waitForTimeout(5000)
  19 | })
  20 | 
  21 | test('TC-3 - handling dialogue Box - dismiss', async ({page})=>{
  22 |     await page.goto('/')
  23 |     
  24 |     //    await page.pause()
  25 |      page.on('dialog',dialog=>dialog.dismiss())
  26 | await page.locator('button#confirmBtn').click()
  27 | 
  28 | })
  29 | 
  30 | test('TC-4 - handling dialogue Box - Prompt Btn', async ({page})=>{
> 31 |     await page.goto('/')
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  32 |     
  33 |     //    await page.pause()
  34 |      page.on('dialog',dialog=>dialog.accept('arun singh'))
  35 | await page.locator('button#promptBtn').click()
  36 |  await page.waitForTimeout(5000)
  37 | await expect(page.locator('p#demo')).toContainText('Hello ')
  38 | })
  39 | 
  40 | test('TC-5 - Hover ', async ({page})=>{
  41 |     await page.goto('/')
  42 |         // await page.pause()
  43 | await page.getByText('Point Me').hover()
  44 | await page.getByRole('link',{name:'Mobiles'}).click()
  45 | 
  46 | 
  47 | 
  48 | 
  49 | })
  50 | 
```