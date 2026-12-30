# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidation.spec.ts >> @sanity TC-2- visual testing on flight app
- Location: tests\moreValidation.spec.ts:14:1

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  81628 pixels (ratio 0.09 of all image pixels) are different.

  Snapshot: flightScreenshot.png

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link [ref=e5] [cursor=pointer]:
        - /url: ""
        - img "FlightAware logo" [ref=e6]
      - navigation [ref=e7]:
        - list [ref=e8]:
          - listitem [ref=e9]:
            - group [ref=e10]:
              - generic "Products" [ref=e11] [cursor=pointer]
          - listitem [ref=e12]:
            - group [ref=e13]:
              - generic "Industries" [ref=e14] [cursor=pointer]
          - listitem [ref=e15]:
            - group [ref=e16]:
              - generic "ADS-B" [ref=e17] [cursor=pointer]
          - listitem [ref=e18]:
            - group [ref=e19]:
              - generic "Flight Tracking" [ref=e20] [cursor=pointer]
    - generic [ref=e21]:
      - button "Search"
      - navigation [ref=e22]:
        - list [ref=e23]:
          - listitem [ref=e24]:
            - group [ref=e25]:
              - generic [ref=e26] [cursor=pointer]
      - link "Sign In" [ref=e29] [cursor=pointer]:
        - /url: https://login.flightaware.com/?redirect_uri=https://www.flightaware.com/
      - link "Join for free" [ref=e30] [cursor=pointer]:
        - /url: account/join
  - main [ref=e31]:
    - generic [ref=e32]:
      - generic:
        - img "hero background" [ref=e33]
        - link "Photo by concord977" [ref=e34] [cursor=pointer]:
          - /url: photos/view/269247-1d5bc85681c81ea2da5fba8527aeb5348718ed52/all/sort/votes/page/2
      - generic [ref=e38]:
        - heading "FlightAware is Central to Aviation" [level=1] [ref=e39]:
          - generic [ref=e40]: FlightAware
          - text: is Central to Aviation
        - button "Search" [ref=e42] [cursor=pointer]:
          - generic [aria-hidden] [ref=e46]:
            - generic:
              - generic: Search for
              - generic: tail
      - iframe [ref=e50]:
        - /baseURI: https://www.flightaware.com/
        - generic [ref=f17e2]:
          - link [ref=f17e3] [cursor=pointer]:
            - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjsuKzrbO2jq68bNyE75JMhDDb7iXo3dOMKgGvFlYqcQYo95MRwVLF9DXxS-h5n0Gz89a1_DaE2PDb9nrgH_jGa7c98ubUcdBIJSlqMju9PD0y9oWXH-4n_r-N5xFZpefnYDWDgbO5Jy9-SrB26zZ364U0G91pkoVNf4Bn0xhCoONS50xKBlrUImkXeZrXF1Vma4qRW5qfi_5V7hPb_LqROxm3Jw9tPf6B-qYpDDS_HTLcyBY4f7ZvcXTpQscabG1tze2OoUYi2IhnVI0SFb6E1hGH0G7pbOgDzGyxX7SU6PYDTfk8D7FxJ7-SJgmK_DIHhpmTgMFNXgI0JzFKFWlj_EX709L0z70DcvHcuPhK2nOp0o6oUihpVxolYnTyJC9V292aCc&sai=AMfl-YTglEN8HbMs9_XasmUgSUROkj-DTALoOzWIl5iPfiIIOwfBHx2ZKuxpQPrz3kzoENhHohdV_tJ963FR9yRmeFEFwdFpDxZt-YAvjBAcDZQ5ZvwgFfXpfndH-34oOtRFkuVa8CB4Vnzw7jmHwgkOziqjONqm4ClkPQCplkwpERa5QJMkBWDjyX0FGkT7iOA5Nvy774V-D5XcuSuvxdITHba0lLp1G9y7l1mHN-PhFrmkDX5rquQZWI4KVP6dZtSL1c4jyYJ-B8ohGbiG9elfDebq1CR0xEXlmZ9O4b_z3-1uivnXbd93coRhyKPchgvWKfoerJAv54omGXhpb4JR1lpAQJB_FWB8ThE7yDOcjqqKhzeWo0eX8Qt-b5dC9ay7qL2VKw2wWb8knXRczLexxNOlvPvUhz5IiBO_-ESG&sig=Cg0ArKJSzAol-xUPsQs9&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://flightaware.com/adsb/flightfeeder/%3Futm_source%3Dflightaware%26utm_medium%3Ddisplay%26utm_campaign%3Dpiaware%26utm_content%3Datc
          - generic [ref=f17e4] [cursor=pointer]
          - button [ref=f17e9] [cursor=pointer]
    - generic [ref=e51]:
      - generic [ref=e52]:
        - iframe [ref=e55]:
          - /baseURI: https://www.flightaware.com/
          - generic [ref=f19e2]:
            - link [ref=f19e3] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjsts5nox3HM12uQptdcw-bZsaSgjnJCXDVnukoVfjbgnroNj2ceQOY5OQ4t71uu3gUjnV9qQtD03Agvbm84zL9l9JzOc_gdX89o0nbZgSVWZTbQSCkxPBf_IpfI3d-IqTFvNUsE6HL4UjTORz5DAeDA-oQtaW6nA2zvP2p6ny_vuHPlZ0HUmUCFhu-uAuL_tuc4YRXgFuQGo-s85AOZwm2E6hidjl2aZj4ul760uGZokazDaaI1iLQ5cZSzVV9tqhjclmw1boSAV2jbjBzmbqNo9c0kaXZl_fiCeClarqkjVtLdETzXCbROnbKSSBVorTi6YD0BdYPmMk7JH-ntQRVO8LH1RrJrf0Tyavmvl7gZcQHBOPaNFF4HDFoXj0NbGf2OKnMk&sai=AMfl-YRlTMy90kMoQDzMzpDQQUIXcYVFsfDv-mi-8PV52Bku-BbEBUOKgg2G9HIB2hZ46BqNnFzjkdbXso2kVJvD1xnMsSDp7Fj5dk4vA1uW6hthAy8EOM8gkE_l1DYmb6bg1P3cWXMlT3ehT78H24EYhPHIab1XRa-cHgLeihCDGd2Koj2rKGUD-hP_28M-9F5_GfQBetF9bE6izQEoNhEPz9e4iVMDxvVOOKoQBc4QXVy6mgJSEWPnTGnzLW1IGWsJjfqxo98BwypWAPMCR8BVUi8X8TmESvM9RMHchPyuj-7lp-Lnl0RuOIeXX3xXMV5kCh5wXb7WKLKsjRtUSYDPiFhKzZpTQxJuAsJxBVp8DBGbmWAW6ENfJADARhWk9VubSb_L1GQzkULmWU3hfkpCL7TjVUnxkB1j_yorvmKO&sig=Cg0ArKJSzLeUhOdMsacv&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.flightaware.com/commercial/customreports/
            - generic [ref=f19e4] [cursor=pointer]
            - button [ref=f19e9] [cursor=pointer]
        - generic [ref=e58]:
          - region "Map" [ref=e59]
          - link "© OpenStreetMap" [ref=e64] [cursor=pointer]:
            - /url: http://www.openstreetmap.org/copyright
      - generic [ref=e65]:
        - heading "Connect our global flight map to your digital platforms." [level=2] [ref=e66]
        - link "Optimize your experience" [ref=e67] [cursor=pointer]:
          - /url: commercial/integrated-maps/
    - generic [ref=e72]:
      - generic [ref=e73]:
        - heading "Innovative products powered by best-in-class data." [level=2] [ref=e74]
        - heading "Elevate your business with AI-assisted technology from FlightAware Foresight." [level=3] [ref=e75]
        - link "Learn more about FlightAware Foresight" [ref=e76] [cursor=pointer]:
          - /url: commercial/foresight/
        - img "Elevate your business with AI-assisted technology from FlightAware Foresight." [ref=e81]
      - generic [ref=e83]:
        - heading "Delivering data to developers on demand." [level=2] [ref=e84]
        - heading "AeroAPI is a robust, query-based API giving developers access to a huge amount of FlightAware’s current and historical data." [level=3] [ref=e85]
        - link "Integrate AeroAPI into your platform" [ref=e86] [cursor=pointer]:
          - /url: commercial/aeroapi/
      - generic [ref=e92]:
        - heading "Unlock real-time global flight tracking and ADS-B flight data." [level=2] [ref=e93]
        - heading "Tap into the data feed inside FlightAware Firehose to access the status and information for all flights on the ground and in the air." [level=3] [ref=e94]
        - link "Discover more about FlightAware Firehose" [ref=e95] [cursor=pointer]:
          - /url: commercial/firehose/
      - link "See all products" [ref=e100] [cursor=pointer]:
        - /url: commercial
    - generic [ref=e106]:
      - heading "Secure, private fleet tracking." [level=2] [ref=e107]
      - heading "Keep track of every aircraft in your private fleet—including helicopters—with customized monitoring packages tailored to operations of any size." [level=3] [ref=e108]
      - heading [level=4] [ref=e109]:
        - link "Compare tiers" [ref=e110] [cursor=pointer]:
          - /url: commercial/global
    - generic [ref=e115]:
      - heading "Watch the world take flight." [level=2] [ref=e116]
      - heading "Explore dynamic photos of aircraft taken and shared by the FlightAware community." [level=3] [ref=e117]
      - generic [ref=e118]:
        - img "Airbus A320 (EC-MQE)" [ref=e120]
        - img "Cessna Caravan (N558EX)" [ref=e122]
        - img "Gulfstream Aerospace Gulfstream G650 (N312AT)" [ref=e124]
        - img "Warbirds" [ref=e126]
        - img "Piper Tomahawk with Dog" [ref=e128]
        - img "Boeing 747-400 (PH-BFG)" [ref=e130]
        - img "Boeing 757-200" [ref=e132]
        - img "Boeing 777-200 (N852FD)" [ref=e134]
        - img "De Havilland Mosquito (N474PZ)" [ref=e136]
        - img "Boeing 787-8 (N787BA)" [ref=e138]
        - img "Canadair CL-415 SuperScooper (N385AC)" [ref=e140]
        - img "TFL3131" [ref=e142]
      - heading [level=4] [ref=e144]:
        - link "See all photos" [ref=e145] [cursor=pointer]:
          - /url: photos
    - generic [ref=e151]:
      - generic [ref=e152]:
        - heading "Worldwide tracking, in your hands." [level=2] [ref=e153]
        - paragraph [ref=e154]: Download the FlightAware app to stay up to date on the go.
        - img "apps-qr-code" [ref=e155]
      - generic [ref=e156]:
        - switch "iOS Android" [checked] [ref=e157] [cursor=pointer]:
          - generic [ref=e158]: iOS
          - generic [ref=e159]: Android
        - img "ios-center" [ref=e161]
    - generic [ref=e163]:
      - heading "Customize your tracking." [level=2] [ref=e164]
      - paragraph [ref=e165]: Create your free FlightAware account and unlock real-time tracking, custom alerts, and more.
      - link "Sign up" [ref=e167] [cursor=pointer]:
        - /url: https://login.flightaware.com/signup
  - contentinfo [ref=e168]:
    - generic [ref=e170]:
      - img "FlightAware logo" [ref=e172]
      - generic [ref=e173]:
        - navigation [ref=e175]:
          - heading "About" [level=6] [ref=e176]
          - list [ref=e177]:
            - listitem [ref=e178]:
              - link "About FlightAware" [ref=e179] [cursor=pointer]:
                - /url: about/
            - listitem [ref=e180]:
              - link "Newsroom" [ref=e181] [cursor=pointer]:
                - /url: news/
            - listitem [ref=e182]:
              - link "Advertise With Us" [ref=e183] [cursor=pointer]:
                - /url: commercial/advertising/
            - listitem [ref=e184]:
              - link "Careers" [ref=e185] [cursor=pointer]:
                - /url: about/careers/
            - listitem [ref=e186]:
              - link "Webinars" [ref=e187] [cursor=pointer]:
                - /url: https://go.flightaware.com/webinars
            - listitem [ref=e188]:
              - link "Blog" [ref=e189] [cursor=pointer]:
                - /url: https://blog.flightaware.com/
            - listitem [ref=e190]:
              - link "Engineering Blog" [ref=e191] [cursor=pointer]:
                - /url: https://flightaware.engineering/
            - listitem [ref=e192]:
              - link "Store" [ref=e193] [cursor=pointer]:
                - /url: https://flightaware.store/
        - generic [ref=e194]:
          - navigation [ref=e195]:
            - heading "Community" [level=6] [ref=e196]
            - list [ref=e197]:
              - listitem [ref=e198]:
                - link "Squawks" [ref=e199] [cursor=pointer]:
                  - /url: squawks/
              - listitem [ref=e200]:
                - link "Discussion" [ref=e201] [cursor=pointer]:
                  - /url: https://discussions.flightaware.com/
              - listitem [ref=e202]:
                - link "Photos" [ref=e203] [cursor=pointer]:
                  - /url: photos/
              - listitem [ref=e204]:
                - link "ADS-B Statistics" [ref=e205] [cursor=pointer]:
                  - /url: adsb/stats/
          - navigation [ref=e206]:
            - heading "Tracking" [level=6] [ref=e207]
            - list [ref=e208]:
              - listitem [ref=e209]:
                - link "Flight Finder" [ref=e210] [cursor=pointer]:
                  - /url: live/findflight/
              - listitem [ref=e211]:
                - link "IFR Route Analyzer" [ref=e212] [cursor=pointer]:
                  - /url: statistics/ifr-route/
        - navigation [ref=e214]:
          - heading "Products" [level=6] [ref=e215]
          - list [ref=e216]:
            - listitem [ref=e217]:
              - link "AeroAPI" [ref=e218] [cursor=pointer]:
                - /url: commercial/aeroapi/
            - listitem [ref=e219]:
              - link "FlightAware Firehose" [ref=e220] [cursor=pointer]:
                - /url: commercial/firehose/
            - listitem [ref=e221]:
              - link "FlightAware Foresight" [ref=e222] [cursor=pointer]:
                - /url: commercial/foresight/
            - listitem [ref=e223]:
              - link "Reports" [ref=e224] [cursor=pointer]:
                - /url: commercial/reports/
            - listitem [ref=e225]:
              - link "Integrated Maps" [ref=e226] [cursor=pointer]:
                - /url: commercial/integrated-maps/
            - listitem [ref=e227]:
              - link "FlightAware Aviator" [ref=e228] [cursor=pointer]:
                - /url: commercial/aviator/
            - listitem [ref=e229]:
              - link "FlightAware Global" [ref=e230] [cursor=pointer]:
                - /url: commercial/global/
            - listitem [ref=e231]:
              - link "FlightAware FBO Toolbox" [ref=e232] [cursor=pointer]:
                - /url: commercial/fbo-toolbox/
            - listitem [ref=e233]:
              - link "FlightAware TV℠" [ref=e234] [cursor=pointer]:
                - /url: commercial/tv/
            - listitem [ref=e235]:
              - link "GlobalBeacon" [ref=e236] [cursor=pointer]:
                - /url: commercial/globalbeacon/
            - listitem [ref=e237]:
              - link "ADS-B Receivers" [ref=e238] [cursor=pointer]:
                - /url: adsb/piaware/
        - generic [ref=e239]:
          - navigation [ref=e240]:
            - heading "Customer Service" [level=6] [ref=e241]
            - list [ref=e242]:
              - listitem [ref=e243]:
                - link "FAQs" [ref=e244] [cursor=pointer]:
                  - /url: about/faq/
              - listitem [ref=e245]:
                - link "Contact Us" [ref=e246] [cursor=pointer]:
                  - /url: about/contact/
          - generic [ref=e247]:
            - link "Get our mobile apps" [ref=e248] [cursor=pointer]:
              - /url: apps
            - navigation [ref=e251]:
              - list [ref=e252]:
                - listitem [ref=e253]:
                  - link "Facebook" [ref=e254] [cursor=pointer]:
                    - /url: https://www.facebook.com/FlightAware
                - listitem [ref=e257]:
                  - link "Instagram" [ref=e258] [cursor=pointer]:
                    - /url: https://www.instagram.com/flightaware/
                - listitem [ref=e261]:
                  - link "LinkedIn" [ref=e262] [cursor=pointer]:
                    - /url: https://www.linkedin.com/company/flightaware/
                - listitem [ref=e265]:
                  - link "X" [ref=e266] [cursor=pointer]:
                    - /url: https://twitter.com/flightaware
      - separator [ref=e269]
      - navigation [ref=e270]:
        - list [ref=e271]:
          - listitem [ref=e272]: © 2026 FlightAware
          - listitem [ref=e273]:
            - text: /
            - link "Privacy" [ref=e274] [cursor=pointer]:
              - /url: about/privacy
          - listitem [ref=e275]:
            - text: /
            - link "Terms of Use" [ref=e276] [cursor=pointer]:
              - /url: about/terms-of-use
          - listitem [ref=e277]:
            - text: /
            - link "Cookie Settings" [ref=e278] [cursor=pointer]:
              - /url: "#"
  - alert [ref=e279]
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
  14 | test('@sanity TC-2- visual testing on flight app' ,async ({page})=>{
  15 |     await page.goto('https://www.flightaware.com/')
  16 |     await page.screenshot({path:'flightScreenshot.png'})
> 17 |      expect(await page.screenshot()).toMatchSnapshot('flightScreenshot.png')
     |                                      ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  18 | 
  19 | })
  20 | test('@sanity TC-3- visual testing on SD' ,async ({page})=>{
  21 |     await page.goto('https://www.saucedemo.com/')
  22 |     // await page.screenshot({path:'flightScreenshot.png'})
  23 |      expect(await page.screenshot()).toMatchSnapshot('SD.png')
  24 | 
  25 | })
  26 | test("visual testing on orangeHRM - Login Page",async ({page})=>{
  27 | 
  28 | await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  29 | expect(await page.screenshot({path:'OrangeHRM_Login.png'})).toMatchSnapshot("Expected_OrangeHRM.png")
  30 | 
  31 | 
  32 | })
```