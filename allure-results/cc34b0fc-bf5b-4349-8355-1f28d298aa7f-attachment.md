# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidation.spec.ts >> @sanity @E2E TC-2- visual testing on flight app
- Location: tests\moreValidation.spec.ts:14:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.flightaware.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - alert [ref=e2]
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e6] [cursor=pointer]:
        - /url: ""
        - img "FlightAware logo" [ref=e7]
      - navigation [ref=e8]:
        - list [ref=e9]:
          - listitem [ref=e10]:
            - group [ref=e11]:
              - generic "Products" [ref=e12] [cursor=pointer]
          - listitem [ref=e13]:
            - group [ref=e14]:
              - generic "Industries" [ref=e15] [cursor=pointer]
          - listitem [ref=e16]:
            - group [ref=e17]:
              - generic "ADS-B" [ref=e18] [cursor=pointer]
          - listitem [ref=e19]:
            - group [ref=e20]:
              - generic "Flight Tracking" [ref=e21] [cursor=pointer]
    - generic [ref=e22]:
      - button "Search"
      - navigation [ref=e23]:
        - list [ref=e24]:
          - listitem [ref=e25]:
            - group [ref=e26]:
              - generic [ref=e27] [cursor=pointer]
      - link "Sign In" [ref=e30] [cursor=pointer]:
        - /url: https://login.flightaware.com/?redirect_uri=https://www.flightaware.com/
      - link "Join for free" [ref=e31] [cursor=pointer]:
        - /url: account/join
  - main [ref=e32]:
    - generic [ref=e33]:
      - generic:
        - img "hero background" [ref=e34]
        - link "Photo by Talon6" [ref=e35] [cursor=pointer]:
          - /url: photos/view/317437-75ba0e2c637327f72c41808d11e95de7d986cab6/staffpicksmonth/sort/date/page/1
      - generic [ref=e39]:
        - heading "FlightAware is Central to Aviation" [level=1] [ref=e40]:
          - generic [ref=e41]: FlightAware
          - text: is Central to Aviation
        - button "Search" [ref=e43] [cursor=pointer]:
          - generic [aria-hidden] [ref=e47]:
            - generic:
              - generic: Search for
              - generic: airport
      - iframe [ref=e51]:
        - /baseURI: https://www.flightaware.com/
        - generic [ref=f17e2]:
          - link [ref=f17e3] [cursor=pointer]:
            - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjsvV-rf2-0L7pYalclVtp5Qsh5HvDcByx2I4o-Dv0GNZtNgaUp4jeEwEU_pgecqDSmrnX1C0ea9j3qpzrOX3p8p9YKeVLPCOCZtXinx_FmPqBG9uX_gmkk9ul_jDZawQJGOCIz2h-wQKn3QsNRRclK7vtw640uBA5lM58s4mR0ilTvPUDLsMErHaqDYDS2ilwZRPDuMzmEIEiSBEGcKvamwEh-rocCEqV7q7pVomDkhQuPGoQJQE5PYRWy6VzFIFN03DWbKLUamWujpwLOaFZdTfNneGUicYwArRn-VQ96eXESvnMHGB9oDpMjLCHUy5DRIInBu7AZ6wd6y_ByzUV_8z4QIDSmCLS1hGSPSt4XQVxNYn_EjZjTLhlaVfAAem49f6GS8&sai=AMfl-YRmltCiaNwDvpBoaxAnokyebE1-vN-tkTliH3o9wJUaag3776d5GmwaEyVfkHk17BlCLvMnVq7euoQrpEJhxBS2i5MtN3u5WlfNWKjYh3Xt_IEQyRS-01tdJ5XXu53zGj68-zVV97-DL2QddZnoDEfBDx52iAz7NZRcqsB4Aj0tleN8ACIHr1RuGl95rGpuGylzNibvXrsn4c_aJfDkrX3DAkZb-vvjVWhhtMky14ng0hcnR-4ox4XzQn-S-ga9fbs__csETndd9UO5RIYVy_1jlRkoSBz5qAcbW9xqfrceI6J7aUkgX74F4kwqrRdQxVA45hpFHfUwBsGnNwv5xkNkqcNTIjTMjFyW6QTtxaIcL09M3D19D92J2OknlfWGRKxGUFN6yI0G-ftXsxavi4kGBEnaz5EiWGWc6ORrFA&sig=Cg0ArKJSzHgRYJG6W9YC&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://flightaware.com/adsb/flightfeeder/%3Futm_source%3Dflightaware%26utm_medium%3Ddisplay%26utm_campaign%3Dpiaware%26utm_content%3Datc
          - generic [ref=f17e4] [cursor=pointer]
          - button [ref=f17e9] [cursor=pointer]
    - generic [ref=e52]:
      - generic [ref=e53]:
        - iframe [ref=e56]:
          - /baseURI: https://www.flightaware.com/
          - generic [ref=f19e2]:
            - link [ref=f19e3] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjsu4x0UOvKssNY_UriautaDfnDlynEqrXgM5p2l2J3bGqGAAosBSCLDdCTMx3UWSMvasO-zKBxESgP3K39__2QEvQHjJjwwolqN_tfhLzX27ie6_JHq5g-F7Xoge2i8lfKnytHZmeuTEk2F1hmBfj104m4LMP_QjCIymZkCF8Z-QCRj4G9eXbsp24eYVqRQZu9GqLiUpHnXpIw2kPAAeDufQ9O8AJLSCpSTZVNXIT0V3xZSS-c1-h2-rmcOwLnH_zXANOumJnpFCeAKf2UOk26IIBSjjg0DmzqRtTOc4OdpGElyAsNl15WWdkxdwk9Js8zaTw6jzFw47ifyWd-f9q8XsPKmjee5gC2FZy_G-HnlGtqjbtbJm_fPDl7y4Fswt5H3XFBU&sai=AMfl-YQ0qbNgQSqR2BchkpHTGqLKUORAT0vFz0MtM4P-f9ngRGUF1NovQYPOYS6KbWe_DJlc-Woe1HKR2HF7g8mghf_RX5fX5XwyCIwlBRQPAywfTEoPjaiowxQOteaPKjs1aQOvZIVkZX2xqdYi4qpEnLHwtx5149B48CIanWF47GR-uTdYx5jMUYS4rb__f8RBjm59s2knqpSrtH3ScLfL3Of1XVIQh3472rl8btfjPC0f6kUVKJepJYzLPwGugmVSdT4XXaPDAbFw4nsGvymOaymZMWNU0PhunAQRLImc9bsii5kjAZ22A0dEBQe2fFdNo8rtklyPrQ49K4G6sWPawMSsz_zhR_7hvYEmi9xdGM9vFmoiePxSRVj_UEbjnoXWFXWg6aZ9BlK8eIKqqqgzS2n2zgcaa5Xh2LaPnefhRg&sig=Cg0ArKJSzHliZKMSQVsy&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.flightaware.com/commercial/customreports/
            - generic [ref=f19e4] [cursor=pointer]
            - button [ref=f19e9] [cursor=pointer]
        - generic [ref=e59]:
          - region "Map" [ref=e60]
          - link "© OpenStreetMap" [ref=e65] [cursor=pointer]:
            - /url: http://www.openstreetmap.org/copyright
      - generic [ref=e66]:
        - heading "Connect our global flight map to your digital platforms." [level=2] [ref=e67]
        - link "Optimize your experience" [ref=e68] [cursor=pointer]:
          - /url: commercial/integrated-maps/
    - generic [ref=e73]:
      - generic [ref=e74]:
        - heading "Innovative products powered by best-in-class data." [level=2] [ref=e75]
        - heading "Elevate your business with AI-assisted technology from FlightAware Foresight." [level=3] [ref=e76]
        - link "Learn more about FlightAware Foresight" [ref=e77] [cursor=pointer]:
          - /url: commercial/foresight/
        - img "Elevate your business with AI-assisted technology from FlightAware Foresight." [ref=e82]
      - generic [ref=e84]:
        - heading "Delivering data to developers on demand." [level=2] [ref=e85]
        - heading "AeroAPI is a robust, query-based API giving developers access to a huge amount of FlightAware’s current and historical data." [level=3] [ref=e86]
        - link "Integrate AeroAPI into your platform" [ref=e87] [cursor=pointer]:
          - /url: commercial/aeroapi/
      - generic [ref=e93]:
        - heading "Unlock real-time global flight tracking and ADS-B flight data." [level=2] [ref=e94]
        - heading "Tap into the data feed inside FlightAware Firehose to access the status and information for all flights on the ground and in the air." [level=3] [ref=e95]
        - link "Discover more about FlightAware Firehose" [ref=e96] [cursor=pointer]:
          - /url: commercial/firehose/
      - link "See all products" [ref=e101] [cursor=pointer]:
        - /url: commercial
    - generic [ref=e107]:
      - heading "Secure, private fleet tracking." [level=2] [ref=e108]
      - heading "Keep track of every aircraft in your private fleet—including helicopters—with customized monitoring packages tailored to operations of any size." [level=3] [ref=e109]
      - heading [level=4] [ref=e110]:
        - link "Compare tiers" [ref=e111] [cursor=pointer]:
          - /url: commercial/global
    - generic [ref=e116]:
      - heading "Watch the world take flight." [level=2] [ref=e117]
      - heading "Explore dynamic photos of aircraft taken and shared by the FlightAware community." [level=3] [ref=e118]
      - generic [ref=e119]:
        - img "Airbus A320 (EC-MQE)" [ref=e121]
        - img "Cessna Caravan (N558EX)" [ref=e123]
        - img "Gulfstream Aerospace Gulfstream G650 (N312AT)" [ref=e125]
        - img "Warbirds" [ref=e127]
        - img "Piper Tomahawk with Dog" [ref=e129]
        - img "Boeing 747-400 (PH-BFG)" [ref=e131]
        - img "Boeing 757-200" [ref=e133]
        - img "Boeing 777-200 (N852FD)" [ref=e135]
        - img "De Havilland Mosquito (N474PZ)" [ref=e137]
        - img "Boeing 787-8 (N787BA)" [ref=e139]
        - img "Canadair CL-415 SuperScooper (N385AC)" [ref=e141]
        - img "TFL3131" [ref=e143]
      - heading [level=4] [ref=e145]:
        - link "See all photos" [ref=e146] [cursor=pointer]:
          - /url: photos
    - generic [ref=e152]:
      - generic [ref=e153]:
        - heading "Worldwide tracking, in your hands." [level=2] [ref=e154]
        - paragraph [ref=e155]: Download the FlightAware app to stay up to date on the go.
        - img "apps-qr-code" [ref=e156]
      - generic [ref=e157]:
        - switch "iOS Android" [checked] [ref=e158] [cursor=pointer]:
          - generic [ref=e159]: iOS
          - generic [ref=e160]: Android
        - img "ios-center" [ref=e162]
    - generic [ref=e164]:
      - heading "Customize your tracking." [level=2] [ref=e165]
      - paragraph [ref=e166]: Create your free FlightAware account and unlock real-time tracking, custom alerts, and more.
      - link "Sign up" [ref=e168] [cursor=pointer]:
        - /url: https://login.flightaware.com/signup
  - contentinfo [ref=e169]:
    - generic [ref=e171]:
      - img "FlightAware logo" [ref=e173]
      - generic [ref=e174]:
        - navigation [ref=e176]:
          - heading "About" [level=6] [ref=e177]
          - list [ref=e178]:
            - listitem [ref=e179]:
              - link "About FlightAware" [ref=e180] [cursor=pointer]:
                - /url: about/
            - listitem [ref=e181]:
              - link "Newsroom" [ref=e182] [cursor=pointer]:
                - /url: news/
            - listitem [ref=e183]:
              - link "Advertise With Us" [ref=e184] [cursor=pointer]:
                - /url: commercial/advertising/
            - listitem [ref=e185]:
              - link "Careers" [ref=e186] [cursor=pointer]:
                - /url: about/careers/
            - listitem [ref=e187]:
              - link "Webinars" [ref=e188] [cursor=pointer]:
                - /url: https://go.flightaware.com/webinars
            - listitem [ref=e189]:
              - link "Blog" [ref=e190] [cursor=pointer]:
                - /url: https://blog.flightaware.com/
            - listitem [ref=e191]:
              - link "Engineering Blog" [ref=e192] [cursor=pointer]:
                - /url: https://flightaware.engineering/
            - listitem [ref=e193]:
              - link "Store" [ref=e194] [cursor=pointer]:
                - /url: https://flightaware.store/
        - generic [ref=e195]:
          - navigation [ref=e196]:
            - heading "Community" [level=6] [ref=e197]
            - list [ref=e198]:
              - listitem [ref=e199]:
                - link "Squawks" [ref=e200] [cursor=pointer]:
                  - /url: squawks/
              - listitem [ref=e201]:
                - link "Discussion" [ref=e202] [cursor=pointer]:
                  - /url: https://discussions.flightaware.com/
              - listitem [ref=e203]:
                - link "Photos" [ref=e204] [cursor=pointer]:
                  - /url: photos/
              - listitem [ref=e205]:
                - link "ADS-B Statistics" [ref=e206] [cursor=pointer]:
                  - /url: adsb/stats/
          - navigation [ref=e207]:
            - heading "Tracking" [level=6] [ref=e208]
            - list [ref=e209]:
              - listitem [ref=e210]:
                - link "Flight Finder" [ref=e211] [cursor=pointer]:
                  - /url: live/findflight/
              - listitem [ref=e212]:
                - link "IFR Route Analyzer" [ref=e213] [cursor=pointer]:
                  - /url: statistics/ifr-route/
        - navigation [ref=e215]:
          - heading "Products" [level=6] [ref=e216]
          - list [ref=e217]:
            - listitem [ref=e218]:
              - link "AeroAPI" [ref=e219] [cursor=pointer]:
                - /url: commercial/aeroapi/
            - listitem [ref=e220]:
              - link "FlightAware Firehose" [ref=e221] [cursor=pointer]:
                - /url: commercial/firehose/
            - listitem [ref=e222]:
              - link "FlightAware Foresight" [ref=e223] [cursor=pointer]:
                - /url: commercial/foresight/
            - listitem [ref=e224]:
              - link "Reports" [ref=e225] [cursor=pointer]:
                - /url: commercial/reports/
            - listitem [ref=e226]:
              - link "Integrated Maps" [ref=e227] [cursor=pointer]:
                - /url: commercial/integrated-maps/
            - listitem [ref=e228]:
              - link "FlightAware Aviator" [ref=e229] [cursor=pointer]:
                - /url: commercial/aviator/
            - listitem [ref=e230]:
              - link "FlightAware Global" [ref=e231] [cursor=pointer]:
                - /url: commercial/global/
            - listitem [ref=e232]:
              - link "FlightAware FBO Toolbox" [ref=e233] [cursor=pointer]:
                - /url: commercial/fbo-toolbox/
            - listitem [ref=e234]:
              - link "FlightAware TV℠" [ref=e235] [cursor=pointer]:
                - /url: commercial/tv/
            - listitem [ref=e236]:
              - link "GlobalBeacon" [ref=e237] [cursor=pointer]:
                - /url: commercial/globalbeacon/
            - listitem [ref=e238]:
              - link "ADS-B Receivers" [ref=e239] [cursor=pointer]:
                - /url: adsb/piaware/
        - generic [ref=e240]:
          - navigation [ref=e241]:
            - heading "Customer Service" [level=6] [ref=e242]
            - list [ref=e243]:
              - listitem [ref=e244]:
                - link "FAQs" [ref=e245] [cursor=pointer]:
                  - /url: about/faq/
              - listitem [ref=e246]:
                - link "Contact Us" [ref=e247] [cursor=pointer]:
                  - /url: about/contact/
          - generic [ref=e248]:
            - link "Get our mobile apps" [ref=e249] [cursor=pointer]:
              - /url: apps
            - navigation [ref=e252]:
              - list [ref=e253]:
                - listitem [ref=e254]:
                  - link "Facebook" [ref=e255] [cursor=pointer]:
                    - /url: https://www.facebook.com/FlightAware
                - listitem [ref=e258]:
                  - link "Instagram" [ref=e259] [cursor=pointer]:
                    - /url: https://www.instagram.com/flightaware/
                - listitem [ref=e262]:
                  - link "LinkedIn" [ref=e263] [cursor=pointer]:
                    - /url: https://www.linkedin.com/company/flightaware/
                - listitem [ref=e266]:
                  - link "X" [ref=e267] [cursor=pointer]:
                    - /url: https://twitter.com/flightaware
      - separator [ref=e270]
      - navigation [ref=e271]:
        - list [ref=e272]:
          - listitem [ref=e273]: © 2026 FlightAware
          - listitem [ref=e274]:
            - text: /
            - link "Privacy" [ref=e275] [cursor=pointer]:
              - /url: about/privacy
          - listitem [ref=e276]:
            - text: /
            - link "Terms of Use" [ref=e277] [cursor=pointer]:
              - /url: about/terms-of-use
          - listitem [ref=e278]:
            - text: /
            - link "Cookie Settings" [ref=e279] [cursor=pointer]:
              - /url: "#"
  - dialog "Privacy" [ref=e281]:
    - generic [ref=e283]:
      - generic [ref=e286]:
        - text: FlightAware uses cookies to keep our site free, enhance your experience, and to analyze performance and traffic. By clicking “Allow All”, you agree to storing cookies on your device.
        - link "Legal Information, opens in a new tab" [ref=e287] [cursor=pointer]:
          - /url: about/privacy/
          - text: Privacy Statement
      - generic [ref=e289]:
        - button "Cookie Settings, Opens the preference center dialog" [ref=e290] [cursor=pointer]: Cookie Settings
        - button "Allow All" [ref=e291] [cursor=pointer]
    - button "Close" [ref=e293] [cursor=pointer]
```

# Test source

```ts
  1  | import{test,expect}from'@playwright/test'
  2  | 
  3  | test("@sanity verify visual testing",async ({page})=>{
  4  |     await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
  5  |     await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeVisible()
  6  |     await page.getByRole('textbox',{name:'Hide/Show Example'}).screenshot({path:'locatorScreenshot.jpeg'})
  7  |     await page.getByRole('button',{name:'Hide'}).click()
  8  |     await page.screenshot({fullPage:true,path:'screenshot.png'})
  9  | await expect.soft( page.getByPlaceholder('Hide/Show Example')).toBeHidden()
  10 |  expect.soft(await page.screenshot()).toMatchSnapshot('screenshot.png')
  11 | 
  12 | })
  13 | 
  14 | test('@sanity @E2E TC-2- visual testing on flight app' ,async ({page})=>{
> 15 |     await page.goto('https://www.flightaware.com/')
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  16 |     await page.screenshot({path:'flightScreenshot.png'})
  17 |      expect(await page.screenshot()).toMatchSnapshot('flightScreenshot.png')
  18 | 
  19 | })
  20 | test('@sanity TC-3- visual testing on SD' ,async ({page})=>{
  21 |     await page.goto('https://www.saucedemo.com/')
  22 |     // await page.screenshot({path:'flightScreenshot.png'})
  23 |      expect(await page.screenshot()).toMatchSnapshot('SD.png')
  24 | 
  25 | })
  26 | test("@E2E visual testing on orangeHRM - Login Page",async ({page})=>{
  27 | 
  28 | await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  29 | expect(await page.screenshot({path:'OrangeHRM_Login.png'})).toMatchSnapshot("Expected_OrangeHRM.png")
  30 | 
  31 | 
  32 | })
```