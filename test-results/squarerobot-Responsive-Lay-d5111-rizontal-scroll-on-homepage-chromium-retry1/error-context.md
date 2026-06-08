# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: squarerobot.spec.ts >> Responsive Layout >> TC-021b: Mobile (375px) — no horizontal scroll on homepage
- Location: tests\squarerobot.spec.ts:267:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e4]:
      - navigation [ref=e5]:
        - generic [ref=e6]:
          - link "Square Robot" [ref=e7] [cursor=pointer]:
            - /url: /
            - img "Square Robot" [ref=e8]
          - generic [ref=e9]:
            - button "Search" [ref=e10] [cursor=pointer]:
              - img [ref=e11]
            - link "Contact Us" [ref=e14] [cursor=pointer]:
              - /url: /contact-us
          - button "Toggle navigation" [ref=e15] [cursor=pointer]
      - search [ref=e23]:
        - img
        - searchbox [ref=e24]
  - main [ref=e25]:
    - generic [ref=e33]:
      - heading "The World Leader in Robotic Tank Inspection" [level=1] [ref=e34]:
        - text: The World Leader in
        - generic [ref=e35]: Robotic Tank Inspection
      - paragraph [ref=e36]: Square Robot's SR-3 autonomous inspection platform delivers API 653 and EEEMUA 159-compliant internal tank inspections while your tanks stay fully in service. No operational disruption. No confined space entry. Just precise, actionable data.
      - link "Explore the SR-3 Platform Arrow Right" [ref=e37] [cursor=pointer]:
        - /url: /solutions/sr-3-platform
        - text: Explore the SR-3 Platform
        - img "Arrow Right" [ref=e38]
    - generic [ref=e43]:
      - generic [ref=e44]:
        - generic [ref=e45]:
          - heading "About Us" [level=4] [ref=e46]
          - heading "Inspection That Works" [level=3] [ref=e47]
          - heading "As Hard As Your Tanks Do" [level=2] [ref=e48]
          - paragraph [ref=e49]:
            - text: Square
            - generic [ref=e50]: Robot
            - text: combines advanced robotics, high-resolution sensors, and intelligent automation to deliver internal tank inspections that are safer, faster, and more accurate, without taking your assets out of service.
          - link "Learn About Our Technology Arrow Right" [ref=e51] [cursor=pointer]:
            - /url: /about-us
            - generic [ref=e52]: Learn About Our Technology
            - img "Arrow Right" [ref=e53]
        - generic [ref=e55]:
          - generic [ref=e57]:
            - img "lottie-animation-container" [ref=e60]:
              - img [ref=e62]
            - generic [ref=e67]:
              - heading "400+" [level=3] [ref=e68]
              - paragraph [ref=e69]: Tanks Inspected
          - generic [ref=e71]:
            - img "lottie-animation-container" [ref=e74]:
              - img [ref=e76]
            - generic [ref=e84]:
              - heading "$170M" [level=3] [ref=e85]
              - paragraph [ref=e86]: Cost Saved
          - generic [ref=e88]:
            - img "lottie-animation-container" [ref=e91]:
              - img [ref=e93]
            - generic [ref=e98]:
              - heading "236000+" [level=3] [ref=e99]
              - paragraph [ref=e100]: Confined Space Hours Eliminated
          - generic [ref=e102]:
            - img "lottie-animation-container" [ref=e105]:
              - img [ref=e107]
            - generic [ref=e118]:
              - heading "895" [level=3] [ref=e119]
              - paragraph [ref=e120]: Tonnes CO2E Contained
      - generic [ref=e122]:
        - link "About Section Image arrow white" [ref=e124] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e126]
          - img "arrow white" [ref=e128]
        - link [ref=e130] [cursor=pointer]:
          - /url: /about-us
        - link "About Section Image" [ref=e133] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e136]
    - generic [ref=e140]:
      - generic [ref=e141]:
        - generic [ref=e143]:
          - heading "Solutions" [level=4] [ref=e144]
          - heading "Why Leading Operators" [level=3] [ref=e145]
          - heading "Choose Square Robot" [level=2] [ref=e146]
          - paragraph [ref=e147]: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
        - img "lottie-animation-container" [ref=e151]:
          - img [ref=e153]
      - generic [ref=e159]:
        - generic [ref=e161]:
          - heading "400+" [level=3] [ref=e163]
          - heading "Tanks Inspected Globally" [level=3] [ref=e165]
        - generic [ref=e167]:
          - heading "17" [level=3] [ref=e169]
          - heading "Countries Served" [level=3] [ref=e171]
        - generic [ref=e173]:
          - heading "236K+" [level=3] [ref=e175]
          - heading "Confined Space Hours Eliminated" [level=3] [ref=e177]
        - generic [ref=e179]:
          - heading "$150M" [level=3] [ref=e181]
          - heading "Reduction in Inspection Downtime" [level=3] [ref=e183]
    - generic [ref=e187]:
      - generic [ref=e190]:
        - heading "Robotic Tank Inspection Platform" [level=4] [ref=e191]
        - heading "The SR-3 Platform in Action" [level=3] [ref=e192]
        - paragraph [ref=e193]: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
        - link "Explore the SR-3 Arrow Right" [ref=e194] [cursor=pointer]:
          - /url: /solutions/sr-3-platform
          - generic [ref=e195]: Explore the SR-3
          - img "Arrow Right" [ref=e196]
      - generic [ref=e201]:
        - img "Robotic Tank Media" [ref=e202]
        - img "Robotic Tank Media" [ref=e203]
      - generic [ref=e205]:
        - generic [ref=e208]:
          - generic [ref=e209]:
            - heading "Patented" [level=3] [ref=e210]
            - heading "Navigation" [level=4] [ref=e211]
          - img "Arrow Right" [ref=e216]
          - link "Expand" [ref=e217] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e218]:
            - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
        - generic [ref=e221]:
          - generic [ref=e222]:
            - heading "Robust Corrosion" [level=3] [ref=e223]
            - heading "Detection" [level=4] [ref=e224]
          - img "Arrow Right" [ref=e230]
          - link "Expand" [ref=e231] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e232]:
            - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
        - generic [ref=e235]:
          - generic [ref=e236]:
            - heading "Certified" [level=3] [ref=e237]
            - heading "Inspections & Reports" [level=4] [ref=e238]
          - img "Arrow Right" [ref=e244]
          - link "Expand" [ref=e245] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e246]:
            - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
    - generic [ref=e251]:
      - generic [ref=e252]:
        - generic [ref=e253]:
          - heading "Solutions" [level=4] [ref=e254]
          - heading "Inspection ROI:" [level=3] [ref=e255]
          - heading "The Square Robot Advantage" [level=2] [ref=e256]
          - paragraph [ref=e257]: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
        - link "See the Commercial Impact Arrow Right" [ref=e258] [cursor=pointer]:
          - /url: /solutions/inspection-services
          - generic [ref=e259]: See the Commercial Impact
          - img "Arrow Right" [ref=e260]
      - generic [ref=e263]:
        - generic [ref=e265]:
          - generic [ref=e266]:
            - heading "Eliminate" [level=2] [ref=e267]
            - heading "Downtime Costs" [level=3] [ref=e268]
            - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
          - button "Toggle details" [ref=e269] [cursor=pointer]
        - generic [ref=e271]:
          - generic [ref=e272]:
            - heading "Reduce" [level=2] [ref=e273]
            - heading "Total Inspection Costs" [level=3] [ref=e274]
            - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
          - button "Toggle details" [ref=e275] [cursor=pointer]
        - generic [ref=e277]:
          - generic [ref=e278]:
            - heading "Protect" [level=2] [ref=e279]
            - heading "Asset Integrity" [level=3] [ref=e280]
            - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
          - button "Toggle details" [ref=e281] [cursor=pointer]
        - generic [ref=e283]:
          - generic [ref=e284]:
            - heading "Improve" [level=2] [ref=e285]
            - heading "Maintenance Planning" [level=3] [ref=e286]
            - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
          - button "Toggle details" [ref=e287] [cursor=pointer]
    - generic [ref=e291]:
      - generic [ref=e294]:
        - heading [level=4]
        - heading "Built for the World's" [level=3] [ref=e295]
        - heading "Most Critical Infrastructure" [level=2] [ref=e296]
        - paragraph [ref=e297]: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
        - link "Explore Industries Arrow Right" [ref=e298] [cursor=pointer]:
          - /url: /industries
          - generic [ref=e299]: Explore Industries
          - img "Arrow Right" [ref=e300]
      - generic [ref=e303]:
        - link "Refining Refining" [ref=e304] [cursor=pointer]:
          - /url: /case-studies?industry=5
          - img "Refining" [ref=e305]
          - heading "Refining" [level=3] [ref=e308]
        - link "Power Generation Power Generation" [ref=e309] [cursor=pointer]:
          - /url: /case-studies?industry=10
          - img "Power Generation" [ref=e310]
          - heading "Power Generation" [level=3] [ref=e313]
        - link "Mining Mining" [ref=e314] [cursor=pointer]:
          - /url: /case-studies?industry=11
          - img "Mining" [ref=e315]
          - heading "Mining" [level=3] [ref=e318]
        - link "Renewables Renewables" [ref=e319] [cursor=pointer]:
          - /url: /case-studies?industry=9
          - img "Renewables" [ref=e320]
          - heading "Renewables" [level=3] [ref=e323]
        - link "Aviation Aviation" [ref=e324] [cursor=pointer]:
          - /url: /case-studies?industry=8
          - img "Aviation" [ref=e325]
          - heading "Aviation" [level=3] [ref=e328]
        - link "Chemical Chemical" [ref=e329] [cursor=pointer]:
          - /url: /case-studies?industry=6
          - img "Chemical" [ref=e330]
          - heading "Chemical" [level=3] [ref=e333]
    - generic [ref=e338]:
      - generic [ref=e340]:
        - generic [ref=e341]:
          - generic [ref=e342]:
            - heading [level=4]
            - heading "Insights & Resources" [level=3] [ref=e343]
            - paragraph [ref=e344]: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
          - link "Explore All Arrow Right" [ref=e345] [cursor=pointer]:
            - /url: /resources/learn/insights
            - generic [ref=e346]: Explore All
            - img "Arrow Right" [ref=e347]
        - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025" [ref=e348] [cursor=pointer]:
          - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
          - img "Square Robot, Inc. Announces New Funding and Collaboration" [ref=e349]
          - generic [ref=e350]:
            - generic [ref=e351]: News
            - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3] [ref=e352]
            - generic [ref=e353]: December 15, 2025
      - generic [ref=e355]:
        - generic [ref=e356]:
          - generic [ref=e357]:
            - img "Arrow Right" [ref=e359]
            - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [ref=e360]
            - generic [ref=e361]:
              - generic [ref=e362]: Videos
              - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3] [ref=e363]
              - link "Watch now" [ref=e364] [cursor=pointer]:
                - /url: https://www.youtube.com/@squarerobotinc/videos
                - img [ref=e366]
                - generic [ref=e369]: Watch now
          - generic [ref=e371]:
            - img "lottie-animation-container" [ref=e374]:
              - img [ref=e376]
            - generic [ref=e390]:
              - generic [ref=e391]: Webinar
              - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4] [ref=e392]
              - generic [ref=e393]: "Date: April 1, 2025"
              - link "View Webinars Arrow Right" [ref=e394] [cursor=pointer]:
                - /url: /resources/learn/webinars
                - generic [ref=e395]: View Webinars
                - img "Arrow Right" [ref=e396]
        - generic [ref=e397]:
          - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog" [ref=e398] [cursor=pointer]:
            - /url: /resources/technical-document/Side-launcher-system
            - generic [ref=e399]:
              - generic [ref=e400]:
                - img "lottie-animation-container" [ref=e403]:
                  - img [ref=e405]
                - generic [ref=e413]: Technical Documents
                - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4] [ref=e414]
              - img "Robot Catalog" [ref=e416]
          - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site" [ref=e417] [cursor=pointer]:
            - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
            - img "3x 32' DIESEL TANKS | MINING SITE" [ref=e418]
            - generic [ref=e419]:
              - generic [ref=e420]: Case Study
              - heading "3X 32' Diesel Tanks | Mining Site" [level=3] [ref=e421]
    - generic [ref=e426]:
      - generic [ref=e429]:
        - generic [ref=e430]:
          - img "lottie-animation-container" [ref=e433]:
            - img [ref=e435]
          - generic [ref=e461]:
            - heading "Tools" [level=4] [ref=e462]
            - heading "See what on-Stream" [level=3] [ref=e463]
            - heading "Inspection could save you" [level=2] [ref=e464]
            - paragraph [ref=e465]: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
          - button "Get Started" [ref=e466] [cursor=pointer]:
            - generic [ref=e467]: Get Started
        - img "lottie-animation-container" [ref=e470]:
          - img [ref=e472]
      - generic [ref=e480]:
        - img "lottie-animation-container" [ref=e483]:
          - img [ref=e485]
        - generic [ref=e493]:
          - heading "FAQs" [level=4] [ref=e494]
          - heading "Everything you need to" [level=3] [ref=e495]
          - heading "know to Get Started" [level=2] [ref=e496]
          - paragraph [ref=e497]: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
        - generic [ref=e498]:
          - heading "Are Square Robot inspections API 653 compliant?" [level=2] [ref=e500]:
            - button "Are Square Robot inspections API 653 compliant?" [ref=e501] [cursor=pointer]:
              - generic [ref=e502]: Are Square Robot inspections API 653 compliant?
              - img [ref=e504]
          - heading "What makes on-stream inspection different from traditional inspection?" [level=2] [ref=e508]:
            - button "What makes on-stream inspection different from traditional inspection?" [ref=e509] [cursor=pointer]:
              - generic [ref=e510]: What makes on-stream inspection different from traditional inspection?
              - img [ref=e512]
          - heading "What types of tanks can the SR-3 inspect?" [level=2] [ref=e516]:
            - button "What types of tanks can the SR-3 inspect?" [ref=e517] [cursor=pointer]:
              - generic [ref=e518]: What types of tanks can the SR-3 inspect?
              - img [ref=e520]
      - generic [ref=e526]:
        - img "lottie-animation-container" [ref=e529]:
          - img [ref=e531]
        - generic [ref=e542]:
          - heading "Careers" [level=4] [ref=e543]
          - heading "Build the Future" [level=3] [ref=e544]
          - heading "of Inspection" [level=2] [ref=e545]
          - paragraph [ref=e546]: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
        - link "Learn More Arrow Right" [ref=e547] [cursor=pointer]:
          - /url: https://squarerobot.centricdxb.com/careers
          - generic [ref=e548]: Learn More
          - img "Arrow Right" [ref=e549]
        - img "lottie-animation-container" [ref=e552]:
          - img [ref=e554]
    - generic [ref=e569]:
      - generic [ref=e572]:
        - heading "Contact Us" [level=4] [ref=e573]
        - heading "Ready to Inspect" [level=3] [ref=e574]
        - heading "Smarter?" [level=2] [ref=e575]
        - paragraph [ref=e576]: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
      - generic [ref=e580]:
        - generic [ref=e581]:
          - generic [ref=e583]:
            - generic [ref=e584]: Full Name
            - textbox "Full Name" [ref=e585]:
              - /placeholder: Enter Full Name
          - generic [ref=e587]:
            - generic [ref=e588]: Email
            - textbox "Email" [ref=e589]:
              - /placeholder: example@domain.com
          - generic [ref=e591]:
            - generic [ref=e592]: Phone
            - generic [ref=e593]:
              - generic: "+1"
              - textbox "Phone" [ref=e594]:
                - /placeholder: Enter 10–13 digit number
          - generic [ref=e596]:
            - generic [ref=e597]: Company
            - textbox "Company" [ref=e598]:
              - /placeholder: Company Name
          - generic [ref=e600]:
            - generic [ref=e601]: Leave us a message
            - textbox "Leave us a message" [ref=e602]:
              - /placeholder: Please type your message here...
          - generic [ref=e604]:
            - generic [ref=e605]: How did you hear about us?
            - combobox "How did you hear about us?" [ref=e606] [cursor=pointer]:
              - option "How did you hear about us?" [selected]
              - option "Google / Organic Search"
              - option "Direct Website Visit"
              - option "LinkedIn (Organic)"
              - option "LinkedIn (Paid)"
              - option "Industry Publication (Tank Storage, etc.)"
              - option "Trade Show (Specify In Notes)"
              - option "Referral (Specify Who)"
              - option "Existing Client"
              - option "Webinar"
              - option "Partner (Specify)"
              - option "Other"
          - iframe [ref=e612]:
            - generic [ref=f1e2]:
              - generic [ref=f1e3]:
                - checkbox "I'm not a robot" [ref=f1e7]
                - generic [ref=f1e11]: I'm not a robot
              - generic [ref=f1e15]: reCAPTCHA
        - button "Send Message Arrow Right" [ref=e615] [cursor=pointer]:
          - generic [ref=e616]: Send Message
          - img "Arrow Right" [ref=e617]
  - contentinfo [ref=e627]:
    - generic [ref=e629]:
      - generic [ref=e630]:
        - link [ref=e632] [cursor=pointer]:
          - /url: /
        - generic [ref=e635]:
          - link [ref=e636] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/square-robot-company/
          - link [ref=e638] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
      - generic [ref=e640]:
        - img [ref=e642]
        - generic [ref=e645]:
          - list [ref=e647]:
            - listitem [ref=e648]:
              - link "About Us" [ref=e649] [cursor=pointer]:
                - /url: /about-us
                - heading "About Us" [level=5] [ref=e650]
            - listitem [ref=e651]:
              - link "Company Overview" [ref=e652] [cursor=pointer]:
                - /url: /about-us#robotDesignSection
            - listitem [ref=e653]:
              - link "Our Core Pillars" [ref=e654] [cursor=pointer]:
                - /url: /about-us#corePillarsSection
            - listitem [ref=e655]:
              - link "Milestones" [ref=e656] [cursor=pointer]:
                - /url: /about-us#ourJourneySection
            - listitem [ref=e657]:
              - link "Achievements" [ref=e658] [cursor=pointer]:
                - /url: /about-us#aboutCertificationSection
            - listitem [ref=e659]:
              - link "Leadership Team" [ref=e660] [cursor=pointer]:
                - /url: /about-us#meetTheTeamSection
            - listitem [ref=e661]:
              - link "Global Operations" [ref=e662] [cursor=pointer]:
                - /url: /about-us#responsibleOperationsSection
            - listitem [ref=e663]:
              - link "Office Locations" [ref=e664] [cursor=pointer]:
                - /url: /about-us#worldwideSection
          - list [ref=e666]:
            - listitem [ref=e667]:
              - link "Solutions" [ref=e668] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Solutions" [level=5] [ref=e669]
            - listitem [ref=e670]:
              - link "SR-3 Platform" [ref=e671] [cursor=pointer]:
                - /url: /solutions/sr-3-platform
            - listitem [ref=e672]:
              - link "Inspection Services" [ref=e673] [cursor=pointer]:
                - /url: /solutions/inspection-services
          - list [ref=e675]:
            - listitem [ref=e676]:
              - link "Industries" [ref=e677] [cursor=pointer]:
                - /url: /industries
                - heading "Industries" [level=5] [ref=e678]
            - listitem [ref=e679]:
              - link "Refining" [ref=e680] [cursor=pointer]:
                - /url: /industries#industryCard5
            - listitem [ref=e681]:
              - link "Chemical" [ref=e682] [cursor=pointer]:
                - /url: /industries#industryCard6
            - listitem [ref=e683]:
              - link "Midstream" [ref=e684] [cursor=pointer]:
                - /url: /industries#industryCard7
            - listitem [ref=e685]:
              - link "Aviation" [ref=e686] [cursor=pointer]:
                - /url: /industries#industryCard8
            - listitem [ref=e687]:
              - link "Renewables" [ref=e688] [cursor=pointer]:
                - /url: /industries#industryCard9
            - listitem [ref=e689]:
              - link "Power Generation" [ref=e690] [cursor=pointer]:
                - /url: /industries#industryCard10
            - listitem [ref=e691]:
              - link "Mining" [ref=e692] [cursor=pointer]:
                - /url: /industries#industryCard11
            - listitem:
              - link:
                - /url: ""
          - list [ref=e694]:
            - listitem [ref=e695]:
              - link "Resources" [ref=e696] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Resources" [level=5] [ref=e697]
            - listitem [ref=e698]:
              - link "News" [ref=e699] [cursor=pointer]:
                - /url: /resources/learn/news
            - listitem [ref=e700]:
              - link "Insights" [ref=e701] [cursor=pointer]:
                - /url: /resources/learn/insights
            - listitem [ref=e702]:
              - link "Webinars" [ref=e703] [cursor=pointer]:
                - /url: /resources/learn/webinars
            - listitem:
              - link:
                - /url: ""
            - listitem [ref=e704]:
              - link "Case Studies" [ref=e705] [cursor=pointer]:
                - /url: /resources/evaluate/case-studies
            - listitem [ref=e706]:
              - link "Technical Documents" [ref=e707] [cursor=pointer]:
                - /url: /resources/evaluate/technical-documents
            - listitem [ref=e708]:
              - link "Certifications" [ref=e709] [cursor=pointer]:
                - /url: /resources/evaluate/patents-and-certs
            - listitem:
              - link:
                - /url: ""
          - list [ref=e711]:
            - listitem [ref=e712]:
              - link "Get Started" [ref=e713] [cursor=pointer]:
                - /url: /get-started
                - heading "Get Started" [level=5] [ref=e714]
            - listitem:
              - link:
                - /url: ""
            - listitem:
              - link:
                - /url: ""
            - listitem:
              - link:
                - /url: ""
            - listitem:
              - link:
                - /url: ""
          - list [ref=e716]:
            - listitem [ref=e717]:
              - link "Careers" [ref=e718] [cursor=pointer]:
                - /url: /careers
                - heading "Careers" [level=5] [ref=e719]
          - list [ref=e721]:
            - listitem [ref=e722]:
              - link "Contact" [ref=e723] [cursor=pointer]:
                - /url: /contact-us
                - heading "Contact" [level=5] [ref=e724]
            - listitem [ref=e725]:
              - link "40 Washington St, Suite 2000. Westborough, MA 01581" [ref=e726] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e728]: 40 Washington St, Suite 2000. Westborough, MA 01581
            - listitem [ref=e729]:
              - link "+16172748389" [ref=e730] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e732]: "+16172748389"
            - listitem [ref=e733]:
              - link "info@squarerobot.com" [ref=e734] [cursor=pointer]:
                - /url: mailto:info@squarerobot.com
                - generic [ref=e736]: info@squarerobot.com
        - img "Separator" [ref=e738]
      - generic [ref=e739]:
        - paragraph [ref=e741]: © 2026 Square Robot. All rights reserved.
        - generic [ref=e743]:
          - paragraph [ref=e744]:
            - text: Designed and Developed by
            - link "Centric" [ref=e745] [cursor=pointer]:
              - /url: https://www.centricdxb.com/
          - generic [ref=e746]: "|"
          - link "Privacy Policy" [ref=e747] [cursor=pointer]:
            - /url: /privacy-policy
```

# Test source

```ts
  184 | 
  185 | });
  186 | 
  187 | // ─── Footer ───────────────────────────────────────────────────────────────────
  188 | 
  189 | test.describe('Footer', () => {
  190 | 
  191 |   test('TC-016: Footer displays contact info and working links', async ({ page }) => {
  192 |     // Navigate to homepage
  193 |     await page.goto(BASE_URL);
  194 | 
  195 |     // Scroll to footer
  196 |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  197 | 
  198 |     const footer = page.locator('footer');
  199 | 
  200 |     // Verify office address
  201 |     await expect(footer.getByText(/40 Washington St/i)).toBeVisible();
  202 | 
  203 |     // Verify phone number — site displays as +1 617-274-8389
  204 |     await expect(footer.getByText(/617.274.8389/)).toBeVisible();
  205 | 
  206 |     // Verify email address
  207 |     await expect(footer.getByText(/info@squarerobot\.com/i)).toBeVisible();
  208 | 
  209 |     // Verify Privacy Policy link exists
  210 |     await expect(footer.getByRole('link', { name: /privacy policy/i })).toBeVisible();
  211 | 
  212 |     // Verify LinkedIn social link is present
  213 |     await expect(footer.getByRole('link', { name: /linkedin/i })).toBeVisible();
  214 | 
  215 |     // Verify YouTube social link is present
  216 |     await expect(footer.getByRole('link', { name: /youtube/i })).toBeVisible();
  217 |   });
  218 | 
  219 |   test('TC-016b: Privacy Policy page loads real content', async ({ page }) => {
  220 |     // Navigate directly to privacy policy (link opens same-tab)
  221 |     await page.goto(`${BASE_URL}/privacy-policy`);
  222 |     await page.waitForLoadState('domcontentloaded');
  223 | 
  224 |     // Verify it is not a 404 and has real legal content
  225 |     await expect(page.locator('body')).not.toContainText(/404|not found/i);
  226 |     await expect(page.locator('h1, h2').first()).toBeVisible();
  227 |   });
  228 | 
  229 | });
  230 | 
  231 | // ─── Responsive Layout ────────────────────────────────────────────────────────
  232 | 
  233 | test.describe('Responsive Layout', () => {
  234 | 
  235 |   test('TC-021: Mobile (375px) — hamburger menu opens and closes', async ({ browser }) => {
  236 |     // Create mobile context
  237 |     const context = await browser.newContext({
  238 |       viewport: { width: 375, height: 812 },
  239 |     });
  240 |     const page = await context.newPage();
  241 | 
  242 |     // Navigate to homepage
  243 |     await page.goto(BASE_URL);
  244 | 
  245 |     // Hamburger button should be visible on mobile
  246 |     const hamburger = page.locator(
  247 |       '[class*="hamburger"], [class*="menu-toggle"], [aria-label*="menu"], button[class*="nav"]'
  248 |     ).first();
  249 |     await expect(hamburger).toBeVisible();
  250 | 
  251 |     // Open hamburger menu
  252 |     await hamburger.click();
  253 | 
  254 |     // Nav links should now be visible
  255 |     await expect(page.getByRole('link', { name: /home/i }).first()).toBeVisible();
  256 | 
  257 |     // Close hamburger menu
  258 |     await hamburger.click();
  259 | 
  260 |     // Mobile nav drawer/container should be collapsed — check the nav wrapper is hidden
  261 |     const mobileNav = page.locator('[class*="collapse"], [class*="mobile-nav"], [class*="nav-menu"]').first();
  262 |     await expect(mobileNav).not.toBeVisible();
  263 | 
  264 |     await context.close();
  265 |   });
  266 | 
  267 |   test('TC-021b: Mobile (375px) — no horizontal scroll on homepage', async ({ browser }) => {
  268 |     // Create mobile context
  269 |     const context = await browser.newContext({
  270 |       viewport: { width: 375, height: 812 },
  271 |     });
  272 |     const page = await context.newPage();
  273 | 
  274 |     // Navigate to homepage
  275 |     await page.goto(BASE_URL);
  276 | 
  277 |     // Scroll through all sections
  278 |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  279 | 
  280 |     // Check for horizontal overflow
  281 |     const hasHorizontalScroll = await page.evaluate(
  282 |       () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  283 |     );
> 284 |     expect(hasHorizontalScroll).toBe(false);
      |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  285 | 
  286 |     await context.close();
  287 |   });
  288 | 
  289 |   test('TC-020: Tablet (768px) — no horizontal scroll and layout adapts', async ({ browser }) => {
  290 |     // Create tablet context
  291 |     const context = await browser.newContext({
  292 |       viewport: { width: 768, height: 1024 },
  293 |     });
  294 |     const page = await context.newPage();
  295 | 
  296 |     // Navigate to homepage
  297 |     await page.goto(BASE_URL);
  298 | 
  299 |     // Verify no horizontal scroll
  300 |     const hasHorizontalScroll = await page.evaluate(
  301 |       () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  302 |     );
  303 |     expect(hasHorizontalScroll).toBe(false);
  304 | 
  305 |     // Verify hero headline still visible
  306 |     await expect(
  307 |       page.getByText('The World Leader in Robotic Tank Inspection').first()
  308 |     ).toBeVisible();
  309 | 
  310 |     await context.close();
  311 |   });
  312 | 
  313 | });
  314 | 
  315 | // ─── Accessibility (Basic) ────────────────────────────────────────────────────
  316 | 
  317 | test.describe('Accessibility Basics', () => {
  318 | 
  319 |   test('TC-022: Page has a non-empty title and one h1', async ({ page }) => {
  320 |     // Navigate to homepage
  321 |     await page.goto(BASE_URL);
  322 | 
  323 |     // Title must not be blank
  324 |     const title = await page.title();
  325 |     expect(title.trim().length).toBeGreaterThan(0);
  326 | 
  327 |     // Exactly one h1 on the page
  328 |     const h1Count = await page.locator('h1').count();
  329 |     expect(h1Count).toBe(1);
  330 |   });
  331 | 
  332 |   test('TC-024: All images have alt attributes', async ({ page }) => {
  333 |     // Navigate to homepage
  334 |     await page.goto(BASE_URL);
  335 | 
  336 |     // Find images without alt attribute
  337 |     const imagesWithoutAlt = await page.locator('img:not([alt])').count();
  338 |     expect(imagesWithoutAlt).toBe(0);
  339 |   });
  340 | 
  341 |   test('TC-023: Keyboard navigation — Tab reaches interactive elements', async ({ page }) => {
  342 |     // Navigate to homepage
  343 |     await page.goto(BASE_URL);
  344 | 
  345 |     // Tab through first 5 interactive elements and verify focus lands on one
  346 |     for (let i = 0; i < 5; i++) {
  347 |       await page.keyboard.press('Tab');
  348 |     }
  349 | 
  350 |     // At least one element should be focused
  351 |     const focusedTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
  352 |     expect(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']).toContain(focusedTag);
  353 |   });
  354 | 
  355 | });
  356 | 
```