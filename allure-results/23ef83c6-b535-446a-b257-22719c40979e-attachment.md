# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: moreValidation.spec.ts >> @sanity verify visual testing
- Location: tests\moreValidation.spec.ts:3:1

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  4526 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: screenshot.png

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - link:
      - /url: https://www.rahulshettyacademy.com/
      - img [ref=e3] [cursor=pointer]
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: /hyd-qa-summit
    - generic [ref=e5]:
      - link [ref=e6] [cursor=pointer]:
        - /url: https://www.rahulshettyacademy.com/
        - button "Home" [ref=e7]
      - button "Practice" [ref=e8] [cursor=pointer]
      - button "Login" [ref=e9] [cursor=pointer]
      - button "Signup" [ref=e10] [cursor=pointer]
  - heading "Practice Page" [level=1] [ref=e11]
  - generic [ref=e12]:
    - group "Radio Button Example" [ref=e14]:
      - generic [ref=e16] [cursor=pointer]:
        - radio [ref=e17]
        - text: Radio1
      - generic [ref=e18] [cursor=pointer]:
        - radio [ref=e19]
        - text: Radio2
      - generic [ref=e20] [cursor=pointer]:
        - radio [ref=e21]
        - text: Radio3
    - group "Suggession Class Example" [ref=e23]:
      - textbox "Type to Select Countries" [ref=e25]
    - group "Dropdown Example" [ref=e27]:
      - combobox [ref=e29]:
        - option "Select" [selected]
        - option "Option1"
        - option "Option2"
        - option "Option3"
    - group "Checkbox Example" [ref=e31]:
      - generic [ref=e33] [cursor=pointer]:
        - checkbox [ref=e34]
        - text: Option1
      - generic [ref=e35] [cursor=pointer]:
        - checkbox [ref=e36]
        - text: Option2
      - generic [ref=e37] [cursor=pointer]:
        - checkbox [ref=e38]
        - text: Option3
  - generic [ref=e39]:
    - group "Switch Window Example" [ref=e41]:
      - button "Open Window" [ref=e43] [cursor=pointer]
    - group "Switch Tab Example" [ref=e45]:
      - link "Open Tab" [ref=e47] [cursor=pointer]:
        - /url: https://www.qaclickacademy.com/
    - group "Switch To Alert Example" [ref=e49]:
      - textbox "Enter Your Name" [ref=e51]
      - button "Alert" [ref=e52] [cursor=pointer]
      - button "Confirm" [ref=e53] [cursor=pointer]
  - generic [ref=e54]:
    - group "Web Table Example" [ref=e56]:
      - table [ref=e58]:
        - rowgroup [ref=e59]:
          - row [ref=e60]:
            - columnheader "Instructor" [ref=e61]
            - columnheader "Course" [ref=e62]
            - columnheader "Price" [ref=e63]
          - row [ref=e64]:
            - cell "Rahul Shetty" [ref=e65]
            - cell "Selenium Webdriver with Java Basics + Advanced + Interview Guide" [ref=e66]
            - cell "30" [ref=e67]
          - row [ref=e68]:
            - cell "Rahul Shetty" [ref=e69]
            - cell "Learn SQL in Practical + Database Testing from Scratch" [ref=e70]
            - cell "25" [ref=e71]
          - row [ref=e72]:
            - cell "Rahul Shetty" [ref=e73]
            - cell "Appium (Selenium) - Mobile Automation Testing from Scratch" [ref=e74]
            - cell "30" [ref=e75]
          - row [ref=e76]:
            - cell "Rahul Shetty" [ref=e77]
            - cell "WebSecurity Testing for Beginners-QA knowledge to next level" [ref=e78]
            - cell "20" [ref=e79]
          - row [ref=e80]:
            - cell "Rahul Shetty" [ref=e81]
            - cell "Learn JMETER from Scratch - (Performance + Load) Testing Tool" [ref=e82]
            - cell "25" [ref=e83]
          - row [ref=e84]:
            - cell "Rahul Shetty" [ref=e85]
            - cell "WebServices / REST API Testing with SoapUI" [ref=e86]
            - cell "35" [ref=e87]
          - row [ref=e88]:
            - cell "Rahul Shetty" [ref=e89]
            - cell "QA Expert Course :Software Testing + Bugzilla + SQL + Agile" [ref=e90]
            - cell "25" [ref=e91]
          - row [ref=e92]:
            - cell "Rahul Shetty" [ref=e93]
            - cell "Master Selenium Automation in simple Python Language" [ref=e94]
            - cell "25" [ref=e95]
          - row [ref=e96]:
            - cell "Rahul Shetty" [ref=e97]
            - cell "Advanced Selenium Framework Pageobject, TestNG, Maven, Jenkins,C" [ref=e98]
            - cell "20" [ref=e99]
          - row [ref=e100]:
            - cell "Rahul Shetty" [ref=e101]
            - cell "Write effective QA Resume that will turn to interview call" [ref=e102]
            - cell "0" [ref=e103]
    - generic [ref=e104]:
      - group "Element Displayed Example" [ref=e105]:
        - button "Hide" [active] [ref=e107] [cursor=pointer]
        - button "Show" [ref=e108] [cursor=pointer]
      - group "Web Table Fixed header" [ref=e109]:
        - table [ref=e112]:
          - rowgroup [ref=e113]:
            - row [ref=e114]:
              - columnheader "Name" [ref=e115]
              - columnheader "Position" [ref=e116]
              - columnheader "City" [ref=e117]
              - columnheader "Amount" [ref=e118]
          - rowgroup [ref=e119]:
            - row [ref=e120]:
              - cell "Alex" [ref=e121]
              - cell "Engineer" [ref=e122]
              - cell "Chennai" [ref=e123]
              - cell "28" [ref=e124]
            - row [ref=e125]:
              - cell "Ben" [ref=e126]
              - cell "Mechanic" [ref=e127]
              - cell "Bengaluru" [ref=e128]
              - cell "23" [ref=e129]
            - row [ref=e130]:
              - cell "Dwayne" [ref=e131]
              - cell "Manager" [ref=e132]
              - cell "Kolkata" [ref=e133]
              - cell "48" [ref=e134]
            - row [ref=e135]:
              - cell "Ivory" [ref=e136]
              - cell "Receptionist" [ref=e137]
              - cell "Chennai" [ref=e138]
              - cell "18" [ref=e139]
            - row [ref=e140]:
              - cell "Jack" [ref=e141]
              - cell "Engineer" [ref=e142]
              - cell "Pune" [ref=e143]
              - cell "32" [ref=e144]
            - row [ref=e145]:
              - cell "Joe" [ref=e146]
              - cell "Postman" [ref=e147]
              - cell "Chennai" [ref=e148]
              - cell "46" [ref=e149]
            - row [ref=e150]:
              - cell "Raymond" [ref=e151]
              - cell "Businessman" [ref=e152]
              - cell "Mumbai" [ref=e153]
              - cell "37" [ref=e154]
            - row [ref=e155]:
              - cell "Ronaldo" [ref=e156]
              - cell "Sportsman" [ref=e157]
              - cell "Chennai" [ref=e158]
              - cell "31" [ref=e159]
            - row [ref=e160]:
              - cell "Smith" [ref=e161]
              - cell "Cricketer" [ref=e162]
              - cell "Delhi" [ref=e163]
              - cell "33" [ref=e164]
        - generic [ref=e165]: "Total Amount Collected: 296"
  - group "Mouse Hover Example" [ref=e168]:
    - button "Mouse Hover" [ref=e171] [cursor=pointer]
  - group "iFrame Example" [ref=e173]:
    - iframe [ref=e175]:
      - /baseURI: https://legacy.rahulshettyacademy.com/
      - generic [ref=f1e2]:
        - banner [ref=f1e3]:
          - generic [ref=f1e6]:
            - list [ref=f1e8]:
              - listitem [ref=f1e9]:
                - generic [ref=f1e10]: 
                - text: contact@rahulshettyacademy.com
            - generic [ref=f1e11]:
              - list [ref=f1e12]:
                - listitem [ref=f1e13]:
                  - link "" [ref=f1e14] [cursor=pointer]:
                    - /url: https://www.youtube.com/channel/UCgx5SDcUQWCQ_1CNneQzCRw
                - listitem [ref=f1e16]:
                  - link "" [ref=f1e17] [cursor=pointer]:
                    - /url: https://linkedin.com/in/rahul-shetty-trainer/
              - link " Register" [ref=f1e20] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/sign_up
                - generic [ref=f1e21]: 
                - text: Register
              - link " Login" [ref=f1e23] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/sign_in
                - generic [ref=f1e24]: 
                - text: Login
          - generic [ref=f1e27]:
            - link [ref=f1e30] [cursor=pointer]:
              - /url: ""
            - navigation [ref=f1e32]:
              - list [ref=f1e34]:
                - listitem [ref=f1e35]:
                  - link "Home" [ref=f1e36] [cursor=pointer]:
                    - /url: ""
                - listitem [ref=f1e37]:
                  - link "Courses" [ref=f1e38] [cursor=pointer]:
                    - /url: https://courses.rahulshettyacademy.com/courses
                - listitem [ref=f1e39]:
                  - link "NEW All Access plan" [ref=f1e40] [cursor=pointer]:
                    - /url: lifetime-access
                - listitem [ref=f1e41]:
                  - link "NEW Learning paths" [ref=f1e42] [cursor=pointer]:
                    - /url: learning-path
                - listitem [ref=f1e43]:
                  - link "Mentorship" [ref=f1e44] [cursor=pointer]:
                    - /url: mentorship
                - listitem [ref=f1e45]:
                  - link "Job Support" [ref=f1e46] [cursor=pointer]:
                    - /url: consulting
                - listitem [ref=f1e47]:
                  - link "Practice" [ref=f1e48] [cursor=pointer]:
                    - /url: practice-project
                - listitem [ref=f1e49]:
                  - link "Blog" [ref=f1e50] [cursor=pointer]:
                    - /url: https://rahulshettyacademy.com/blog/
                - listitem [ref=f1e51]:
                  - link "More " [ref=f1e52] [cursor=pointer]:
                    - /url: "#"
                    - text: More
                    - generic [ref=f1e53]: 
                  - text: 
        - generic [ref=f1e54]:
          - generic [ref=f1e59]:
            - img "First slide" [ref=f1e60]
            - generic [ref=f1e62]:
              - heading [level=2] [ref=f1e63]:
                - generic [ref=f1e64]:
                  - text: An Academy to
                  - strong [ref=f1e65]: Learn Earn & Shine
                  - text: in your QA Career
              - heading "World-class tutorials on Selenium, Rest Assured, Cypress, Appium, Postman, Cucumber, SoapUI, Playwright, Jmeter, Jira, and many more. Join our courses now to get the best job opportunity." [level=3] [ref=f1e66]
              - link "JOIN NOW" [ref=f1e68] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/sign_up
          - generic [ref=f1e72]:
            - generic [ref=f1e74]:
              - generic [ref=f1e75]: 
              - generic [ref=f1e77]: 600,000 +
              - heading "Students" [level=4] [ref=f1e78]
            - generic [ref=f1e80]:
              - generic [ref=f1e81]: 
              - generic [ref=f1e83]: 30 +
              - heading "Courses" [level=4] [ref=f1e84]
            - generic [ref=f1e86]:
              - generic [ref=f1e87]: 
              - generic [ref=f1e89]: 257,000 +
              - heading "Ratings" [level=4] [ref=f1e90]
            - generic [ref=f1e92]:
              - generic [ref=f1e93]: 
              - generic [ref=f1e95]: 30 +
              - heading "Projects" [level=4] [ref=f1e96]
          - generic [ref=f1e99]:
            - heading "why we are Leaders in market?!" [level=2] [ref=f1e100]
            - generic [ref=f1e101]:
              - list [ref=f1e103]:
                - listitem [ref=f1e104]: The academy is led by Rahul Shetty, a Test evangelist and Test architect with over 10+ years in the IT industry.
                - listitem [ref=f1e105]: Rahul Shetty is a pioneer and authority in software testing space.
                - listitem [ref=f1e106]: He has taught over 300,000 students in 195 countries from across the world.
                - listitem [ref=f1e107]: All our courses are based on Real Time Project based where you learn real skill which are readily transferable to your work project.
                - listitem [ref=f1e108]: Our courses are guaranteed to help you reach your career goals and develop your automation skills
                - listitem [ref=f1e109]: Life time access, Learn at your own pace and updates are Free for Life.
              - list [ref=f1e111]:
                - listitem [ref=f1e112]: Wide coverage of topics like Selenium, Appium, Cucumber BDD, Cypress, Protractor, RestAPI, SoapUI and JMeter etc.
                - listitem [ref=f1e113]: His mentorship program is most after in the software testing community with long waiting period.
                - listitem [ref=f1e114]: Once under his mentorship, you are preparing yourself for long term success with his expert guidance and support.
                - listitem [ref=f1e115]: Lot of companies have already benefited from our consulting services.
                - listitem [ref=f1e116]: We are essentially a Full Stack QA consulting and Training company and we got you covered for your test implementation and training needs.
          - generic [ref=f1e118]:
            - generic [ref=f1e119]:
              - heading "Our Students" [level=2] [ref=f1e120]
              - generic [ref=f1e121]: See what our students say about us. We are proud to show some of best feedback with lot of love & proud!!
            - generic [ref=f1e122]:
              - generic [ref=f1e124]:
                - generic [ref=f1e128]:
                  - text: 
                  - heading "Zubair Rowley" [level=4] [ref=f1e129]
                  - generic [ref=f1e130]: Student of software testing
                  - generic [ref=f1e131]: Guys, I was a Nervous newbie in this software testing few days ago, but by just completing my 50% course, I am now confident becoz of knowledge shared by Rahul shetty sir, that i will crack the job of Software Test Engineer. I was 0 in Technical field, but now i can say i have some rare knowledge which will help me to deal with my goals and challenges in testing. Trying my level best to explore more n more in testing due to CURIOSITY ABOUT SOFTWARE TESTING created in my mind by Rahul sir's Guidance.Thank You sir.
                  - generic [ref=f1e132]:
                    - generic [ref=f1e133]: 
                    - generic [ref=f1e134]: 
                    - generic [ref=f1e135]: 
                    - generic [ref=f1e136]: 
                    - generic [ref=f1e137]: 
                - generic [ref=f1e141]:
                  - text: 
                  - heading "Sania Wynn" [level=4] [ref=f1e142]
                  - generic [ref=f1e143]: student of selenium
                  - generic [ref=f1e144]: I am so glad I found the right course and the right instructor. The instructor is too good..knowledgeable and supportive. I always get replies on my queries within hours and that helps me become productive. And this shows the dedication of the instructor as well. Very commendable and exceptional and elaborate teaching.Studying this course has increased my confidence.
                  - generic [ref=f1e145]:
                    - generic [ref=f1e146]: 
                    - generic [ref=f1e147]: 
                    - generic [ref=f1e148]: 
                    - generic [ref=f1e149]: 
                    - generic [ref=f1e150]: 
                - generic [ref=f1e154]:
                  - text: 
                  - heading "Gruffydd Dickerson" [level=4] [ref=f1e155]
                  - generic [ref=f1e156]: Student of software testing
                  - generic [ref=f1e157]: Guys,I was a Nervous newbie in this software testing few days ago, but by just completing my 50% course, I am now confident becoz of knowledge shared by Rahul shetty sir, that i will crack the job of Software Test Engineer. I was 0 in Technical field,but now i can say i have some rare knowledge which will help me to deal with my goals and challenges in testing. Trying my level best to explore more n more in testing due to CURIOSITY ABOUT SOFTWARE TESTING created in my mind by Rahul sir's Guidance.Thank You sir.
                  - generic [ref=f1e158]:
                    - generic [ref=f1e159]: 
                    - generic [ref=f1e160]: 
                    - generic [ref=f1e161]: 
                    - generic [ref=f1e162]: 
                    - generic [ref=f1e163]: 
                - generic [ref=f1e167]:
                  - text: 
                  - heading "Jesse Shepard" [level=4] [ref=f1e168]
                  - generic [ref=f1e169]: student of selenium
                  - generic [ref=f1e170]: I am so glad I found the right course and the right instructor. The instructor is too good..knowledgeable and supportive. I always get replies on my queries within hours and that helps me become productive.And this shows the dedication of the instructor as well. Very commendable and exceptional and elaborate teaching.Studying this course has increased my confidence.
                  - generic [ref=f1e171]:
                    - generic [ref=f1e172]: 
                    - generic [ref=f1e173]: 
                    - generic [ref=f1e174]: 
                    - generic [ref=f1e175]: 
                    - generic [ref=f1e176]: 
                - generic [ref=f1e180]:
                  - text: 
                  - heading "Zubair Rowley" [level=4] [ref=f1e181]
                  - generic [ref=f1e182]: Student of software testing
                  - generic [ref=f1e183]: Guys, I was a Nervous newbie in this software testing few days ago, but by just completing my 50% course, I am now confident becoz of knowledge shared by Rahul shetty sir, that i will crack the job of Software Test Engineer. I was 0 in Technical field, but now i can say i have some rare knowledge which will help me to deal with my goals and challenges in testing. Trying my level best to explore more n more in testing due to CURIOSITY ABOUT SOFTWARE TESTING created in my mind by Rahul sir's Guidance.Thank You sir.
                  - generic [ref=f1e184]:
                    - generic [ref=f1e185]: 
                    - generic [ref=f1e186]: 
                    - generic [ref=f1e187]: 
                    - generic [ref=f1e188]: 
                    - generic [ref=f1e189]: 
                - generic [ref=f1e193]:
                  - text: 
                  - heading "Sania Wynn" [level=4] [ref=f1e194]
                  - generic [ref=f1e195]: student of selenium
                  - generic [ref=f1e196]: I am so glad I found the right course and the right instructor. The instructor is too good..knowledgeable and supportive. I always get replies on my queries within hours and that helps me become productive. And this shows the dedication of the instructor as well. Very commendable and exceptional and elaborate teaching.Studying this course has increased my confidence.
                  - generic [ref=f1e197]:
                    - generic [ref=f1e198]: 
                    - generic [ref=f1e199]: 
                    - generic [ref=f1e200]: 
                    - generic [ref=f1e201]: 
                    - generic [ref=f1e202]: 
                - generic [ref=f1e206]:
                  - text: 
                  - heading "Gruffydd Dickerson" [level=4] [ref=f1e207]
                  - generic [ref=f1e208]: Student of software testing
                  - generic [ref=f1e209]: Guys,I was a Nervous newbie in this software testing few days ago, but by just completing my 50% course, I am now confident becoz of knowledge shared by Rahul shetty sir, that i will crack the job of Software Test Engineer. I was 0 in Technical field,but now i can say i have some rare knowledge which will help me to deal with my goals and challenges in testing. Trying my level best to explore more n more in testing due to CURIOSITY ABOUT SOFTWARE TESTING created in my mind by Rahul sir's Guidance.Thank You sir.
                  - generic [ref=f1e210]:
                    - generic [ref=f1e211]: 
                    - generic [ref=f1e212]: 
                    - generic [ref=f1e213]: 
                    - generic [ref=f1e214]: 
                    - generic [ref=f1e215]: 
                - generic [ref=f1e219]:
                  - text: 
                  - heading "Jesse Shepard" [level=4] [ref=f1e220]
                  - generic [ref=f1e221]: student of selenium
                  - generic [ref=f1e222]: I am so glad I found the right course and the right instructor. The instructor is too good..knowledgeable and supportive. I always get replies on my queries within hours and that helps me become productive.And this shows the dedication of the instructor as well. Very commendable and exceptional and elaborate teaching.Studying this course has increased my confidence.
                  - generic [ref=f1e223]:
                    - generic [ref=f1e224]: 
                    - generic [ref=f1e225]: 
                    - generic [ref=f1e226]: 
                    - generic [ref=f1e227]: 
                    - generic [ref=f1e228]: 
              - text:  
          - generic [ref=f1e229]:
            - generic [ref=f1e231]:
              - heading "Featured Courses" [level=2] [ref=f1e233]
              - generic [ref=f1e234]: Dollar($) Rupee(₹)
            - link "VIEW ALL COURSES" [ref=f1e239] [cursor=pointer]:
              - /url: https://courses.rahulshettyacademy.com/courses
        - generic [ref=f1e242]:
          - generic [ref=f1e243]:
            - heading "JOIN OUR ACADEMY" [level=2] [ref=f1e244]
            - generic [ref=f1e245]: Sign up today and get access to "Core Java for Testers" & "QA Resume Preparation" Courses for FREE.
          - link "JOIN NOW" [ref=f1e248] [cursor=pointer]:
            - /url: https://courses.rahulshettyacademy.com/sign_up
        - contentinfo [ref=f1e249]:
          - generic [ref=f1e252]:
            - generic [ref=f1e254]:
              - text: All Right Reserved
              - link "RahulShettyAcademy" [ref=f1e255] [cursor=pointer]:
                - /url: "#"
              - text: © 2026
            - list [ref=f1e257]:
              - listitem [ref=f1e258]:
                - link "About Us" [ref=f1e259] [cursor=pointer]:
                  - /url: about-my-mission
              - listitem [ref=f1e260]:
                - link "Contact Us" [ref=f1e261] [cursor=pointer]:
                  - /url: contact-us
              - listitem [ref=f1e262]:
                - link "Privacy Policy" [ref=f1e263] [cursor=pointer]:
                  - /url: privacy
        - text: 
  - table [ref=e177]:
    - rowgroup [ref=e178]:
      - row [ref=e179]:
        - cell [ref=e180]:
          - list [ref=e181]:
            - listitem [ref=e182]:
              - heading [level=3] [ref=e183]:
                - link "Discount Coupons" [ref=e184] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e185]:
              - link "REST API" [ref=e186] [cursor=pointer]:
                - /url: http://www.restapitutorial.com/
            - listitem [ref=e187]:
              - link "SoapUI" [ref=e188] [cursor=pointer]:
                - /url: https://www.soapui.org/
            - listitem [ref=e189]:
              - link "Appium" [ref=e190] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/appium-tutorial
            - listitem [ref=e191]:
              - link "JMeter" [ref=e192] [cursor=pointer]:
                - /url: https://jmeter.apache.org/
        - cell [ref=e193]:
          - list [ref=e194]:
            - listitem [ref=e195]:
              - heading [level=3] [ref=e196]:
                - link "Latest News" [ref=e197] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e198]:
              - link "Broken Link" [ref=e199] [cursor=pointer]:
                - /url: /brokenlink
            - listitem [ref=e200]:
              - link "Dummy Content for Testing." [ref=e201] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e202]:
              - link "Dummy Content for Testing." [ref=e203] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e204]:
              - link "Dummy Content for Testing." [ref=e205] [cursor=pointer]:
                - /url: "#"
        - cell [ref=e206]:
          - list [ref=e207]:
            - listitem [ref=e208]:
              - heading [level=3] [ref=e209]:
                - link "Contact info" [ref=e210] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e211]:
              - link "Dummy Content for Testing." [ref=e212] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e213]:
              - link "Dummy Content for Testing." [ref=e214] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e215]:
              - link "Dummy Content for Testing." [ref=e216] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e217]:
              - link "Dummy Content for Testing." [ref=e218] [cursor=pointer]:
                - /url: "#"
        - cell [ref=e219]:
          - list [ref=e220]:
            - listitem [ref=e221]:
              - heading [level=3] [ref=e222]:
                - link "Social Media" [ref=e223] [cursor=pointer]:
                  - /url: "#"
            - listitem [ref=e224]:
              - link "Facebook" [ref=e225] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e226]:
              - link "Twitter" [ref=e227] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e228]:
              - link "Google+" [ref=e229] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e230]:
              - link "Youtube" [ref=e231] [cursor=pointer]:
                - /url: "#"
  - generic [ref=e232]:
    - text: © 2019 Powered by
    - strong [ref=e233]:
      - link "Medianh Consulting" [ref=e234] [cursor=pointer]:
        - /url: http://www.medianhconsulting.com/
  - status [ref=e235]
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
> 10 |  expect.soft(await page.screenshot()).toMatchSnapshot('screenshot.png')
     |                                       ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  11 | 
  12 | })
  13 | 
  14 | test('@sanity @E2E TC-2- visual testing on flight app' ,async ({page})=>{
  15 |     await page.goto('https://www.flightaware.com/')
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