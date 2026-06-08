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
            - generic [ref=e72]:
              - heading "400+" [level=3] [ref=e73]
              - paragraph [ref=e74]: Tanks Inspected
          - generic [ref=e76]:
            - img "lottie-animation-container" [ref=e79]:
              - img [ref=e81]
            - generic [ref=e89]:
              - heading "$170M" [level=3] [ref=e90]
              - paragraph [ref=e91]: Cost Saved
          - generic [ref=e93]:
            - img "lottie-animation-container" [ref=e96]:
              - img [ref=e98]
            - generic [ref=e106]:
              - heading "236000+" [level=3] [ref=e107]
              - paragraph [ref=e108]: Confined Space Hours Eliminated
          - generic [ref=e110]:
            - img "lottie-animation-container" [ref=e113]:
              - img [ref=e115]
            - generic [ref=e152]:
              - heading "895" [level=3] [ref=e153]
              - paragraph [ref=e154]: Tonnes CO2E Contained
      - generic [ref=e156]:
        - link "About Section Image arrow white" [ref=e158] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e160]
          - img "arrow white" [ref=e162]
        - link [ref=e164] [cursor=pointer]:
          - /url: /about-us
        - link "About Section Image" [ref=e167] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e170]
    - generic [ref=e174]:
      - generic [ref=e175]:
        - generic [ref=e177]:
          - heading "Solutions" [level=4] [ref=e178]
          - heading "Why Leading Operators" [level=3] [ref=e179]
          - heading "Choose Square Robot" [level=2] [ref=e180]
          - paragraph [ref=e181]: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
        - generic:
          - generic:
            - generic:
              - img "lottie-animation-container"
      - generic [ref=e183]:
        - generic [ref=e185]:
          - heading "400+" [level=3] [ref=e187]
          - heading "Tanks Inspected Globally" [level=3] [ref=e189]
        - generic [ref=e191]:
          - heading "17" [level=3] [ref=e193]
          - heading "Countries Served" [level=3] [ref=e195]
        - generic [ref=e197]:
          - heading "236K+" [level=3] [ref=e199]
          - heading "Confined Space Hours Eliminated" [level=3] [ref=e201]
        - generic [ref=e203]:
          - heading "$150M" [level=3] [ref=e205]
          - heading "Reduction in Inspection Downtime" [level=3] [ref=e207]
    - generic [ref=e211]:
      - generic [ref=e214]:
        - heading "Robotic Tank Inspection Platform" [level=4] [ref=e215]
        - heading "The SR-3 Platform in Action" [level=3] [ref=e216]
        - paragraph [ref=e217]: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
        - link "Explore the SR-3 Arrow Right" [ref=e218] [cursor=pointer]:
          - /url: /solutions/sr-3-platform
          - generic [ref=e219]: Explore the SR-3
          - img "Arrow Right" [ref=e220]
      - generic [ref=e225]:
        - img "Robotic Tank Media" [ref=e226]
        - img "Robotic Tank Media" [ref=e227]
      - generic [ref=e229]:
        - generic [ref=e232]:
          - generic [ref=e233]:
            - heading "Patented" [level=3] [ref=e234]
            - heading "Navigation" [level=4] [ref=e235]
          - img "Arrow Right" [ref=e240]
          - link "Expand" [ref=e241] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e242]:
            - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
        - generic [ref=e245]:
          - generic [ref=e246]:
            - heading "Robust Corrosion" [level=3] [ref=e247]
            - heading "Detection" [level=4] [ref=e248]
          - img "Arrow Right" [ref=e254]
          - link "Expand" [ref=e255] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e256]:
            - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
        - generic [ref=e259]:
          - generic [ref=e260]:
            - heading "Certified" [level=3] [ref=e261]
            - heading "Inspections & Reports" [level=4] [ref=e262]
          - img "Arrow Right" [ref=e268]
          - link "Expand" [ref=e269] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e270]:
            - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
    - generic [ref=e275]:
      - generic [ref=e276]:
        - generic [ref=e277]:
          - heading "Solutions" [level=4] [ref=e278]
          - heading "Inspection ROI:" [level=3] [ref=e279]
          - heading "The Square Robot Advantage" [level=2] [ref=e280]
          - paragraph [ref=e281]: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
        - link "See the Commercial Impact Arrow Right" [ref=e282] [cursor=pointer]:
          - /url: /solutions/inspection-services
          - generic [ref=e283]: See the Commercial Impact
          - img "Arrow Right" [ref=e284]
      - generic [ref=e287]:
        - generic [ref=e289]:
          - generic [ref=e290]:
            - heading "Eliminate" [level=2] [ref=e291]
            - heading "Downtime Costs" [level=3] [ref=e292]
            - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
          - button "Toggle details" [ref=e293] [cursor=pointer]
        - generic [ref=e295]:
          - generic [ref=e296]:
            - heading "Reduce" [level=2] [ref=e297]
            - heading "Total Inspection Costs" [level=3] [ref=e298]
            - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
          - button "Toggle details" [ref=e299] [cursor=pointer]
        - generic [ref=e301]:
          - generic [ref=e302]:
            - heading "Protect" [level=2] [ref=e303]
            - heading "Asset Integrity" [level=3] [ref=e304]
            - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
          - button "Toggle details" [ref=e305] [cursor=pointer]
        - generic [ref=e307]:
          - generic [ref=e308]:
            - heading "Improve" [level=2] [ref=e309]
            - heading "Maintenance Planning" [level=3] [ref=e310]
            - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
          - button "Toggle details" [ref=e311] [cursor=pointer]
    - generic [ref=e315]:
      - generic [ref=e318]:
        - heading [level=4]
        - heading "Built for the World's" [level=3] [ref=e319]
        - heading "Most Critical Infrastructure" [level=2] [ref=e320]
        - paragraph [ref=e321]: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
        - link "Explore Industries Arrow Right" [ref=e322] [cursor=pointer]:
          - /url: /industries
          - generic [ref=e323]: Explore Industries
          - img "Arrow Right" [ref=e324]
      - generic [ref=e327]:
        - link "Refining Refining" [ref=e328] [cursor=pointer]:
          - /url: /case-studies?industry=5
          - img "Refining" [ref=e329]
          - heading "Refining" [level=3] [ref=e332]
        - link "Power Generation Power Generation" [ref=e333] [cursor=pointer]:
          - /url: /case-studies?industry=10
          - img "Power Generation" [ref=e334]
          - heading "Power Generation" [level=3] [ref=e337]
        - link "Mining Mining" [ref=e338] [cursor=pointer]:
          - /url: /case-studies?industry=11
          - img "Mining" [ref=e339]
          - heading "Mining" [level=3] [ref=e342]
        - link "Renewables Renewables" [ref=e343] [cursor=pointer]:
          - /url: /case-studies?industry=9
          - img "Renewables" [ref=e344]
          - heading "Renewables" [level=3] [ref=e347]
        - link "Aviation Aviation" [ref=e348] [cursor=pointer]:
          - /url: /case-studies?industry=8
          - img "Aviation" [ref=e349]
          - heading "Aviation" [level=3] [ref=e352]
        - link "Chemical Chemical" [ref=e353] [cursor=pointer]:
          - /url: /case-studies?industry=6
          - img "Chemical" [ref=e354]
          - heading "Chemical" [level=3] [ref=e357]
    - generic [ref=e362]:
      - generic [ref=e364]:
        - generic [ref=e365]:
          - generic [ref=e366]:
            - heading [level=4]
            - heading "Insights & Resources" [level=3] [ref=e367]
            - paragraph [ref=e368]: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
          - link "Explore All Arrow Right" [ref=e369] [cursor=pointer]:
            - /url: /resources/learn/insights
            - generic [ref=e370]: Explore All
            - img "Arrow Right" [ref=e371]
        - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025" [ref=e372] [cursor=pointer]:
          - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
          - img "Square Robot, Inc. Announces New Funding and Collaboration" [ref=e373]
          - generic [ref=e374]:
            - generic [ref=e375]: News
            - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3] [ref=e376]
            - generic [ref=e377]: December 15, 2025
      - generic [ref=e379]:
        - generic [ref=e380]:
          - generic [ref=e381]:
            - img "Arrow Right" [ref=e383]
            - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [ref=e384]
            - generic [ref=e385]:
              - generic [ref=e386]: Videos
              - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3] [ref=e387]
              - link "Watch now" [ref=e388] [cursor=pointer]:
                - /url: https://www.youtube.com/@squarerobotinc/videos
                - img [ref=e390]
                - generic [ref=e393]: Watch now
          - generic [ref=e395]:
            - img "lottie-animation-container" [ref=e398]:
              - img [ref=e400]
            - generic [ref=e414]:
              - generic [ref=e415]: Webinar
              - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4] [ref=e416]
              - generic [ref=e417]: "Date: April 1, 2025"
              - link "View Webinars Arrow Right" [ref=e418] [cursor=pointer]:
                - /url: /resources/learn/webinars
                - generic [ref=e419]: View Webinars
                - img "Arrow Right" [ref=e420]
        - generic [ref=e421]:
          - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog" [ref=e422] [cursor=pointer]:
            - /url: /resources/technical-document/Side-launcher-system
            - generic [ref=e423]:
              - generic [ref=e424]:
                - img "lottie-animation-container" [ref=e427]:
                  - img [ref=e429]
                - generic [ref=e440]: Technical Documents
                - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4] [ref=e441]
              - img "Robot Catalog" [ref=e443]
          - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site" [ref=e444] [cursor=pointer]:
            - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
            - img "3x 32' DIESEL TANKS | MINING SITE" [ref=e445]
            - generic [ref=e446]:
              - generic [ref=e447]: Case Study
              - heading "3X 32' Diesel Tanks | Mining Site" [level=3] [ref=e448]
    - generic [ref=e453]:
      - generic [ref=e456]:
        - generic [ref=e457]:
          - img "lottie-animation-container" [ref=e460]:
            - img [ref=e462]
          - generic [ref=e488]:
            - heading "Tools" [level=4] [ref=e489]
            - heading "See what on-Stream" [level=3] [ref=e490]
            - heading "Inspection could save you" [level=2] [ref=e491]
            - paragraph [ref=e492]: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
          - button "Get Started" [ref=e493] [cursor=pointer]:
            - generic [ref=e494]: Get Started
        - img "lottie-animation-container" [ref=e497]:
          - img [ref=e499]
      - generic [ref=e507]:
        - img "lottie-animation-container" [ref=e510]:
          - img [ref=e512]
        - generic [ref=e520]:
          - heading "FAQs" [level=4] [ref=e521]
          - heading "Everything you need to" [level=3] [ref=e522]
          - heading "know to Get Started" [level=2] [ref=e523]
          - paragraph [ref=e524]: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
        - generic [ref=e525]:
          - heading "Are Square Robot inspections API 653 compliant?" [level=2] [ref=e527]:
            - button "Are Square Robot inspections API 653 compliant?" [ref=e528] [cursor=pointer]:
              - generic [ref=e529]: Are Square Robot inspections API 653 compliant?
              - img [ref=e531]
          - heading "What makes on-stream inspection different from traditional inspection?" [level=2] [ref=e535]:
            - button "What makes on-stream inspection different from traditional inspection?" [ref=e536] [cursor=pointer]:
              - generic [ref=e537]: What makes on-stream inspection different from traditional inspection?
              - img [ref=e539]
          - heading "What types of tanks can the SR-3 inspect?" [level=2] [ref=e543]:
            - button "What types of tanks can the SR-3 inspect?" [ref=e544] [cursor=pointer]:
              - generic [ref=e545]: What types of tanks can the SR-3 inspect?
              - img [ref=e547]
      - generic [ref=e553]:
        - img "lottie-animation-container" [ref=e556]:
          - img [ref=e558]
        - generic [ref=e581]:
          - heading "Careers" [level=4] [ref=e582]
          - heading "Build the Future" [level=3] [ref=e583]
          - heading "of Inspection" [level=2] [ref=e584]
          - paragraph [ref=e585]: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
        - link "Learn More Arrow Right" [ref=e586] [cursor=pointer]:
          - /url: https://squarerobot.centricdxb.com/careers
          - generic [ref=e587]: Learn More
          - img "Arrow Right" [ref=e588]
        - img "lottie-animation-container" [ref=e591]:
          - img [ref=e593]
    - generic [ref=e608]:
      - generic [ref=e611]:
        - heading "Contact Us" [level=4] [ref=e612]
        - heading "Ready to Inspect" [level=3] [ref=e613]
        - heading "Smarter?" [level=2] [ref=e614]
        - paragraph [ref=e615]: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
      - generic [ref=e619]:
        - generic [ref=e620]:
          - generic [ref=e622]:
            - generic [ref=e623]: Full Name
            - textbox "Full Name" [ref=e624]:
              - /placeholder: Enter Full Name
          - generic [ref=e626]:
            - generic [ref=e627]: Email
            - textbox "Email" [ref=e628]:
              - /placeholder: example@domain.com
          - generic [ref=e630]:
            - generic [ref=e631]: Phone
            - generic [ref=e632]:
              - generic: "+1"
              - textbox "Phone" [ref=e633]:
                - /placeholder: Enter 10–13 digit number
          - generic [ref=e635]:
            - generic [ref=e636]: Company
            - textbox "Company" [ref=e637]:
              - /placeholder: Company Name
          - generic [ref=e639]:
            - generic [ref=e640]: Leave us a message
            - textbox "Leave us a message" [ref=e641]:
              - /placeholder: Please type your message here...
          - generic [ref=e643]:
            - generic [ref=e644]: How did you hear about us?
            - combobox "How did you hear about us?" [ref=e645] [cursor=pointer]:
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
          - iframe [ref=e651]:
            - generic [ref=f1e2]:
              - generic [ref=f1e3]:
                - checkbox "I'm not a robot" [ref=f1e7]
                - generic [ref=f1e11]: I'm not a robot
              - generic [ref=f1e15]: reCAPTCHA
        - button "Send Message Arrow Right" [ref=e654] [cursor=pointer]:
          - generic [ref=e655]: Send Message
          - img "Arrow Right" [ref=e656]
  - contentinfo [ref=e666]:
    - generic [ref=e668]:
      - generic [ref=e669]:
        - link [ref=e671] [cursor=pointer]:
          - /url: /
        - generic [ref=e674]:
          - link [ref=e675] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/square-robot-company/
          - link [ref=e677] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
      - generic [ref=e679]:
        - img [ref=e681]
        - generic [ref=e684]:
          - list [ref=e686]:
            - listitem [ref=e687]:
              - link "About Us" [ref=e688] [cursor=pointer]:
                - /url: /about-us
                - heading "About Us" [level=5] [ref=e689]
            - listitem [ref=e690]:
              - link "Company Overview" [ref=e691] [cursor=pointer]:
                - /url: /about-us#robotDesignSection
            - listitem [ref=e692]:
              - link "Our Core Pillars" [ref=e693] [cursor=pointer]:
                - /url: /about-us#corePillarsSection
            - listitem [ref=e694]:
              - link "Milestones" [ref=e695] [cursor=pointer]:
                - /url: /about-us#ourJourneySection
            - listitem [ref=e696]:
              - link "Achievements" [ref=e697] [cursor=pointer]:
                - /url: /about-us#aboutCertificationSection
            - listitem [ref=e698]:
              - link "Leadership Team" [ref=e699] [cursor=pointer]:
                - /url: /about-us#meetTheTeamSection
            - listitem [ref=e700]:
              - link "Global Operations" [ref=e701] [cursor=pointer]:
                - /url: /about-us#responsibleOperationsSection
            - listitem [ref=e702]:
              - link "Office Locations" [ref=e703] [cursor=pointer]:
                - /url: /about-us#worldwideSection
          - list [ref=e705]:
            - listitem [ref=e706]:
              - link "Solutions" [ref=e707] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Solutions" [level=5] [ref=e708]
            - listitem [ref=e709]:
              - link "SR-3 Platform" [ref=e710] [cursor=pointer]:
                - /url: /solutions/sr-3-platform
            - listitem [ref=e711]:
              - link "Inspection Services" [ref=e712] [cursor=pointer]:
                - /url: /solutions/inspection-services
          - list [ref=e714]:
            - listitem [ref=e715]:
              - link "Industries" [ref=e716] [cursor=pointer]:
                - /url: /industries
                - heading "Industries" [level=5] [ref=e717]
            - listitem [ref=e718]:
              - link "Refining" [ref=e719] [cursor=pointer]:
                - /url: /industries#industryCard5
            - listitem [ref=e720]:
              - link "Chemical" [ref=e721] [cursor=pointer]:
                - /url: /industries#industryCard6
            - listitem [ref=e722]:
              - link "Midstream" [ref=e723] [cursor=pointer]:
                - /url: /industries#industryCard7
            - listitem [ref=e724]:
              - link "Aviation" [ref=e725] [cursor=pointer]:
                - /url: /industries#industryCard8
            - listitem [ref=e726]:
              - link "Renewables" [ref=e727] [cursor=pointer]:
                - /url: /industries#industryCard9
            - listitem [ref=e728]:
              - link "Power Generation" [ref=e729] [cursor=pointer]:
                - /url: /industries#industryCard10
            - listitem [ref=e730]:
              - link "Mining" [ref=e731] [cursor=pointer]:
                - /url: /industries#industryCard11
            - listitem:
              - link:
                - /url: ""
          - list [ref=e733]:
            - listitem [ref=e734]:
              - link "Resources" [ref=e735] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Resources" [level=5] [ref=e736]
            - listitem [ref=e737]:
              - link "News" [ref=e738] [cursor=pointer]:
                - /url: /resources/learn/news
            - listitem [ref=e739]:
              - link "Insights" [ref=e740] [cursor=pointer]:
                - /url: /resources/learn/insights
            - listitem [ref=e741]:
              - link "Webinars" [ref=e742] [cursor=pointer]:
                - /url: /resources/learn/webinars
            - listitem:
              - link:
                - /url: ""
            - listitem [ref=e743]:
              - link "Case Studies" [ref=e744] [cursor=pointer]:
                - /url: /resources/evaluate/case-studies
            - listitem [ref=e745]:
              - link "Technical Documents" [ref=e746] [cursor=pointer]:
                - /url: /resources/evaluate/technical-documents
            - listitem [ref=e747]:
              - link "Certifications" [ref=e748] [cursor=pointer]:
                - /url: /resources/evaluate/patents-and-certs
            - listitem:
              - link:
                - /url: ""
          - list [ref=e750]:
            - listitem [ref=e751]:
              - link "Get Started" [ref=e752] [cursor=pointer]:
                - /url: /get-started
                - heading "Get Started" [level=5] [ref=e753]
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
          - list [ref=e755]:
            - listitem [ref=e756]:
              - link "Careers" [ref=e757] [cursor=pointer]:
                - /url: /careers
                - heading "Careers" [level=5] [ref=e758]
          - list [ref=e760]:
            - listitem [ref=e761]:
              - link "Contact" [ref=e762] [cursor=pointer]:
                - /url: /contact-us
                - heading "Contact" [level=5] [ref=e763]
            - listitem [ref=e764]:
              - link "40 Washington St, Suite 2000. Westborough, MA 01581" [ref=e765] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e767]: 40 Washington St, Suite 2000. Westborough, MA 01581
            - listitem [ref=e768]:
              - link "+16172748389" [ref=e769] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e771]: "+16172748389"
            - listitem [ref=e772]:
              - link "info@squarerobot.com" [ref=e773] [cursor=pointer]:
                - /url: mailto:info@squarerobot.com
                - generic [ref=e775]: info@squarerobot.com
        - img "Separator" [ref=e777]
      - generic [ref=e778]:
        - paragraph [ref=e780]: © 2026 Square Robot. All rights reserved.
        - generic [ref=e782]:
          - paragraph [ref=e783]:
            - text: Designed and Developed by
            - link "Centric" [ref=e784] [cursor=pointer]:
              - /url: https://www.centricdxb.com/
          - generic [ref=e785]: "|"
          - link "Privacy Policy" [ref=e786] [cursor=pointer]:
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