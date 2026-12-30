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
        - link "Photo by kent55" [ref=e34] [cursor=pointer]:
          - /url: photos/view/684214-8dcc26739e3e8c752f7dcaf143bddf23c5b0f343/aircrafttype/A35K/sort/votes/page/1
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
        - generic [ref=f18e2]:
          - link [ref=f18e3] [cursor=pointer]:
            - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjstDZUQI89EGC7RQva_NiG62tvc89JztKPlCpf2tnEtl3s791xp5a5g2vpEqf2gSTykk0B1HJtWcvD3afjxXYAGaV2QoD9F861vTDW1-CfQ_nXtZhYOqmnduDqyI9UKMRWQqEkg1NJFQhdR2tiA3CN8rcwhIj2J_WyJWdhOnmFbuLYsbGPhHeTs2Wq3cK0zut05xHcyN-9ORmwlLmYxlcjJYC7bLY3c47D-MufWb_GSNw0fl0Ii6Zvgo-lyY8OMimd3SvfB72aqdsQahsVeogWCR5qGEqHsMOkcYUXSjK347K5gcTvl4JVlOKNjxpK2WIYTFZBS4GQih7XjeJBEJe3VcAn0TgSFHErgwvGbhNt6nUqn5dkGoU2qefswqxA2P93VYHkk&sai=AMfl-YTLtzAwRlWfMSPwvYojnfs7b4jD91ERy9JEj5azAi13qMxa7OfQbfBfmMSNYIS73pAnehAUK26YRdOyjhdcGI_Qcd_y9Rfm6wfcinCpFb3mpx8l65pKsCdqdV1oFmYNGNtiBKPGeA2StYaOsPS-Ho33r8jWjq_xOVjdAxYw5lfs34V44Bl46xbtsdbmIziAiaGgSoAoQl_O9inqGaM_7h-0eyWz4NB3yFlONu4HWxw7uhXZLIRPpXYHsC9P-lG11mS3uHR0jBNyL1YADBW-jkMtLnSZqsjWQcLt4CBMpQx-TDjzBTkY5KwE6-6TgprDUfXpHggdcP1vm5boowfvs5c37_zOz30vzf8iWhdZ4b2eMjsEFmIX-Byeh5IEjdKwiKMIt5630mzSuS_5QoF5PzI723cd3IClFxdVYyvlhg&sig=Cg0ArKJSzEGQVgNYTdAM&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://flightaware.com/adsb/flightfeeder/%3Futm_source%3Dflightaware%26utm_medium%3Ddisplay%26utm_campaign%3Dpiaware%26utm_content%3Datc
          - generic [ref=f18e4] [cursor=pointer]
          - button [ref=f18e9] [cursor=pointer]
    - generic [ref=e51]:
      - generic [ref=e52]:
        - iframe [ref=e55]:
          - /baseURI: https://www.flightaware.com/
          - generic [ref=f20e2]:
            - link [ref=f20e3] [cursor=pointer]:
              - /url: https://googleads.g.doubleclick.net/pcs/click?xai=AKAOjssH2FJzkupaWA5dox9S2sh-Lf7blkSSt4sS5vqh0Fam2DJpgeEUmHfQHo65KOQ6trljZavyHQPlkELfbeIFhmLv0rDmo71M91eJrlahNumSG7XFBpLqGvywF_ytvfPXJAJOmNnjHOVt0I3-dpRY88OJMTYiFz4BuL_8xp8qbt6paOi25i_F58BC9Hjck5lpsbNzcM-Rg5V5oraP5jikbCcqZX9UmQ-UGx9ia8usFgHYllIh87WZosEbC08HOg0Xy4zk-L-GXDdb86tXhqRZojqbtNqGTAYHLK0ii7gVrynPIn3VcxN5k_YBlaavqwBeXeE6J3GK5z2lmD0KkkquxcVj0k0hVvfPkarvNvPvDauF1mWn8qExN96XhYSQUtiUiJTECqo&sai=AMfl-YTxTUDyVRew8cahB47HF-df7ZVZkyl0d7ShVvK349tIn94K3-7mppzVKYKeUYpZ0JNYqTVvtzhjHxWE4REd7FoZpgxtlPrw4Mkiao7718K1mo0hkryE2m1esbjq2kmEft9bfYf0lxo7zbH7sBdsbP5EWNHVo9wQtIBBxH1G_5HMPhUw0SM7IlNDsNlScuI7595M8Vz7y_hpCC8iyY83Zwh0-r9UiI3SQB8BeJHZ5U2RdW7d__ytR1aP4fmW11x8Y43YK0YqLVtnL6l6fobhIUmfn4zdHIjDpM4eiyKIJpmQ_ZPhoVi0Hv72iFLeh7751uMNOMxzcBLH-4lVqSWn3OWcj6zoJYyNOqej6Ylc5Zh407QSOAMLHkHsnkYNWL24-v_HIxtz-GO-v0KuntzUyaNwR_CSQEh4bsCRcQjxYA&sig=Cg0ArKJSzKsuB_s8qciz&fbs_aeid=%5Bgw_fbsaeid%5D&adurl=https://www.flightaware.com/commercial/customreports/
            - generic [ref=f20e4] [cursor=pointer]
            - button [ref=f20e9] [cursor=pointer]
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