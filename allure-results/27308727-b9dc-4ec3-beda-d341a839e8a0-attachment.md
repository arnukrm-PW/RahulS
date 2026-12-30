# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >>  @E2E TC-01-verify header-Automation @sanity
- Location: tests\login.spec.ts:27:1

# Error details

```
Error: browserType.launch: Executable doesn't exist at C:\WINDOWS\system32\config\systemprofile\AppData\Local\ms-playwright\chromium_headless_shell-1260\chrome-headless-shell-win64\chrome-headless-shell.exe
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```

# Test source

```ts
  1  | import{test,expect,chromium}from'@playwright/test'
  2  | 
  3  | 
  4  | let webContext : any
  5  | 
  6  | test.beforeAll('TC_01 - login to app ',async()=>{
  7  | //Browser Setup
> 8  |   const browser =  await chromium.launch()
     |                                   ^ Error: browserType.launch: Executable doesn't exist at C:\WINDOWS\system32\config\systemprofile\AppData\Local\ms-playwright\chromium_headless_shell-1260\chrome-headless-shell-win64\chrome-headless-shell.exe
  9  | const context = await browser.newContext()
  10 |    const page =  await context.newPage()
  11 | 
  12 |    // login setup
  13 |    await page.goto('https://rahulshettyacademy.com/client/')
  14 |    await page.getByPlaceholder('email@example.com').fill('arnukrm0@gmail.com')
  15 |    await page.getByPlaceholder('enter your passsword').fill('Satyam@143')
  16 |     await page.getByRole('button',{name:'Login'}).click()
  17 |     
  18 | await expect(page.locator('//h3')).toHaveText('Automation')
  19 | 
  20 | await context.storageState({path:'state.json'})
  21 |     const browser1 = await chromium.launch()
  22 |      webContext = await browser1.newContext({storageState:'state.json'})     
  23 | 
  24 | 
  25 | })
  26 | 
  27 | test(" @E2E TC-01-verify header-Automation @sanity",async()=>{
  28 |    
  29 | const  page = await webContext.newPage()
  30 | // await page.pause()
  31 | await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
  32 | await expect(page.locator('//h3')).toHaveText('Automation')
  33 | 
  34 | })
  35 | 
  36 | test(' @E2E TC-02-verify Title @sanity',async ()=>{
  37 |     const page = await webContext.newPage()
  38 | await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
  39 | await expect(page).toHaveTitle("Let's Shop")
  40 | 
  41 | })
```