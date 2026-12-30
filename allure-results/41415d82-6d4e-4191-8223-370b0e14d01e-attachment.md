# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dataEntryForm.spec.ts >> TC_01-DEF-Email
- Location: tests\dataEntryForm.spec.ts:9:6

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
  3  | test('TC_01-DEF-Name',async ({page})=>{
  4  |     await page.goto('/')
  5  |   await page.locator('input#name').fill("arun singh")
  6  |   await expect(page.locator('input#name')).toHaveValue("arun singh")
  7  | })
  8  | 
  9  | test.only('TC_01-DEF-Email',async ({page})=>{
> 10 |     await page.goto('/')
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  11 |   await page.locator('input#email').fill("arun@singh")
  12 |   await expect(page.locator('input#email')).toContainText('arun@singh')
  13 |   await page.goBack()
  14 |   await page.goForward()
  15 | })
```