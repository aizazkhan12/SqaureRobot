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
            - generic [ref=e172]:
              - heading "236000+" [level=3] [ref=e173]
              - paragraph [ref=e174]: Confined Space Hours Eliminated
          - generic [ref=e176]:
            - img "lottie-animation-container" [ref=e179]:
              - img [ref=e181]
            - generic [ref=e218]:
              - heading "895" [level=3] [ref=e219]
              - paragraph [ref=e220]: Tonnes CO2E Contained
      - generic [ref=e222]:
        - link "About Section Image arrow white" [ref=e224] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e226]
          - img "arrow white" [ref=e228]
        - link [ref=e230] [cursor=pointer]:
          - /url: /about-us
        - link "About Section Image" [ref=e233] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e236]
    - generic [ref=e240]:
      - generic [ref=e241]:
        - generic [ref=e243]:
          - heading "Solutions" [level=4] [ref=e244]
          - heading "Why Leading Operators" [level=3] [ref=e245]
          - heading "Choose Square Robot" [level=2] [ref=e246]
          - paragraph [ref=e247]: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
        - generic:
          - generic:
            - generic:
              - img "lottie-animation-container"
      - generic [ref=e249]:
        - generic [ref=e251]:
          - heading "400+" [level=3] [ref=e253]
          - heading "Tanks Inspected Globally" [level=3] [ref=e255]
        - generic [ref=e257]:
          - heading "17" [level=3] [ref=e259]
          - heading "Countries Served" [level=3] [ref=e261]
        - generic [ref=e263]:
          - heading "236K+" [level=3] [ref=e265]
          - heading "Confined Space Hours Eliminated" [level=3] [ref=e267]
        - generic [ref=e269]:
          - heading "$150M" [level=3] [ref=e271]
          - heading "Reduction in Inspection Downtime" [level=3] [ref=e273]
    - generic [ref=e277]:
      - generic [ref=e280]:
        - heading "Robotic Tank Inspection Platform" [level=4] [ref=e281]
        - heading "The SR-3 Platform in Action" [level=3] [ref=e282]
        - paragraph [ref=e283]: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
        - link "Explore the SR-3 Arrow Right" [ref=e284] [cursor=pointer]:
          - /url: /solutions/sr-3-platform
          - generic [ref=e285]: Explore the SR-3
          - img "Arrow Right" [ref=e286]
      - generic [ref=e291]:
        - img "Robotic Tank Media" [ref=e292]
        - img "Robotic Tank Media" [ref=e293]
      - generic [ref=e295]:
        - generic [ref=e298]:
          - generic [ref=e299]:
            - heading "Patented" [level=3] [ref=e300]
            - heading "Navigation" [level=4] [ref=e301]
          - img "Arrow Right" [ref=e306]
          - link "Expand" [ref=e307] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e308]:
            - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
        - generic [ref=e311]:
          - generic [ref=e312]:
            - heading "Robust Corrosion" [level=3] [ref=e313]
            - heading "Detection" [level=4] [ref=e314]
          - img "Arrow Right" [ref=e320]
          - link "Expand" [ref=e321] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e322]:
            - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
        - generic [ref=e325]:
          - generic [ref=e326]:
            - heading "Certified" [level=3] [ref=e327]
            - heading "Inspections & Reports" [level=4] [ref=e328]
          - img "Arrow Right" [ref=e334]
          - link "Expand" [ref=e335] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e336]:
            - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
    - generic [ref=e341]:
      - generic [ref=e342]:
        - generic [ref=e343]:
          - heading "Solutions" [level=4] [ref=e344]
          - heading "Inspection ROI:" [level=3] [ref=e345]
          - heading "The Square Robot Advantage" [level=2] [ref=e346]
          - paragraph [ref=e347]: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
        - link "See the Commercial Impact Arrow Right" [ref=e348] [cursor=pointer]:
          - /url: /solutions/inspection-services
          - generic [ref=e349]: See the Commercial Impact
          - img "Arrow Right" [ref=e350]
      - generic [ref=e353]:
        - generic [ref=e355]:
          - generic [ref=e356]:
            - heading "Eliminate" [level=2] [ref=e357]
            - heading "Downtime Costs" [level=3] [ref=e358]
            - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
          - button "Toggle details" [ref=e359] [cursor=pointer]
        - generic [ref=e361]:
          - generic [ref=e362]:
            - heading "Reduce" [level=2] [ref=e363]
            - heading "Total Inspection Costs" [level=3] [ref=e364]
            - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
          - button "Toggle details" [ref=e365] [cursor=pointer]
        - generic [ref=e367]:
          - generic [ref=e368]:
            - heading "Protect" [level=2] [ref=e369]
            - heading "Asset Integrity" [level=3] [ref=e370]
            - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
          - button "Toggle details" [ref=e371] [cursor=pointer]
        - generic [ref=e373]:
          - generic [ref=e374]:
            - heading "Improve" [level=2] [ref=e375]
            - heading "Maintenance Planning" [level=3] [ref=e376]
            - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
          - button "Toggle details" [ref=e377] [cursor=pointer]
    - generic [ref=e381]:
      - generic [ref=e384]:
        - heading [level=4]
        - heading "Built for the World's" [level=3] [ref=e385]
        - heading "Most Critical Infrastructure" [level=2] [ref=e386]
        - paragraph [ref=e387]: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
        - link "Explore Industries Arrow Right" [ref=e388] [cursor=pointer]:
          - /url: /industries
          - generic [ref=e389]: Explore Industries
          - img "Arrow Right" [ref=e390]
      - generic [ref=e393]:
        - link "Refining Refining" [ref=e394] [cursor=pointer]:
          - /url: /case-studies?industry=5
          - img "Refining" [ref=e395]
          - heading "Refining" [level=3] [ref=e398]
        - link "Power Generation Power Generation" [ref=e399] [cursor=pointer]:
          - /url: /case-studies?industry=10
          - img "Power Generation" [ref=e400]
          - heading "Power Generation" [level=3] [ref=e403]
        - link "Mining Mining" [ref=e404] [cursor=pointer]:
          - /url: /case-studies?industry=11
          - img "Mining" [ref=e405]
          - heading "Mining" [level=3] [ref=e408]
        - link "Renewables Renewables" [ref=e409] [cursor=pointer]:
          - /url: /case-studies?industry=9
          - img "Renewables" [ref=e410]
          - heading "Renewables" [level=3] [ref=e413]
        - link "Aviation Aviation" [ref=e414] [cursor=pointer]:
          - /url: /case-studies?industry=8
          - img "Aviation" [ref=e415]
          - heading "Aviation" [level=3] [ref=e418]
        - link "Chemical Chemical" [ref=e419] [cursor=pointer]:
          - /url: /case-studies?industry=6
          - img "Chemical" [ref=e420]
          - heading "Chemical" [level=3] [ref=e423]
    - generic [ref=e428]:
      - generic [ref=e430]:
        - generic [ref=e431]:
          - generic [ref=e432]:
            - heading [level=4]
            - heading "Insights & Resources" [level=3] [ref=e433]
            - paragraph [ref=e434]: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
          - link "Explore All Arrow Right" [ref=e435] [cursor=pointer]:
            - /url: /resources/learn/insights
            - generic [ref=e436]: Explore All
            - img "Arrow Right" [ref=e437]
        - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025" [ref=e438] [cursor=pointer]:
          - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
          - img "Square Robot, Inc. Announces New Funding and Collaboration" [ref=e439]
          - generic [ref=e440]:
            - generic [ref=e441]: News
            - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3] [ref=e442]
            - generic [ref=e443]: December 15, 2025
      - generic [ref=e445]:
        - generic [ref=e446]:
          - generic [ref=e447]:
            - img "Arrow Right" [ref=e449]
            - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [ref=e450]
            - generic [ref=e451]:
              - generic [ref=e452]: Videos
              - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3] [ref=e453]
              - link "Watch now" [ref=e454] [cursor=pointer]:
                - /url: https://www.youtube.com/@squarerobotinc/videos
                - img [ref=e456]
                - generic [ref=e459]: Watch now
          - generic [ref=e461]:
            - img "lottie-animation-container" [ref=e464]:
              - img [ref=e466]
            - generic [ref=e480]:
              - generic [ref=e481]: Webinar
              - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4] [ref=e482]
              - generic [ref=e483]: "Date: April 1, 2025"
              - link "View Webinars Arrow Right" [ref=e484] [cursor=pointer]:
                - /url: /resources/learn/webinars
                - generic [ref=e485]: View Webinars
                - img "Arrow Right" [ref=e486]
        - generic [ref=e487]:
          - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog" [ref=e488] [cursor=pointer]:
            - /url: /resources/technical-document/Side-launcher-system
            - generic [ref=e489]:
              - generic [ref=e490]:
                - img "lottie-animation-container" [ref=e493]:
                  - img [ref=e495]
                - generic [ref=e506]: Technical Documents
                - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4] [ref=e507]
              - img "Robot Catalog" [ref=e509]
          - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site" [ref=e510] [cursor=pointer]:
            - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
            - img "3x 32' DIESEL TANKS | MINING SITE" [ref=e511]
            - generic [ref=e512]:
              - generic [ref=e513]: Case Study
              - heading "3X 32' Diesel Tanks | Mining Site" [level=3] [ref=e514]
    - generic [ref=e519]:
      - generic [ref=e522]:
        - generic [ref=e523]:
          - img "lottie-animation-container" [ref=e526]:
            - img [ref=e528]
          - generic [ref=e554]:
            - heading "Tools" [level=4] [ref=e555]
            - heading "See what on-Stream" [level=3] [ref=e556]
            - heading "Inspection could save you" [level=2] [ref=e557]
            - paragraph [ref=e558]: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
          - button "Get Started" [ref=e559] [cursor=pointer]:
            - generic [ref=e560]: Get Started
        - img "lottie-animation-container" [ref=e563]:
          - img [ref=e565]
      - generic [ref=e573]:
        - img "lottie-animation-container" [ref=e576]:
          - img [ref=e578]
        - generic [ref=e589]:
          - heading "FAQs" [level=4] [ref=e590]
          - heading "Everything you need to" [level=3] [ref=e591]
          - heading "know to Get Started" [level=2] [ref=e592]
          - paragraph [ref=e593]: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
        - generic [ref=e594]:
          - heading "Are Square Robot inspections API 653 compliant?" [level=2] [ref=e596]:
            - button "Are Square Robot inspections API 653 compliant?" [ref=e597] [cursor=pointer]:
              - generic [ref=e598]: Are Square Robot inspections API 653 compliant?
              - img [ref=e600]
          - heading "What makes on-stream inspection different from traditional inspection?" [level=2] [ref=e604]:
            - button "What makes on-stream inspection different from traditional inspection?" [ref=e605] [cursor=pointer]:
              - generic [ref=e606]: What makes on-stream inspection different from traditional inspection?
              - img [ref=e608]
          - heading "What types of tanks can the SR-3 inspect?" [level=2] [ref=e612]:
            - button "What types of tanks can the SR-3 inspect?" [ref=e613] [cursor=pointer]:
              - generic [ref=e614]: What types of tanks can the SR-3 inspect?
              - img [ref=e616]
      - generic [ref=e622]:
        - img "lottie-animation-container" [ref=e625]:
          - img [ref=e627]
        - generic [ref=e650]:
          - heading "Careers" [level=4] [ref=e651]
          - heading "Build the Future" [level=3] [ref=e652]
          - heading "of Inspection" [level=2] [ref=e653]
          - paragraph [ref=e654]: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
        - link "Learn More Arrow Right" [ref=e655] [cursor=pointer]:
          - /url: https://squarerobot.centricdxb.com/careers
          - generic [ref=e656]: Learn More
          - img "Arrow Right" [ref=e657]
        - img "lottie-animation-container" [ref=e660]:
          - img [ref=e662]
    - generic [ref=e677]:
      - generic [ref=e680]:
        - heading "Contact Us" [level=4] [ref=e681]
        - heading "Ready to Inspect" [level=3] [ref=e682]
        - heading "Smarter?" [level=2] [ref=e683]
        - paragraph [ref=e684]: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
      - generic [ref=e688]:
        - generic [ref=e689]:
          - generic [ref=e691]:
            - generic [ref=e692]: Full Name
            - textbox "Full Name" [ref=e693]:
              - /placeholder: Enter Full Name
          - generic [ref=e695]:
            - generic [ref=e696]: Email
            - textbox "Email" [ref=e697]:
              - /placeholder: example@domain.com
          - generic [ref=e699]:
            - generic [ref=e700]: Phone
            - generic [ref=e701]:
              - generic: "+1"
              - textbox "Phone" [ref=e702]:
                - /placeholder: Enter 10–13 digit number
          - generic [ref=e704]:
            - generic [ref=e705]: Company
            - textbox "Company" [ref=e706]:
              - /placeholder: Company Name
          - generic [ref=e708]:
            - generic [ref=e709]: Leave us a message
            - textbox "Leave us a message" [ref=e710]:
              - /placeholder: Please type your message here...
          - generic [ref=e712]:
            - generic [ref=e713]: How did you hear about us?
            - combobox "How did you hear about us?" [ref=e714] [cursor=pointer]:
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
          - iframe [ref=e720]:
            - generic [ref=f1e2]:
              - generic [ref=f1e3]:
                - checkbox "I'm not a robot" [ref=f1e7]
                - generic [ref=f1e11]: I'm not a robot
              - generic [ref=f1e15]: reCAPTCHA
        - button "Send Message Arrow Right" [ref=e723] [cursor=pointer]:
          - generic [ref=e724]: Send Message
          - img "Arrow Right" [ref=e725]
  - contentinfo [ref=e735]:
    - generic [ref=e737]:
      - generic [ref=e738]:
        - link [ref=e740] [cursor=pointer]:
          - /url: /
        - generic [ref=e743]:
          - link [ref=e744] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/square-robot-company/
          - link [ref=e746] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
      - generic [ref=e748]:
        - img [ref=e750]
        - generic [ref=e753]:
          - list [ref=e755]:
            - listitem [ref=e756]:
              - link "About Us" [ref=e757] [cursor=pointer]:
                - /url: /about-us
                - heading "About Us" [level=5] [ref=e758]
            - listitem [ref=e759]:
              - link "Company Overview" [ref=e760] [cursor=pointer]:
                - /url: /about-us#robotDesignSection
            - listitem [ref=e761]:
              - link "Our Core Pillars" [ref=e762] [cursor=pointer]:
                - /url: /about-us#corePillarsSection
            - listitem [ref=e763]:
              - link "Milestones" [ref=e764] [cursor=pointer]:
                - /url: /about-us#ourJourneySection
            - listitem [ref=e765]:
              - link "Achievements" [ref=e766] [cursor=pointer]:
                - /url: /about-us#aboutCertificationSection
            - listitem [ref=e767]:
              - link "Leadership Team" [ref=e768] [cursor=pointer]:
                - /url: /about-us#meetTheTeamSection
            - listitem [ref=e769]:
              - link "Global Operations" [ref=e770] [cursor=pointer]:
                - /url: /about-us#responsibleOperationsSection
            - listitem [ref=e771]:
              - link "Office Locations" [ref=e772] [cursor=pointer]:
                - /url: /about-us#worldwideSection
          - list [ref=e774]:
            - listitem [ref=e775]:
              - link "Solutions" [ref=e776] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Solutions" [level=5] [ref=e777]
            - listitem [ref=e778]:
              - link "SR-3 Platform" [ref=e779] [cursor=pointer]:
                - /url: /solutions/sr-3-platform
            - listitem [ref=e780]:
              - link "Inspection Services" [ref=e781] [cursor=pointer]:
                - /url: /solutions/inspection-services
          - list [ref=e783]:
            - listitem [ref=e784]:
              - link "Industries" [ref=e785] [cursor=pointer]:
                - /url: /industries
                - heading "Industries" [level=5] [ref=e786]
            - listitem [ref=e787]:
              - link "Refining" [ref=e788] [cursor=pointer]:
                - /url: /industries#industryCard5
            - listitem [ref=e789]:
              - link "Chemical" [ref=e790] [cursor=pointer]:
                - /url: /industries#industryCard6
            - listitem [ref=e791]:
              - link "Midstream" [ref=e792] [cursor=pointer]:
                - /url: /industries#industryCard7
            - listitem [ref=e793]:
              - link "Aviation" [ref=e794] [cursor=pointer]:
                - /url: /industries#industryCard8
            - listitem [ref=e795]:
              - link "Renewables" [ref=e796] [cursor=pointer]:
                - /url: /industries#industryCard9
            - listitem [ref=e797]:
              - link "Power Generation" [ref=e798] [cursor=pointer]:
                - /url: /industries#industryCard10
            - listitem [ref=e799]:
              - link "Mining" [ref=e800] [cursor=pointer]:
                - /url: /industries#industryCard11
            - listitem:
              - link:
                - /url: ""
          - list [ref=e802]:
            - listitem [ref=e803]:
              - link "Resources" [ref=e804] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Resources" [level=5] [ref=e805]
            - listitem [ref=e806]:
              - link "News" [ref=e807] [cursor=pointer]:
                - /url: /resources/learn/news
            - listitem [ref=e808]:
              - link "Insights" [ref=e809] [cursor=pointer]:
                - /url: /resources/learn/insights
            - listitem [ref=e810]:
              - link "Webinars" [ref=e811] [cursor=pointer]:
                - /url: /resources/learn/webinars
            - listitem:
              - link:
                - /url: ""
            - listitem [ref=e812]:
              - link "Case Studies" [ref=e813] [cursor=pointer]:
                - /url: /resources/evaluate/case-studies
            - listitem [ref=e814]:
              - link "Technical Documents" [ref=e815] [cursor=pointer]:
                - /url: /resources/evaluate/technical-documents
            - listitem [ref=e816]:
              - link "Certifications" [ref=e817] [cursor=pointer]:
                - /url: /resources/evaluate/patents-and-certs
            - listitem:
              - link:
                - /url: ""
          - list [ref=e819]:
            - listitem [ref=e820]:
              - link "Get Started" [ref=e821] [cursor=pointer]:
                - /url: /get-started
                - heading "Get Started" [level=5] [ref=e822]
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
          - list [ref=e824]:
            - listitem [ref=e825]:
              - link "Careers" [ref=e826] [cursor=pointer]:
                - /url: /careers
                - heading "Careers" [level=5] [ref=e827]
          - list [ref=e829]:
            - listitem [ref=e830]:
              - link "Contact" [ref=e831] [cursor=pointer]:
                - /url: /contact-us
                - heading "Contact" [level=5] [ref=e832]
            - listitem [ref=e833]:
              - link "40 Washington St, Suite 2000. Westborough, MA 01581" [ref=e834] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e836]: 40 Washington St, Suite 2000. Westborough, MA 01581
            - listitem [ref=e837]:
              - link "+16172748389" [ref=e838] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e840]: "+16172748389"
            - listitem [ref=e841]:
              - link "info@squarerobot.com" [ref=e842] [cursor=pointer]:
                - /url: mailto:info@squarerobot.com
                - generic [ref=e844]: info@squarerobot.com
        - img "Separator" [ref=e846]
      - generic [ref=e847]:
        - paragraph [ref=e849]: © 2026 Square Robot. All rights reserved.
        - generic [ref=e851]:
          - paragraph [ref=e852]:
            - text: Designed and Developed by
            - link "Centric" [ref=e853] [cursor=pointer]:
              - /url: https://www.centricdxb.com/
          - generic [ref=e854]: "|"
          - link "Privacy Policy" [ref=e855] [cursor=pointer]:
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