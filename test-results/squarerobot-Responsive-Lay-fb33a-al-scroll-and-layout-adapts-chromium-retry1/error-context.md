# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: squarerobot.spec.ts >> Responsive Layout >> TC-020: Tablet (768px) — no horizontal scroll and layout adapts
- Location: tests\squarerobot.spec.ts:289:7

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
            - generic [ref=e132]:
              - heading "400+" [level=3] [ref=e133]
              - paragraph [ref=e134]: Tanks Inspected
          - generic [ref=e136]:
            - img "lottie-animation-container" [ref=e139]:
              - img [ref=e141]
            - generic [ref=e149]:
              - heading "$170M" [level=3] [ref=e150]
              - paragraph [ref=e151]: Cost Saved
          - generic [ref=e153]:
            - img "lottie-animation-container" [ref=e156]:
              - img [ref=e158]
            - generic [ref=e169]:
              - heading "236000+" [level=3] [ref=e170]
              - paragraph [ref=e171]: Confined Space Hours Eliminated
          - generic [ref=e173]:
            - img "lottie-animation-container" [ref=e176]:
              - img [ref=e178]
            - generic [ref=e185]:
              - heading "895" [level=3] [ref=e186]
              - paragraph [ref=e187]: Tonnes CO2E Contained
      - generic [ref=e189]:
        - link "About Section Image arrow white" [ref=e191] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e193]
          - img "arrow white" [ref=e195]
        - link [ref=e197] [cursor=pointer]:
          - /url: /about-us
        - link "About Section Image" [ref=e200] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e203]
    - generic [ref=e207]:
      - generic [ref=e208]:
        - generic [ref=e210]:
          - heading "Solutions" [level=4] [ref=e211]
          - heading "Why Leading Operators" [level=3] [ref=e212]
          - heading "Choose Square Robot" [level=2] [ref=e213]
          - paragraph [ref=e214]: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
        - img "lottie-animation-container" [ref=e218]:
          - img [ref=e220]
      - generic [ref=e226]:
        - generic [ref=e228]:
          - heading "400+" [level=3] [ref=e230]
          - heading "Tanks Inspected Globally" [level=3] [ref=e232]
        - generic [ref=e234]:
          - heading "17" [level=3] [ref=e236]
          - heading "Countries Served" [level=3] [ref=e238]
        - generic [ref=e240]:
          - heading "236K+" [level=3] [ref=e242]
          - heading "Confined Space Hours Eliminated" [level=3] [ref=e244]
        - generic [ref=e246]:
          - heading "$150M" [level=3] [ref=e248]
          - heading "Reduction in Inspection Downtime" [level=3] [ref=e250]
    - generic [ref=e254]:
      - generic [ref=e257]:
        - heading "Robotic Tank Inspection Platform" [level=4] [ref=e258]
        - heading "The SR-3 Platform in Action" [level=3] [ref=e259]
        - paragraph [ref=e260]: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
        - link "Explore the SR-3 Arrow Right" [ref=e261] [cursor=pointer]:
          - /url: /solutions/sr-3-platform
          - generic [ref=e262]: Explore the SR-3
          - img "Arrow Right" [ref=e263]
      - generic [ref=e268]:
        - img "Robotic Tank Media" [ref=e269]
        - img "Robotic Tank Media" [ref=e270]
      - generic [ref=e272]:
        - generic [ref=e275]:
          - generic [ref=e276]:
            - heading "Patented" [level=3] [ref=e277]
            - heading "Navigation" [level=4] [ref=e278]
          - img "Arrow Right" [ref=e283]
          - link "Expand" [ref=e284] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e285]:
            - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
        - generic [ref=e288]:
          - generic [ref=e289]:
            - heading "Robust Corrosion" [level=3] [ref=e290]
            - heading "Detection" [level=4] [ref=e291]
          - img "Arrow Right" [ref=e297]
          - link "Expand" [ref=e298] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e299]:
            - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
        - generic [ref=e302]:
          - generic [ref=e303]:
            - heading "Certified" [level=3] [ref=e304]
            - heading "Inspections & Reports" [level=4] [ref=e305]
          - img "Arrow Right" [ref=e311]
          - link "Expand" [ref=e312] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e313]:
            - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
    - generic [ref=e318]:
      - generic [ref=e319]:
        - generic [ref=e320]:
          - heading "Solutions" [level=4] [ref=e321]
          - heading "Inspection ROI:" [level=3] [ref=e322]
          - heading "The Square Robot Advantage" [level=2] [ref=e323]
          - paragraph [ref=e324]: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
        - link "See the Commercial Impact Arrow Right" [ref=e325] [cursor=pointer]:
          - /url: /solutions/inspection-services
          - generic [ref=e326]: See the Commercial Impact
          - img "Arrow Right" [ref=e327]
      - generic [ref=e330]:
        - generic [ref=e332]:
          - generic [ref=e333]:
            - heading "Eliminate" [level=2] [ref=e334]
            - heading "Downtime Costs" [level=3] [ref=e335]
            - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
          - button "Toggle details" [ref=e336] [cursor=pointer]
        - generic [ref=e338]:
          - generic [ref=e339]:
            - heading "Reduce" [level=2] [ref=e340]
            - heading "Total Inspection Costs" [level=3] [ref=e341]
            - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
          - button "Toggle details" [ref=e342] [cursor=pointer]
        - generic [ref=e344]:
          - generic [ref=e345]:
            - heading "Protect" [level=2] [ref=e346]
            - heading "Asset Integrity" [level=3] [ref=e347]
            - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
          - button "Toggle details" [ref=e348] [cursor=pointer]
        - generic [ref=e350]:
          - generic [ref=e351]:
            - heading "Improve" [level=2] [ref=e352]
            - heading "Maintenance Planning" [level=3] [ref=e353]
            - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
          - button "Toggle details" [ref=e354] [cursor=pointer]
    - generic [ref=e358]:
      - generic [ref=e361]:
        - heading [level=4]
        - heading "Built for the World's" [level=3] [ref=e362]
        - heading "Most Critical Infrastructure" [level=2] [ref=e363]
        - paragraph [ref=e364]: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
        - link "Explore Industries Arrow Right" [ref=e365] [cursor=pointer]:
          - /url: /industries
          - generic [ref=e366]: Explore Industries
          - img "Arrow Right" [ref=e367]
      - generic [ref=e370]:
        - link "Refining Refining" [ref=e371] [cursor=pointer]:
          - /url: /case-studies?industry=5
          - img "Refining" [ref=e372]
          - heading "Refining" [level=3] [ref=e375]
        - link "Power Generation Power Generation" [ref=e376] [cursor=pointer]:
          - /url: /case-studies?industry=10
          - img "Power Generation" [ref=e377]
          - heading "Power Generation" [level=3] [ref=e380]
        - link "Mining Mining" [ref=e381] [cursor=pointer]:
          - /url: /case-studies?industry=11
          - img "Mining" [ref=e382]
          - heading "Mining" [level=3] [ref=e385]
        - link "Renewables Renewables" [ref=e386] [cursor=pointer]:
          - /url: /case-studies?industry=9
          - img "Renewables" [ref=e387]
          - heading "Renewables" [level=3] [ref=e390]
        - link "Aviation Aviation" [ref=e391] [cursor=pointer]:
          - /url: /case-studies?industry=8
          - img "Aviation" [ref=e392]
          - heading "Aviation" [level=3] [ref=e395]
        - link "Chemical Chemical" [ref=e396] [cursor=pointer]:
          - /url: /case-studies?industry=6
          - img "Chemical" [ref=e397]
          - heading "Chemical" [level=3] [ref=e400]
    - generic [ref=e405]:
      - generic [ref=e407]:
        - generic [ref=e408]:
          - generic [ref=e409]:
            - heading [level=4]
            - heading "Insights & Resources" [level=3] [ref=e410]
            - paragraph [ref=e411]: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
          - link "Explore All Arrow Right" [ref=e412] [cursor=pointer]:
            - /url: /resources/learn/insights
            - generic [ref=e413]: Explore All
            - img "Arrow Right" [ref=e414]
        - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025" [ref=e415] [cursor=pointer]:
          - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
          - img "Square Robot, Inc. Announces New Funding and Collaboration" [ref=e416]
          - generic [ref=e417]:
            - generic [ref=e418]: News
            - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3] [ref=e419]
            - generic [ref=e420]: December 15, 2025
      - generic [ref=e422]:
        - generic [ref=e423]:
          - generic [ref=e424]:
            - img "Arrow Right" [ref=e426]
            - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [ref=e427]
            - generic [ref=e428]:
              - generic [ref=e429]: Videos
              - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3] [ref=e430]
              - link "Watch now" [ref=e431] [cursor=pointer]:
                - /url: https://www.youtube.com/@squarerobotinc/videos
                - img [ref=e433]
                - generic [ref=e436]: Watch now
          - generic [ref=e438]:
            - img "lottie-animation-container" [ref=e441]:
              - img [ref=e443]
            - generic [ref=e457]:
              - generic [ref=e458]: Webinar
              - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4] [ref=e459]
              - generic [ref=e460]: "Date: April 1, 2025"
              - link "View Webinars Arrow Right" [ref=e461] [cursor=pointer]:
                - /url: /resources/learn/webinars
                - generic [ref=e462]: View Webinars
                - img "Arrow Right" [ref=e463]
        - generic [ref=e464]:
          - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog" [ref=e465] [cursor=pointer]:
            - /url: /resources/technical-document/Side-launcher-system
            - generic [ref=e466]:
              - generic [ref=e467]:
                - img "lottie-animation-container" [ref=e470]:
                  - img [ref=e472]
                - generic [ref=e480]: Technical Documents
                - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4] [ref=e481]
              - img "Robot Catalog" [ref=e483]
          - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site" [ref=e484] [cursor=pointer]:
            - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
            - img "3x 32' DIESEL TANKS | MINING SITE" [ref=e485]
            - generic [ref=e486]:
              - generic [ref=e487]: Case Study
              - heading "3X 32' Diesel Tanks | Mining Site" [level=3] [ref=e488]
    - generic [ref=e493]:
      - generic [ref=e496]:
        - generic [ref=e497]:
          - img "lottie-animation-container" [ref=e500]:
            - img [ref=e502]
          - generic [ref=e522]:
            - heading "Tools" [level=4] [ref=e523]
            - heading "See what on-Stream" [level=3] [ref=e524]
            - heading "Inspection could save you" [level=2] [ref=e525]
            - paragraph [ref=e526]: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
          - button "Get Started" [ref=e527] [cursor=pointer]:
            - generic [ref=e528]: Get Started
        - img "lottie-animation-container" [ref=e531]:
          - img [ref=e533]
      - generic [ref=e541]:
        - img "lottie-animation-container" [ref=e544]:
          - img [ref=e546]
        - generic [ref=e557]:
          - heading "FAQs" [level=4] [ref=e558]
          - heading "Everything you need to" [level=3] [ref=e559]
          - heading "know to Get Started" [level=2] [ref=e560]
          - paragraph [ref=e561]: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
        - generic [ref=e562]:
          - heading "Are Square Robot inspections API 653 compliant?" [level=2] [ref=e564]:
            - button "Are Square Robot inspections API 653 compliant?" [ref=e565] [cursor=pointer]:
              - generic [ref=e566]: Are Square Robot inspections API 653 compliant?
              - img [ref=e568]
          - heading "What makes on-stream inspection different from traditional inspection?" [level=2] [ref=e572]:
            - button "What makes on-stream inspection different from traditional inspection?" [ref=e573] [cursor=pointer]:
              - generic [ref=e574]: What makes on-stream inspection different from traditional inspection?
              - img [ref=e576]
          - heading "What types of tanks can the SR-3 inspect?" [level=2] [ref=e580]:
            - button "What types of tanks can the SR-3 inspect?" [ref=e581] [cursor=pointer]:
              - generic [ref=e582]: What types of tanks can the SR-3 inspect?
              - img [ref=e584]
      - generic [ref=e590]:
        - img "lottie-animation-container" [ref=e593]:
          - img [ref=e595]
        - generic [ref=e606]:
          - heading "Careers" [level=4] [ref=e607]
          - heading "Build the Future" [level=3] [ref=e608]
          - heading "of Inspection" [level=2] [ref=e609]
          - paragraph [ref=e610]: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
        - link "Learn More Arrow Right" [ref=e611] [cursor=pointer]:
          - /url: https://squarerobot.centricdxb.com/careers
          - generic [ref=e612]: Learn More
          - img "Arrow Right" [ref=e613]
        - img "lottie-animation-container" [ref=e616]:
          - img [ref=e618]
    - generic [ref=e633]:
      - generic [ref=e636]:
        - heading "Contact Us" [level=4] [ref=e637]
        - heading "Ready to Inspect" [level=3] [ref=e638]
        - heading "Smarter?" [level=2] [ref=e639]
        - paragraph [ref=e640]: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
      - generic [ref=e644]:
        - generic [ref=e645]:
          - generic [ref=e647]:
            - generic [ref=e648]: Full Name
            - textbox "Full Name" [ref=e649]:
              - /placeholder: Enter Full Name
          - generic [ref=e651]:
            - generic [ref=e652]: Email
            - textbox "Email" [ref=e653]:
              - /placeholder: example@domain.com
          - generic [ref=e655]:
            - generic [ref=e656]: Phone
            - generic [ref=e657]:
              - generic: "+1"
              - textbox "Phone" [ref=e658]:
                - /placeholder: Enter 10–13 digit number
          - generic [ref=e660]:
            - generic [ref=e661]: Company
            - textbox "Company" [ref=e662]:
              - /placeholder: Company Name
          - generic [ref=e664]:
            - generic [ref=e665]: Leave us a message
            - textbox "Leave us a message" [ref=e666]:
              - /placeholder: Please type your message here...
          - generic [ref=e668]:
            - generic [ref=e669]: How did you hear about us?
            - combobox "How did you hear about us?" [ref=e670] [cursor=pointer]:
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
          - iframe [ref=e676]:
            - generic [ref=f1e2]:
              - generic [ref=f1e3]:
                - checkbox "I'm not a robot" [ref=f1e7]
                - generic [ref=f1e11]: I'm not a robot
              - generic [ref=f1e15]: reCAPTCHA
        - button "Send Message Arrow Right" [ref=e679] [cursor=pointer]:
          - generic [ref=e680]: Send Message
          - img "Arrow Right" [ref=e681]
  - contentinfo [ref=e691]:
    - generic [ref=e693]:
      - generic [ref=e694]:
        - link [ref=e696] [cursor=pointer]:
          - /url: /
        - generic [ref=e699]:
          - link [ref=e700] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/square-robot-company/
          - link [ref=e702] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
      - generic [ref=e704]:
        - img [ref=e706]
        - generic [ref=e709]:
          - list [ref=e711]:
            - listitem [ref=e712]:
              - link "About Us" [ref=e713] [cursor=pointer]:
                - /url: /about-us
                - heading "About Us" [level=5] [ref=e714]
            - listitem [ref=e715]:
              - link "Company Overview" [ref=e716] [cursor=pointer]:
                - /url: /about-us#robotDesignSection
            - listitem [ref=e717]:
              - link "Our Core Pillars" [ref=e718] [cursor=pointer]:
                - /url: /about-us#corePillarsSection
            - listitem [ref=e719]:
              - link "Milestones" [ref=e720] [cursor=pointer]:
                - /url: /about-us#ourJourneySection
            - listitem [ref=e721]:
              - link "Achievements" [ref=e722] [cursor=pointer]:
                - /url: /about-us#aboutCertificationSection
            - listitem [ref=e723]:
              - link "Leadership Team" [ref=e724] [cursor=pointer]:
                - /url: /about-us#meetTheTeamSection
            - listitem [ref=e725]:
              - link "Global Operations" [ref=e726] [cursor=pointer]:
                - /url: /about-us#responsibleOperationsSection
            - listitem [ref=e727]:
              - link "Office Locations" [ref=e728] [cursor=pointer]:
                - /url: /about-us#worldwideSection
          - list [ref=e730]:
            - listitem [ref=e731]:
              - link "Solutions" [ref=e732] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Solutions" [level=5] [ref=e733]
            - listitem [ref=e734]:
              - link "SR-3 Platform" [ref=e735] [cursor=pointer]:
                - /url: /solutions/sr-3-platform
            - listitem [ref=e736]:
              - link "Inspection Services" [ref=e737] [cursor=pointer]:
                - /url: /solutions/inspection-services
          - list [ref=e739]:
            - listitem [ref=e740]:
              - link "Industries" [ref=e741] [cursor=pointer]:
                - /url: /industries
                - heading "Industries" [level=5] [ref=e742]
            - listitem [ref=e743]:
              - link "Refining" [ref=e744] [cursor=pointer]:
                - /url: /industries#industryCard5
            - listitem [ref=e745]:
              - link "Chemical" [ref=e746] [cursor=pointer]:
                - /url: /industries#industryCard6
            - listitem [ref=e747]:
              - link "Midstream" [ref=e748] [cursor=pointer]:
                - /url: /industries#industryCard7
            - listitem [ref=e749]:
              - link "Aviation" [ref=e750] [cursor=pointer]:
                - /url: /industries#industryCard8
            - listitem [ref=e751]:
              - link "Renewables" [ref=e752] [cursor=pointer]:
                - /url: /industries#industryCard9
            - listitem [ref=e753]:
              - link "Power Generation" [ref=e754] [cursor=pointer]:
                - /url: /industries#industryCard10
            - listitem [ref=e755]:
              - link "Mining" [ref=e756] [cursor=pointer]:
                - /url: /industries#industryCard11
            - listitem:
              - link:
                - /url: ""
          - list [ref=e758]:
            - listitem [ref=e759]:
              - link "Resources" [ref=e760] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Resources" [level=5] [ref=e761]
            - listitem [ref=e762]:
              - link "News" [ref=e763] [cursor=pointer]:
                - /url: /resources/learn/news
            - listitem [ref=e764]:
              - link "Insights" [ref=e765] [cursor=pointer]:
                - /url: /resources/learn/insights
            - listitem [ref=e766]:
              - link "Webinars" [ref=e767] [cursor=pointer]:
                - /url: /resources/learn/webinars
            - listitem:
              - link:
                - /url: ""
            - listitem [ref=e768]:
              - link "Case Studies" [ref=e769] [cursor=pointer]:
                - /url: /resources/evaluate/case-studies
            - listitem [ref=e770]:
              - link "Technical Documents" [ref=e771] [cursor=pointer]:
                - /url: /resources/evaluate/technical-documents
            - listitem [ref=e772]:
              - link "Certifications" [ref=e773] [cursor=pointer]:
                - /url: /resources/evaluate/patents-and-certs
            - listitem:
              - link:
                - /url: ""
          - list [ref=e775]:
            - listitem [ref=e776]:
              - link "Get Started" [ref=e777] [cursor=pointer]:
                - /url: /get-started
                - heading "Get Started" [level=5] [ref=e778]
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
          - list [ref=e780]:
            - listitem [ref=e781]:
              - link "Careers" [ref=e782] [cursor=pointer]:
                - /url: /careers
                - heading "Careers" [level=5] [ref=e783]
          - list [ref=e785]:
            - listitem [ref=e786]:
              - link "Contact" [ref=e787] [cursor=pointer]:
                - /url: /contact-us
                - heading "Contact" [level=5] [ref=e788]
            - listitem [ref=e789]:
              - link "40 Washington St, Suite 2000. Westborough, MA 01581" [ref=e790] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e792]: 40 Washington St, Suite 2000. Westborough, MA 01581
            - listitem [ref=e793]:
              - link "+16172748389" [ref=e794] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e796]: "+16172748389"
            - listitem [ref=e797]:
              - link "info@squarerobot.com" [ref=e798] [cursor=pointer]:
                - /url: mailto:info@squarerobot.com
                - generic [ref=e800]: info@squarerobot.com
        - img "Separator" [ref=e802]
      - generic [ref=e803]:
        - paragraph [ref=e805]: © 2026 Square Robot. All rights reserved.
        - generic [ref=e807]:
          - paragraph [ref=e808]:
            - text: Designed and Developed by
            - link "Centric" [ref=e809] [cursor=pointer]:
              - /url: https://www.centricdxb.com/
          - generic [ref=e810]: "|"
          - link "Privacy Policy" [ref=e811] [cursor=pointer]:
            - /url: /privacy-policy
```

# Test source

```ts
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
  284 |     expect(hasHorizontalScroll).toBe(false);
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
> 303 |     expect(hasHorizontalScroll).toBe(false);
      |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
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