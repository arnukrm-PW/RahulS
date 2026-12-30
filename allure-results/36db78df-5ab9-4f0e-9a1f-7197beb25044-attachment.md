# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: automationPractice.spec.ts >> TC_01_Navigation GoBack and GoForward Testing
- Location: tests\automationPractice.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.type: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Enter Name')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications (F8)":
    - list
  - region "Notifications alt+T"
  - region "New Year Sale" [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - paragraph [ref=e6]:
          - generic [ref=e7]: "🎉 New Year Sale: Up to 40% off"
          - generic [ref=e8]:
            - generic [ref=e9]: Ends in
            - generic "Time left" [ref=e10]:
              - text: 11d 15h 02m
              - generic [ref=e11]: 15s
        - paragraph [ref=e12]:
          - link "All-Access" [ref=e13] [cursor=pointer]:
            - /url: all-access-subscription
          - text: "&"
          - link "Career Accelerator" [ref=e14] [cursor=pointer]:
            - /url: qa-career-accelerator-job-ready
      - button "Dismiss the New Year Sale banner" [ref=e15] [cursor=pointer]
  - generic:
    - generic:
      - generic:
        - generic:
          - generic: Limited Time — Free
          - button "Dismiss popup"
        - generic:
          - heading "Join Our Academy & Unlock 2 Premium Courses — FREE" [level=3]: Join Our Academy & Unlock2 Premium Courses — FREE
          - paragraph: Sign up once. No credit card. Instant access.
        - list:
          - listitem:
            - generic: Security Testing Essentials for QA Engineers
          - listitem:
            - generic: SDET/QA Automation Interview Kit + Java Logic Programs
        - link "Sign Up Free →":
          - /url: https://courses.rahulshettyacademy.com/sign_up
        - paragraph: Usually $197 · Now completely FREE
  - generic [ref=e19]:
    - navigation [ref=e20]:
      - generic [ref=e22]:
        - link [ref=e24] [cursor=pointer]:
          - /url: ""
          - img "Rahul Shetty Academy" [ref=e25]
        - generic [ref=e26]:
          - link "All-Access" [ref=e27] [cursor=pointer]:
            - /url: all-access-subscription
          - link "Courses" [ref=e30] [cursor=pointer]:
            - /url: course-library
          - button "Career Accelerator New Job Readiness · Corporate Upskilling" [ref=e33] [cursor=pointer]:
            - generic [ref=e37]:
              - generic [ref=e38]:
                - text: Career Accelerator
                - generic [ref=e41]: New
              - generic [ref=e42]: Job Readiness · Corporate Upskilling
          - link "Practice Apps" [ref=e43] [cursor=pointer]:
            - /url: practice
          - button "Resources" [ref=e48] [cursor=pointer]
        - generic [ref=e56]:
          - link "Contact Us" [ref=e57] [cursor=pointer]:
            - /url: contact-us
          - link "Log In" [ref=e58] [cursor=pointer]:
            - /url: https://sso.teachable.com/secure/9521/identity/login/otp
          - link "Sign Up" [ref=e59] [cursor=pointer]:
            - /url: https://courses.rahulshettyacademy.com/sign_up
    - generic [ref=e60]:
      - generic [ref=e61]: Latest
      - generic [ref=e70]:
        - generic [ref=e71]:
          - generic [ref=e72]: ◆
          - generic [ref=e73]:
            - text: "🎤 Our biggest QA career event of 2027: QA Summit Hyderabad, in person with Rahul Shetty, 30 Jan. Tickets on sale now:"
            - link "Get your pass" [ref=e74] [cursor=pointer]:
              - /url: hyd-qa-summit
        - generic [ref=e75]:
          - generic [ref=e76]: ◆
          - generic [ref=e77]:
            - text: "🚀 New course alert:"
            - link "System Design & Test Architect Essentials for QA Engineers" [ref=e78] [cursor=pointer]:
              - /url: system-design-test-architect-qa-engineers
            - text: . See how modern apps work behind the UI and think like a Test Architect
        - generic [ref=e79]:
          - generic [ref=e80]: ◆
          - generic [ref=e81]:
            - text: "🔐 Limited-time offer: get the Security Testing Essentials for QA Engineers course for free:"
            - link "Claim your free course" [ref=e82] [cursor=pointer]:
              - /url: security-testing-qa-engineers
        - generic [ref=e83]:
          - generic [ref=e84]: ◆
          - generic [ref=e85]:
            - text: "🤖 Upskill yourself on AI with a curated, step-by-step learning path:"
            - link "AI Learning Path" [ref=e86] [cursor=pointer]:
              - /url: ai-testing-learning-path
        - generic [ref=e87]:
          - generic [ref=e88]: ─ ─ ─ ─ ─
          - generic [ref=e89]:
            - text: 📬 That's all for now.
            - link "Subscribe" [ref=e90] [cursor=pointer]:
              - /url: https://courses.rahulshettyacademy.com/sign_up
            - text: for monthly updates
        - generic [ref=e91]:
          - generic [ref=e92]: ◆
          - generic [ref=e93]:
            - text: "🎤 Our biggest QA career event of 2027: QA Summit Hyderabad, in person with Rahul Shetty, 30 Jan. Tickets on sale now:"
            - link "Get your pass" [ref=e94] [cursor=pointer]:
              - /url: hyd-qa-summit
        - generic [ref=e95]:
          - generic [ref=e96]: ◆
          - generic [ref=e97]:
            - text: "🚀 New course alert:"
            - link "System Design & Test Architect Essentials for QA Engineers" [ref=e98] [cursor=pointer]:
              - /url: system-design-test-architect-qa-engineers
            - text: . See how modern apps work behind the UI and think like a Test Architect
        - generic [ref=e99]:
          - generic [ref=e100]: ◆
          - generic [ref=e101]:
            - text: "🔐 Limited-time offer: get the Security Testing Essentials for QA Engineers course for free:"
            - link "Claim your free course" [ref=e102] [cursor=pointer]:
              - /url: security-testing-qa-engineers
        - generic [ref=e103]:
          - generic [ref=e104]: ◆
          - generic [ref=e105]:
            - text: "🤖 Upskill yourself on AI with a curated, step-by-step learning path:"
            - link "AI Learning Path" [ref=e106] [cursor=pointer]:
              - /url: ai-testing-learning-path
        - generic [ref=e107]:
          - generic [ref=e108]: ─ ─ ─ ─ ─
          - generic [ref=e109]:
            - text: 📬 That's all for now.
            - link "Subscribe" [ref=e110] [cursor=pointer]:
              - /url: https://courses.rahulshettyacademy.com/sign_up
            - text: for monthly updates
    - main [ref=e111]:
      - generic [ref=e115]:
        - generic [ref=e116]:
          - generic [ref=e117]:
            - generic [ref=e118]: Trusted by 1.3 Million Learners
            - heading [level=1] [ref=e119]:
              - text: An Academy toLearn & Shinein Your
              - generic [ref=e120]: QA & AI Career.
            - paragraph [ref=e123]: Master modern QA automation, SDET and AI skills. Learn at your own pace or accelerate your career with personalized mentorship.
          - generic [ref=e124]:
            - link "Explore Our Programs" [ref=e125] [cursor=pointer]:
              - /url: "#programs"
            - link "Browse Courses" [ref=e126] [cursor=pointer]:
              - /url: course-library
          - generic [ref=e127]:
            - generic [ref=e128]:
              - paragraph [ref=e129]: 1.3 Million+
              - paragraph [ref=e130]: Learners Worldwide
            - generic [ref=e131]:
              - generic [ref=e132]:
                - term [ref=e133]: Countries
                - definition [ref=e134]: "197"
              - generic [ref=e135]:
                - term [ref=e136]: Courses
                - definition [ref=e137]: 40+
              - generic [ref=e138]:
                - term [ref=e139]: Avg. Rating
                - definition [ref=e140]: 4.8/5
        - complementary "Real learner success" [ref=e146]:
          - generic [ref=e147]:
            - generic [ref=e148]: Real Learner Success
            - group "Choose a story" [ref=e153]:
              - 'button "Story 1 of 5: Rajat Mahadik" [ref=e154] [cursor=pointer]'
              - 'button "Story 2 of 5: Yash Biyani" [ref=e156] [cursor=pointer]'
              - 'button "Story 3 of 5: Vasant Chatter" [ref=e158] [cursor=pointer]'
              - 'button "Story 4 of 5: Dhayanidhi K.B." [ref=e160] [cursor=pointer]'
              - 'button "Story 5 of 5: Kriti Sharma" [ref=e162] [cursor=pointer]'
          - generic [ref=e165]:
            - generic [ref=e166]:
              - paragraph [ref=e167]: Playwright MCP + LLMs
              - paragraph [ref=e168]: Built a full Playwright framework end to end with MCP and LLMs
            - generic [ref=e169]:
              - generic [ref=e170]:
                - generic [aria-hidden] [ref=e171]: DK
                - generic [ref=e172]:
                  - paragraph [ref=e173]: Dhayanidhi K.B.
                  - paragraph [ref=e174]: Automation Testing Specialist
              - link "View LinkedIn post by Dhayanidhi K.B." [ref=e175] [cursor=pointer]:
                - /url: https://www.linkedin.com/feed/update/urn:li:activity:7417182321537294336/
                - text: View LinkedIn post
                - generic [ref=e178]: by Dhayanidhi K.B.
      - region "Choose How You Want to Grow Your QA Career" [ref=e182]:
        - generic [ref=e183]:
          - heading "Choose How You Want to Grow Your QA Career" [level=2] [ref=e184]
          - generic [ref=e185]:
            - article [ref=e186]:
              - generic [ref=e187]: One-Time Payment · Lifetime Learning
              - heading "All-Access Membership" [level=3] [ref=e192]
              - paragraph [ref=e193]: Every current and future course. You choose what to learn.
              - paragraph [ref=e194]: Master modern QA automation, Agentic AI and AI testing skills. Keep upgrading your expertise at your own pace.
              - list [ref=e195]:
                - listitem [ref=e196]:
                  - generic [ref=e199]: Modern QA Automation & SDET Skills
                - listitem [ref=e200]:
                  - generic [ref=e203]: Agentic AI, MCP & LLM Testing
                - listitem [ref=e204]:
                  - generic [ref=e207]: 40+ Courses with Lifetime Access
                - listitem [ref=e208]:
                  - generic [ref=e211]: Ready-Made Structured Learning Roadmaps
                - listitem [ref=e212]:
                  - generic [ref=e215]: All Future Course Releases Included
              - generic [ref=e216]:
                - paragraph [ref=e217]:
                  - generic [ref=e218]: Regular price
                  - text: ₹25,999
                  - generic [ref=e219]: ", now"
                  - text: ₹15,299
                  - generic [ref=e220]: (41% off)
                  - text: · Pay once
                - link "Explore All-Access" [ref=e221] [cursor=pointer]:
                  - /url: all-access-subscription
            - article [ref=e224]:
              - generic [ref=e225]: 90-Day Mentor-Led Program
              - heading "QA Career Accelerator" [level=3] [ref=e233]
              - paragraph [ref=e234]: Your personalized roadmap, with mentor support.
              - paragraph [ref=e235]: Build the right skills, become interview-ready and accelerate your next career move with personalized guidance.
              - list [ref=e236]:
                - listitem [ref=e237]:
                  - generic [ref=e240]: Personalized Roadmap by Rahul Shetty
                - listitem [ref=e241]:
                  - generic [ref=e244]: Dedicated 1:1 Mentorship
                - listitem [ref=e245]:
                  - generic [ref=e248]: Real-World Projects & Assignments
                - listitem [ref=e249]:
                  - generic [ref=e252]: Mock Interview & Resume Refinement
                - listitem [ref=e253]:
                  - generic [ref=e256]: Priority Job Referral Opportunities
              - generic [ref=e257]:
                - paragraph [ref=e258]: Apply · Limited seats · 90 days
                - link "Explore Career Accelerator" [ref=e259] [cursor=pointer]:
                  - /url: qa-career-accelerator-job-ready
      - region "Find the program that fits you" [ref=e262]:
        - paragraph [ref=e264]:
          - generic [ref=e268]: Not sure which one fits you?
          - button "See which one sounds like you" [ref=e269] [cursor=pointer]
      - region "Real learners. Real career impact." [ref=e272]:
        - generic [ref=e273]:
          - generic [ref=e274]:
            - generic [ref=e275]: Learner Success Stories
            - heading "Real learners. Real career impact." [level=2] [ref=e276]
            - paragraph [ref=e277]: Awards, new roles and hours saved at work, shared by our learners on LinkedIn in their own words. Every story links to the original post.
          - generic "Learner stories from LinkedIn" [ref=e278]:
            - generic [ref=e279]:
              - 'article "1 of 8: Rajat Mahadik" [ref=e280]':
                - generic [ref=e281]:
                  - generic [ref=e282]: Career transformation
                  - img "LinkedIn" [ref=e283]
                - paragraph [ref=e287]: HIGH5 Award
                - heading "From manual testing to an award for Playwright automation" [level=3] [ref=e288]
                - blockquote [ref=e289]: “Your courses played a significant role in my transition to automation, and your guidance on AI-driven test automation has helped me take my automation skills further.”
                - generic [ref=e290]:
                  - generic [aria-hidden] [ref=e291]: RM
                  - generic [ref=e292]:
                    - paragraph [ref=e293]: Rajat Mahadik
                    - paragraph [ref=e294]: Lead Engineer – QA, ReBIT
                - link "Read the full post by Rajat Mahadik on LinkedIn" [ref=e295] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7501668148987883520/
                  - text: Read the full post
                  - generic [ref=e298]: by Rajat Mahadik on LinkedIn
              - 'article "2 of 8: Yash Biyani" [ref=e299]':
                - generic [ref=e300]:
                  - generic [ref=e301]: Career milestone
                  - img "LinkedIn" [ref=e302]
                - paragraph [ref=e306]: Mercedes-Benz R&D
                - heading "A new chapter at Mercedes-Benz Research and Development India" [level=3] [ref=e307]
                - blockquote [ref=e308]: “Specially thanks to you, Rahul Shetty (Venkatesh); I've learned lots of things from you and am always grateful for you.”
                - generic [ref=e309]:
                  - generic [aria-hidden] [ref=e310]: YB
                  - generic [ref=e311]:
                    - paragraph [ref=e312]: Yash Biyani
                    - paragraph [ref=e313]: Techno-Functional Consultant, Mercedes-Benz R&D India
                - link "Read the full post by Yash Biyani on LinkedIn" [ref=e314] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7476247797936062464/
                  - text: Read the full post
                  - generic [ref=e317]: by Yash Biyani on LinkedIn
              - 'article "3 of 8: Vasant Chatter" [ref=e318]':
                - generic [ref=e319]:
                  - generic [ref=e320]: Workplace impact
                  - img "LinkedIn" [ref=e321]
                - paragraph [ref=e325]: 4 hrs → 30 min
                - heading "Automated a 4-hour manual job with REST Assured" [level=3] [ref=e326]
                - blockquote [ref=e327]: “After learnt and implemented in my project it reduced 4hrs to less than 30min”
                - generic [ref=e328]:
                  - generic [aria-hidden] [ref=e329]: VC
                  - generic [ref=e330]:
                    - paragraph [ref=e331]: Vasant Chatter
                    - paragraph [ref=e332]: Senior Software QA Engineer
                - link "Read the full post by Vasant Chatter on LinkedIn" [ref=e333] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7276238895367835649/
                  - text: Read the full post
                  - generic [ref=e336]: by Vasant Chatter on LinkedIn
              - 'article "4 of 8: Dhayanidhi K.B." [ref=e337]':
                - generic [ref=e338]:
                  - generic [ref=e339]: Agentic AI in practice
                  - img "LinkedIn" [ref=e340]
                - paragraph [ref=e344]: Playwright MCP + LLMs
                - heading "Built a full Playwright framework end to end with MCP and LLMs" [level=3] [ref=e345]
                - blockquote [ref=e346]: “Huge Shoutout to Rahul Shetty (Venkatesh) for his Amazing Playwright MCP Course”
                - generic [ref=e347]:
                  - generic [aria-hidden] [ref=e348]: DK
                  - generic [ref=e349]:
                    - paragraph [ref=e350]: Dhayanidhi K.B.
                    - paragraph [ref=e351]: Automation Testing Specialist
                - link "Read the full post by Dhayanidhi K.B. on LinkedIn" [ref=e352] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7417182321537294336/
                  - text: Read the full post
                  - generic [ref=e355]: by Dhayanidhi K.B. on LinkedIn
              - 'article "5 of 8: Kriti Sharma" [ref=e356]':
                - generic [ref=e357]:
                  - generic [ref=e358]: Experienced professional
                  - img "LinkedIn" [ref=e359]
                - paragraph [ref=e363]: 10 years in automation
                - heading "A decade into automation, still leveling up with Playwright" [level=3] [ref=e364]
                - blockquote [ref=e365]: “Even though I was already using Playwright, I was looking for deep, structured understanding—and he absolutely nailed it.”
                - generic [ref=e366]:
                  - generic [aria-hidden] [ref=e367]: KS
                  - generic [ref=e368]:
                    - paragraph [ref=e369]: Kriti Sharma
                    - paragraph [ref=e370]: Senior QA Lead & Automation Specialist
                - link "Read the full post by Kriti Sharma on LinkedIn" [ref=e371] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7413579756480393216/
                  - text: Read the full post
                  - generic [ref=e374]: by Kriti Sharma on LinkedIn
              - 'article "6 of 8: Bharat Kumar Kuchapudi" [ref=e375]':
                - generic [ref=e376]:
                  - generic [ref=e377]: Industry recommendation
                  - img "LinkedIn" [ref=e378]
                - paragraph [ref=e382]: QA lead's pick
                - heading "A QA lead's recommendation for learning AI as a tester" [level=3] [ref=e383]
                - blockquote [ref=e384]: “If you prefer structured learning on AI for testers, trainers like Rahul Shetty (Venkatesh) have good courses on this, worth checking out”
                - generic [ref=e385]:
                  - generic [aria-hidden] [ref=e386]: BK
                  - generic [ref=e387]:
                    - paragraph [ref=e388]: Bharat Kumar Kuchapudi
                    - paragraph [ref=e389]: Sr QA Lead, IQVIA
                - link "Read the full post by Bharat Kumar Kuchapudi on LinkedIn" [ref=e390] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7498234470970478592/
                  - text: Read the full post
                  - generic [ref=e393]: by Bharat Kumar Kuchapudi on LinkedIn
              - 'article "7 of 8: George Kommatas" [ref=e394]':
                - generic [ref=e395]:
                  - generic [ref=e396]: AI upskilling
                  - img "LinkedIn" [ref=e397]
                - paragraph [ref=e401]: AI agents for testing
                - heading "Hands-on with AI agents for real testing workflows" [level=3] [ref=e402]
                - blockquote [ref=e403]: “It also gave me hands‑on experience building AI agents that boost productivity and streamline testing tasks.”
                - generic [ref=e404]:
                  - generic [aria-hidden] [ref=e405]: GK
                  - generic [ref=e406]:
                    - paragraph [ref=e407]: George Kommatas
                    - paragraph [ref=e408]: R&D Software & System Verification Engineer
                - link "Read the full post by George Kommatas on LinkedIn" [ref=e409] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7491834691658866688/
                  - text: Read the full post
                  - generic [ref=e412]: by George Kommatas on LinkedIn
              - 'article "8 of 8: Anurag Pandey" [ref=e413]':
                - generic [ref=e414]:
                  - generic [ref=e415]: Automation foundations
                  - img "LinkedIn" [ref=e416]
                - paragraph [ref=e420]: Selenium + Java
                - heading "From Selenium basics to building test frameworks" [level=3] [ref=e421]
                - blockquote [ref=e422]: “Huge thanks to Rahul Shetty (Venkatesh) for the detailed explanations, practical projects, and for making learning so engaging.”
                - generic [ref=e423]:
                  - generic [aria-hidden] [ref=e424]: AP
                  - generic [ref=e425]:
                    - paragraph [ref=e426]: Anurag Pandey
                    - paragraph [ref=e427]: Analyst Tester, FNZ
                - link "Read the full post by Anurag Pandey on LinkedIn" [ref=e428] [cursor=pointer]:
                  - /url: https://www.linkedin.com/feed/update/urn:li:activity:7361015053124325379/
                  - text: Read the full post
                  - generic [ref=e431]: by Anurag Pandey on LinkedIn
            - generic [ref=e432]:
              - button "Previous story" [ref=e433] [cursor=pointer]
              - button "Next story" [ref=e436] [cursor=pointer]
          - paragraph [ref=e439]: Quotes are unedited excerpts from public LinkedIn posts; highlights and headlines are our summaries of each post.
      - generic [ref=e441]:
        - generic [ref=e442]:
          - heading "Meet Your Instructor" [level=2] [ref=e443]
          - paragraph [ref=e444]: Learn from an award-winning QA & AI educator whose courses reach approximately 1.3 million learners
        - generic [ref=e448]:
          - generic [ref=e449]:
            - link "Read Rahul Shetty's story" [ref=e450] [cursor=pointer]:
              - /url: about/rahul-shetty
              - img "Rahul Shetty" [ref=e452]
            - generic [ref=e453]:
              - link "LinkedIn" [ref=e454] [cursor=pointer]:
                - /url: https://www.linkedin.com/in/rahul-shetty-venkatesh/
              - link "Udemy Portfolio" [ref=e460] [cursor=pointer]:
                - /url: https://www.udemy.com/user/rahul445
              - link "TechSmartHire" [ref=e465] [cursor=pointer]:
                - /url: https://techsmarthire.com/
              - link "YouTube" [ref=e470] [cursor=pointer]:
                - /url: https://www.youtube.com/@RahulShettyAcademy
              - link "Instagram" [ref=e475] [cursor=pointer]:
                - /url: https://www.instagram.com/rahulshettyacademy_qa/
          - generic [ref=e481]:
            - heading "Rahul Shetty" [level=3] [ref=e482]
            - paragraph [ref=e483]: QA Instructor | Founder of Rahul Shetty Academy, QASummit & TechSmartHire
            - paragraph [ref=e484]: "Rahul Shetty (aka Venkatesh) is an edtech founder and Udemy Instructor Partner whose courses reach approximately 1.3 million students from 197 countries and 40+ courses spanning Selenium, Playwright, AI Testing, Postman, Cypress, Appium, and more. His practical, no-fluff, real-world teaching style has made him the go-to name for QA professionals at every stage of their career. Beyond online learning, Rahul organizes QASummit, a series of successful international QA conferences that equip thousands of QA professionals with the latest skills every quarter. He also co-founded TechSmartHire, a skill-based hiring platform that connects verified QA professionals directly with recruiters based on demonstrated competency, not just credentials. His mission: not just to train QA professionals, but to get them hired."
            - generic [ref=e485]:
              - generic [ref=e486]: Founder of Rahul Shetty Academy, a leading EdTech platform for QA training globally
              - generic [ref=e491]: Co-founder of TechSmartHire, a skill-based platform connecting QA talent with top recruiters
              - generic [ref=e496]: "Organizer of QASummit: international QA conferences upskilling thousands every quarter"
              - generic [ref=e501]: 15+ years of industry experience in QA & Test Automation
              - generic [ref=e506]: Trained approximately 1.3M QA professionals across 197 countries
            - link "Read Rahul's story" [ref=e511] [cursor=pointer]:
              - /url: about/rahul-shetty
      - generic [ref=e515]:
        - generic [ref=e516]:
          - heading "Frequently Asked Questions" [level=2] [ref=e517]
          - paragraph [ref=e518]: Find answers to common questions about our platform and courses
        - generic [ref=e521]:
          - generic [ref=e522]:
            - heading [level=3] [ref=e523]:
              - button "What learning programs does Rahul Shetty Academy offer?" [expanded] [ref=e524] [cursor=pointer]
            - region "What learning programs does Rahul Shetty Academy offer?" [ref=e528]:
              - generic [ref=e529]:
                - paragraph [ref=e530]: "Two premium programs. All-Access Membership is self-paced: one payment for lifetime access to 40+ current and every eligible future QA automation, SDET and AI testing course (Playwright, Selenium, API testing, Agentic AI, MCP and LLM testing) with structured learning roadmaps. The QA Career Accelerator is a 90-day guided program with a personalized roadmap from Rahul Shetty, dedicated 1:1 mentorship, real-world projects, a mock interview and resume refinement."
                - paragraph [ref=e531]: "There are also free resources: practice applications, an interview questions library and an AI testing roadmap."
          - generic [ref=e532]:
            - heading [level=3] [ref=e533]:
              - 'button "All-Access or Career Accelerator: which one is right for me?" [expanded] [ref=e534] [cursor=pointer]'
            - 'region "All-Access or Career Accelerator: which one is right for me?" [ref=e538]':
              - generic [ref=e539]:
                - paragraph [ref=e540]: Choose All-Access if you like to learn on your own. You get every current and future course and ready-made roadmaps, and you decide what to learn and when.
                - paragraph [ref=e541]: Choose the QA Career Accelerator if you want someone to plan and guide the journey with you. Rahul Shetty builds a personalized roadmap around your experience and goal, and a mentor supports you through projects, code reviews and a mock interview for 90 days.
          - generic [ref=e542]:
            - heading [level=3] [ref=e543]:
              - button "Are future courses included in All-Access?" [expanded] [ref=e544] [cursor=pointer]
            - region "Are future courses included in All-Access?" [ref=e548]:
              - paragraph [ref=e550]: "Yes. All-Access is one membership with a one-time payment: lifetime access to every current course and every eligible future course release, with updates to existing courses. It does not include personal mentorship; that is part of the QA Career Accelerator."
          - generic [ref=e551]:
            - heading [level=3] [ref=e552]:
              - button "How do I know where to start after purchasing All-Access?" [expanded] [ref=e553] [cursor=pointer]
            - region "How do I know where to start after purchasing All-Access?" [ref=e557]:
              - generic [ref=e558]:
                - paragraph [ref=e559]: Once you enroll, you get ready-made learning roadmaps for QA Automation, SDET and AI skills. Pick the roadmap that matches your career goal, skip the skills you already know and learn in a structured sequence at your own pace.
                - paragraph [ref=e560]: If you would rather have a roadmap built around your current skills, experience and regional job market, the 90-day QA Career Accelerator gives you a personalized roadmap with dedicated mentorship.
          - generic [ref=e561]:
            - heading [level=3] [ref=e562]:
              - button "How do I join the QA Career Accelerator?" [expanded] [ref=e563] [cursor=pointer]
            - region "How do I join the QA Career Accelerator?" [ref=e567]:
              - paragraph [ref=e569]: You apply first. Seats are limited because every learner gets a personalized roadmap from Rahul Shetty and a dedicated mentor. We review your profile within 12 hours, and if the program is a good fit, we schedule your career strategy call with Rahul. The program supports your job search but does not guarantee a job.
          - generic [ref=e570]:
            - heading [level=3] [ref=e571]:
              - button "Where do I watch the courses after I buy?" [expanded] [ref=e572] [cursor=pointer]
            - region "Where do I watch the courses after I buy?" [ref=e576]:
              - paragraph [ref=e578]: All courses are on the Rahul Shetty Academy learning platform at courses.rahulshettyacademy.com. Log in with the email you used at checkout and watch on any laptop, tablet or phone, at your own pace.
          - generic [ref=e579]:
            - heading [level=3] [ref=e580]:
              - button "What is the refund policy?" [expanded] [ref=e581] [cursor=pointer]
            - region "What is the refund policy?" [ref=e585]:
              - generic [ref=e586]:
                - paragraph [ref=e587]: For All-Access and individual courses, you can request a full refund within 14 calendar days of enrollment by emailing contact@rahulshettyacademy.com. Each student is entitled to one refund across all Rahul Shetty Academy purchases.
                - paragraph [ref=e588]: For the QA Career Accelerator, refunds stay open until your career strategy call with Rahul Shetty is completed. Once your mentor is assigned and your journey begins, no further refunds are allowed.
          - generic [ref=e589]:
            - heading [level=3] [ref=e590]:
              - button "Can I purchase an individual course?" [expanded] [ref=e591] [cursor=pointer]
            - region "Can I purchase an individual course?" [ref=e595]:
              - paragraph [ref=e597]: Yes. Every course in the course library can be bought on its own. All-Access is better value if you plan to take several courses, because one payment unlocks the whole library.
          - generic [ref=e598]:
            - heading [level=3] [ref=e599]:
              - button "Do I get certificates?" [expanded] [ref=e600] [cursor=pointer]
            - region "Do I get certificates?" [ref=e604]:
              - paragraph [ref=e606]: Yes. Most courses provide a completion certificate you can add to your resume and LinkedIn profile. QA Career Accelerator learners also receive a Job-Ready Program Completion Certificate when they finish the program.
      - region "Free Resources for Every QA Engineer" [ref=e607]:
        - generic [ref=e608]:
          - heading "Free Resources for Every QA Engineer" [level=2] [ref=e609]
          - generic [ref=e610]:
            - link [ref=e611] [cursor=pointer]:
              - /url: practice
              - heading "Practice Apps" [level=3] [ref=e616]
              - paragraph [ref=e617]: Practice automation on real web applications and APIs.
              - generic [ref=e618]: Start Practicing
            - link [ref=e621] [cursor=pointer]:
              - /url: interview-questions
              - heading "Interview Prep" [level=3] [ref=e625]
              - paragraph [ref=e626]: Prepare with QA and SDET interview questions.
              - generic [ref=e627]: Explore Questions
            - link [ref=e630] [cursor=pointer]:
              - /url: ai-testing-learning-path
              - heading "AI Roadmap" [level=3] [ref=e633]
              - paragraph [ref=e634]: Discover which AI skills modern QA engineers need.
              - generic [ref=e635]: Explore Roadmap
      - region "Join Our Community" [ref=e638]:
        - generic [ref=e640]:
          - generic [ref=e641]:
            - heading "Join Our Community" [level=2] [ref=e642]
            - paragraph [ref=e643]: "Free monthly QA newsletter with the latest QA & AI testing trends, job openings, new courses and practice projects. Sign up and enroll in two premium courses for free:"
            - list [ref=e644]:
              - listitem [ref=e645]:
                - generic [ref=e648]: Java Design Patterns for Test Framework
              - listitem [ref=e649]:
                - generic [ref=e653]: SDET/QA Automation Interview Kit + Java Logic Programs
          - generic [ref=e654]:
            - link "Join Free" [ref=e655] [cursor=pointer]:
              - /url: https://courses.rahulshettyacademy.com/sign_up
            - paragraph [ref=e656]: Free for a limited time. No payment needed.
    - contentinfo [ref=e657]:
      - generic [ref=e658]:
        - generic [ref=e659]:
          - generic [ref=e660]:
            - generic [ref=e661]:
              - heading "RAHUL SHETTY" [level=3] [ref=e662]
              - paragraph [ref=e663]: Transforming careers through comprehensive QA testing education. Join 1.3M learners worldwide.
            - link "Contact Us" [ref=e664] [cursor=pointer]:
              - /url: contact-us
            - generic [ref=e668]:
              - heading "Connect us on Socials" [level=4] [ref=e669]
              - generic [ref=e670]:
                - link [ref=e671] [cursor=pointer]:
                  - /url: https://www.youtube.com/channel/UCgx5SDcUQWCQ_1CNneQzCRw
                - link [ref=e675] [cursor=pointer]:
                  - /url: https://www.linkedin.com/in/rahul-shetty-venkatesh/
                - link [ref=e680] [cursor=pointer]:
                  - /url: https://www.instagram.com/rahulshettyofficial_venkat/
          - generic [ref=e684]:
            - heading "Navigation" [level=4] [ref=e685]
            - generic [ref=e686]:
              - link "All-Access" [ref=e687] [cursor=pointer]:
                - /url: all-access-subscription
              - link "Career Accelerator" [ref=e688] [cursor=pointer]:
                - /url: qa-career-accelerator-job-ready
              - link "Team Accelerator" [ref=e689] [cursor=pointer]:
                - /url: qa-career-accelerator-for-teams
              - link "AI Learning PathNEW" [ref=e690] [cursor=pointer]:
                - /url: ai-testing-learning-path
              - link "Practice" [ref=e691] [cursor=pointer]:
                - /url: practice
              - link "About the Founder" [ref=e692] [cursor=pointer]:
                - /url: about/rahul-shetty
              - link "Press & Media" [ref=e693] [cursor=pointer]:
                - /url: about/rahul-shetty/press
              - link "Meet ups" [ref=e694] [cursor=pointer]:
                - /url: https://qasummit.org/
              - link "Blog" [ref=e695] [cursor=pointer]:
                - /url: blog/
              - link "Contact Us" [ref=e696] [cursor=pointer]:
                - /url: contact-us
          - generic [ref=e697]:
            - heading "Popular Courses" [level=4] [ref=e698]
            - generic [ref=e699]:
              - link "Selenium WebDriver" [ref=e700] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/selenium-webdriver-interview-questions-tutorial-1
              - link "Playwright Testing" [ref=e701] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/playwright-js-ts-automation-testing-from-scratch-framework
              - link "API Testing" [ref=e702] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/rest-api-automation-rest-assured-java
              - link "AI Agents" [ref=e703] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/learn-agentic-ai-build-multi-agent-automation-workflow
              - link "AI Testing Tools" [ref=e704] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/p/learn-generativen-ai-in-software-testing
              - link "Browse All Courses" [ref=e705] [cursor=pointer]:
                - /url: https://courses.rahulshettyacademy.com/courses
          - generic [ref=e706]:
            - heading "Support" [level=4] [ref=e707]
            - generic [ref=e708]:
              - link "Student Login" [ref=e709] [cursor=pointer]:
                - /url: https://sso.teachable.com/secure/9521/identity/login/otp
              - link "Contact Us" [ref=e710] [cursor=pointer]:
                - /url: contact-us
              - link "Terms of Service" [ref=e711] [cursor=pointer]:
                - /url: terms-of-service
              - link "Privacy Policy" [ref=e712] [cursor=pointer]:
                - /url: privacy
        - generic [ref=e714]:
          - generic [ref=e715]:
            - paragraph [ref=e716]: © 2026 Rahul Shetty Academy. All rights reserved.
            - generic [ref=e717]: •
            - generic [ref=e718]: Built with ♥ for testers worldwide.
          - generic [ref=e720]:
            - generic [ref=e721]: contact@rahulshettyacademy.com
            - generic [ref=e722]: Trusted by 1.3M QA Engineers
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('TC_01_Navigation GoBack and GoForward Testing',{tag:'@sanity'},async ({page})=>{
  4  | 
  5  |     await page.goto('/')
> 6  |     await page.getByPlaceholder('Enter Name').type('arun kumar',{delay:500}) //
     |                                               ^ Error: locator.type: Test timeout of 30000ms exceeded.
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