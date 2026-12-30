import{test,expect}from'@playwright/test'

test('iframe locators @E2E',async ({page})=>{

    await page.goto('/')
    const text = await page.locator('.titlewrapper h1').innerText()
    console.log(text)
    const word = text.split(' ') [2]
     console.log(word)
})