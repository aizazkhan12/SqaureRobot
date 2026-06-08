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
            - generic [ref=e169]:
              - heading "236000+" [level=3] [ref=e170]
              - paragraph [ref=e171]: Confined Space Hours Eliminated
          - generic [ref=e173]:
            - img "lottie-animation-container" [ref=e176]:
              - img [ref=e178]
            - generic [ref=e189]:
              - heading "895" [level=3] [ref=e190]
              - paragraph [ref=e191]: Tonnes CO2E Contained
      - generic [ref=e193]:
        - link "About Section Image arrow white" [ref=e195] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e197]
          - img "arrow white" [ref=e199]
        - link [ref=e201] [cursor=pointer]:
          - /url: /about-us
        - link "About Section Image" [ref=e204] [cursor=pointer]:
          - /url: /about-us
          - img "About Section Image" [ref=e207]
    - generic [ref=e211]:
      - generic [ref=e212]:
        - generic [ref=e214]:
          - heading "Solutions" [level=4] [ref=e215]
          - heading "Why Leading Operators" [level=3] [ref=e216]
          - heading "Choose Square Robot" [level=2] [ref=e217]
          - paragraph [ref=e218]: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
        - img "lottie-animation-container" [ref=e222]:
          - img [ref=e224]
      - generic [ref=e230]:
        - generic [ref=e232]:
          - heading "400+" [level=3] [ref=e234]
          - heading "Tanks Inspected Globally" [level=3] [ref=e236]
        - generic [ref=e238]:
          - heading "17" [level=3] [ref=e240]
          - heading "Countries Served" [level=3] [ref=e242]
        - generic [ref=e244]:
          - heading "236K+" [level=3] [ref=e246]
          - heading "Confined Space Hours Eliminated" [level=3] [ref=e248]
        - generic [ref=e250]:
          - heading "$150M" [level=3] [ref=e252]
          - heading "Reduction in Inspection Downtime" [level=3] [ref=e254]
    - generic [ref=e258]:
      - generic [ref=e261]:
        - heading "Robotic Tank Inspection Platform" [level=4] [ref=e262]
        - heading "The SR-3 Platform in Action" [level=3] [ref=e263]
        - paragraph [ref=e264]: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
        - link "Explore the SR-3 Arrow Right" [ref=e265] [cursor=pointer]:
          - /url: /solutions/sr-3-platform
          - generic [ref=e266]: Explore the SR-3
          - img "Arrow Right" [ref=e267]
      - generic [ref=e272]:
        - img "Robotic Tank Media" [ref=e273]
        - img "Robotic Tank Media" [ref=e274]
      - generic [ref=e276]:
        - generic [ref=e279]:
          - generic [ref=e280]:
            - heading "Patented" [level=3] [ref=e281]
            - heading "Navigation" [level=4] [ref=e282]
          - img "Arrow Right" [ref=e287]
          - link "Expand" [ref=e288] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e289]:
            - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
        - generic [ref=e292]:
          - generic [ref=e293]:
            - heading "Robust Corrosion" [level=3] [ref=e294]
            - heading "Detection" [level=4] [ref=e295]
          - img "Arrow Right" [ref=e301]
          - link "Expand" [ref=e302] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e303]:
            - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
        - generic [ref=e306]:
          - generic [ref=e307]:
            - heading "Certified" [level=3] [ref=e308]
            - heading "Inspections & Reports" [level=4] [ref=e309]
          - img "Arrow Right" [ref=e315]
          - link "Expand" [ref=e316] [cursor=pointer]:
            - /url: javascript:void(0)
          - generic [ref=e317]:
            - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
    - generic [ref=e322]:
      - generic [ref=e323]:
        - generic [ref=e324]:
          - heading "Solutions" [level=4] [ref=e325]
          - heading "Inspection ROI:" [level=3] [ref=e326]
          - heading "The Square Robot Advantage" [level=2] [ref=e327]
          - paragraph [ref=e328]: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
        - link "See the Commercial Impact Arrow Right" [ref=e329] [cursor=pointer]:
          - /url: /solutions/inspection-services
          - generic [ref=e330]: See the Commercial Impact
          - img "Arrow Right" [ref=e331]
      - generic [ref=e334]:
        - generic [ref=e336]:
          - generic [ref=e337]:
            - heading "Eliminate" [level=2] [ref=e338]
            - heading "Downtime Costs" [level=3] [ref=e339]
            - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
          - button "Toggle details" [ref=e340] [cursor=pointer]
        - generic [ref=e342]:
          - generic [ref=e343]:
            - heading "Reduce" [level=2] [ref=e344]
            - heading "Total Inspection Costs" [level=3] [ref=e345]
            - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
          - button "Toggle details" [ref=e346] [cursor=pointer]
        - generic [ref=e348]:
          - generic [ref=e349]:
            - heading "Protect" [level=2] [ref=e350]
            - heading "Asset Integrity" [level=3] [ref=e351]
            - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
          - button "Toggle details" [ref=e352] [cursor=pointer]
        - generic [ref=e354]:
          - generic [ref=e355]:
            - heading "Improve" [level=2] [ref=e356]
            - heading "Maintenance Planning" [level=3] [ref=e357]
            - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
          - button "Toggle details" [ref=e358] [cursor=pointer]
    - generic [ref=e362]:
      - generic [ref=e365]:
        - heading [level=4]
        - heading "Built for the World's" [level=3] [ref=e366]
        - heading "Most Critical Infrastructure" [level=2] [ref=e367]
        - paragraph [ref=e368]: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
        - link "Explore Industries Arrow Right" [ref=e369] [cursor=pointer]:
          - /url: /industries
          - generic [ref=e370]: Explore Industries
          - img "Arrow Right" [ref=e371]
      - generic [ref=e374]:
        - link "Refining Refining" [ref=e375] [cursor=pointer]:
          - /url: /case-studies?industry=5
          - img "Refining" [ref=e376]
          - heading "Refining" [level=3] [ref=e379]
        - link "Power Generation Power Generation" [ref=e380] [cursor=pointer]:
          - /url: /case-studies?industry=10
          - img "Power Generation" [ref=e381]
          - heading "Power Generation" [level=3] [ref=e384]
        - link "Mining Mining" [ref=e385] [cursor=pointer]:
          - /url: /case-studies?industry=11
          - img "Mining" [ref=e386]
          - heading "Mining" [level=3] [ref=e389]
        - link "Renewables Renewables" [ref=e390] [cursor=pointer]:
          - /url: /case-studies?industry=9
          - img "Renewables" [ref=e391]
          - heading "Renewables" [level=3] [ref=e394]
        - link "Aviation Aviation" [ref=e395] [cursor=pointer]:
          - /url: /case-studies?industry=8
          - img "Aviation" [ref=e396]
          - heading "Aviation" [level=3] [ref=e399]
        - link "Chemical Chemical" [ref=e400] [cursor=pointer]:
          - /url: /case-studies?industry=6
          - img "Chemical" [ref=e401]
          - heading "Chemical" [level=3] [ref=e404]
    - generic [ref=e409]:
      - generic [ref=e411]:
        - generic [ref=e412]:
          - generic [ref=e413]:
            - heading [level=4]
            - heading "Insights & Resources" [level=3] [ref=e414]
            - paragraph [ref=e415]: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
          - link "Explore All Arrow Right" [ref=e416] [cursor=pointer]:
            - /url: /resources/learn/insights
            - generic [ref=e417]: Explore All
            - img "Arrow Right" [ref=e418]
        - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025" [ref=e419] [cursor=pointer]:
          - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
          - img "Square Robot, Inc. Announces New Funding and Collaboration" [ref=e420]
          - generic [ref=e421]:
            - generic [ref=e422]: News
            - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3] [ref=e423]
            - generic [ref=e424]: December 15, 2025
      - generic [ref=e426]:
        - generic [ref=e427]:
          - generic [ref=e428]:
            - img "Arrow Right" [ref=e430]
            - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [ref=e431]
            - generic [ref=e432]:
              - generic [ref=e433]: Videos
              - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3] [ref=e434]
              - link "Watch now" [ref=e435] [cursor=pointer]:
                - /url: https://www.youtube.com/@squarerobotinc/videos
                - img [ref=e437]
                - generic [ref=e440]: Watch now
          - generic [ref=e442]:
            - img "lottie-animation-container" [ref=e445]:
              - img [ref=e447]
            - generic [ref=e458]:
              - generic [ref=e459]: Webinar
              - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4] [ref=e460]
              - generic [ref=e461]: "Date: April 1, 2025"
              - link "View Webinars Arrow Right" [ref=e462] [cursor=pointer]:
                - /url: /resources/learn/webinars
                - generic [ref=e463]: View Webinars
                - img "Arrow Right" [ref=e464]
        - generic [ref=e465]:
          - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog" [ref=e466] [cursor=pointer]:
            - /url: /resources/technical-document/Side-launcher-system
            - generic [ref=e467]:
              - generic [ref=e468]:
                - img "lottie-animation-container" [ref=e471]:
                  - img [ref=e473]
                - generic [ref=e481]: Technical Documents
                - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4] [ref=e482]
              - img "Robot Catalog" [ref=e484]
          - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site" [ref=e485] [cursor=pointer]:
            - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
            - img "3x 32' DIESEL TANKS | MINING SITE" [ref=e486]
            - generic [ref=e487]:
              - generic [ref=e488]: Case Study
              - heading "3X 32' Diesel Tanks | Mining Site" [level=3] [ref=e489]
    - generic [ref=e494]:
      - generic [ref=e497]:
        - generic [ref=e498]:
          - img "lottie-animation-container" [ref=e501]:
            - img [ref=e503]
          - generic [ref=e529]:
            - heading "Tools" [level=4] [ref=e530]
            - heading "See what on-Stream" [level=3] [ref=e531]
            - heading "Inspection could save you" [level=2] [ref=e532]
            - paragraph [ref=e533]: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
          - button "Get Started" [ref=e534] [cursor=pointer]:
            - generic [ref=e535]: Get Started
        - img "lottie-animation-container" [ref=e538]:
          - img [ref=e540]
      - generic [ref=e548]:
        - img "lottie-animation-container" [ref=e551]:
          - img [ref=e553]
        - generic [ref=e564]:
          - heading "FAQs" [level=4] [ref=e565]
          - heading "Everything you need to" [level=3] [ref=e566]
          - heading "know to Get Started" [level=2] [ref=e567]
          - paragraph [ref=e568]: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
        - generic [ref=e569]:
          - heading "Are Square Robot inspections API 653 compliant?" [level=2] [ref=e571]:
            - button "Are Square Robot inspections API 653 compliant?" [ref=e572] [cursor=pointer]:
              - generic [ref=e573]: Are Square Robot inspections API 653 compliant?
              - img [ref=e575]
          - heading "What makes on-stream inspection different from traditional inspection?" [level=2] [ref=e579]:
            - button "What makes on-stream inspection different from traditional inspection?" [ref=e580] [cursor=pointer]:
              - generic [ref=e581]: What makes on-stream inspection different from traditional inspection?
              - img [ref=e583]
          - heading "What types of tanks can the SR-3 inspect?" [level=2] [ref=e587]:
            - button "What types of tanks can the SR-3 inspect?" [ref=e588] [cursor=pointer]:
              - generic [ref=e589]: What types of tanks can the SR-3 inspect?
              - img [ref=e591]
      - generic [ref=e597]:
        - img "lottie-animation-container" [ref=e600]:
          - img [ref=e602]
        - generic [ref=e613]:
          - heading "Careers" [level=4] [ref=e614]
          - heading "Build the Future" [level=3] [ref=e615]
          - heading "of Inspection" [level=2] [ref=e616]
          - paragraph [ref=e617]: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
        - link "Learn More Arrow Right" [ref=e618] [cursor=pointer]:
          - /url: https://squarerobot.centricdxb.com/careers
          - generic [ref=e619]: Learn More
          - img "Arrow Right" [ref=e620]
        - img "lottie-animation-container" [ref=e623]:
          - img [ref=e625]
    - generic [ref=e640]:
      - generic [ref=e643]:
        - heading "Contact Us" [level=4] [ref=e644]
        - heading "Ready to Inspect" [level=3] [ref=e645]
        - heading "Smarter?" [level=2] [ref=e646]
        - paragraph [ref=e647]: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
      - generic [ref=e651]:
        - generic [ref=e652]:
          - generic [ref=e654]:
            - generic [ref=e655]: Full Name
            - textbox "Full Name" [ref=e656]:
              - /placeholder: Enter Full Name
          - generic [ref=e658]:
            - generic [ref=e659]: Email
            - textbox "Email" [ref=e660]:
              - /placeholder: example@domain.com
          - generic [ref=e662]:
            - generic [ref=e663]: Phone
            - generic [ref=e664]:
              - generic: "+1"
              - textbox "Phone" [ref=e665]:
                - /placeholder: Enter 10–13 digit number
          - generic [ref=e667]:
            - generic [ref=e668]: Company
            - textbox "Company" [ref=e669]:
              - /placeholder: Company Name
          - generic [ref=e671]:
            - generic [ref=e672]: Leave us a message
            - textbox "Leave us a message" [ref=e673]:
              - /placeholder: Please type your message here...
          - generic [ref=e675]:
            - generic [ref=e676]: How did you hear about us?
            - combobox "How did you hear about us?" [ref=e677] [cursor=pointer]:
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
          - iframe [ref=e683]:
            - generic [ref=f1e2]:
              - generic [ref=f1e3]:
                - checkbox "I'm not a robot" [ref=f1e7]
                - generic [ref=f1e11]: I'm not a robot
              - generic [ref=f1e15]: reCAPTCHA
        - button "Send Message Arrow Right" [ref=e686] [cursor=pointer]:
          - generic [ref=e687]: Send Message
          - img "Arrow Right" [ref=e688]
  - contentinfo [ref=e698]:
    - generic [ref=e700]:
      - generic [ref=e701]:
        - link [ref=e703] [cursor=pointer]:
          - /url: /
        - generic [ref=e706]:
          - link [ref=e707] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/square-robot-company/
          - link [ref=e709] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
      - generic [ref=e711]:
        - img [ref=e713]
        - generic [ref=e716]:
          - list [ref=e718]:
            - listitem [ref=e719]:
              - link "About Us" [ref=e720] [cursor=pointer]:
                - /url: /about-us
                - heading "About Us" [level=5] [ref=e721]
            - listitem [ref=e722]:
              - link "Company Overview" [ref=e723] [cursor=pointer]:
                - /url: /about-us#robotDesignSection
            - listitem [ref=e724]:
              - link "Our Core Pillars" [ref=e725] [cursor=pointer]:
                - /url: /about-us#corePillarsSection
            - listitem [ref=e726]:
              - link "Milestones" [ref=e727] [cursor=pointer]:
                - /url: /about-us#ourJourneySection
            - listitem [ref=e728]:
              - link "Achievements" [ref=e729] [cursor=pointer]:
                - /url: /about-us#aboutCertificationSection
            - listitem [ref=e730]:
              - link "Leadership Team" [ref=e731] [cursor=pointer]:
                - /url: /about-us#meetTheTeamSection
            - listitem [ref=e732]:
              - link "Global Operations" [ref=e733] [cursor=pointer]:
                - /url: /about-us#responsibleOperationsSection
            - listitem [ref=e734]:
              - link "Office Locations" [ref=e735] [cursor=pointer]:
                - /url: /about-us#worldwideSection
          - list [ref=e737]:
            - listitem [ref=e738]:
              - link "Solutions" [ref=e739] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Solutions" [level=5] [ref=e740]
            - listitem [ref=e741]:
              - link "SR-3 Platform" [ref=e742] [cursor=pointer]:
                - /url: /solutions/sr-3-platform
            - listitem [ref=e743]:
              - link "Inspection Services" [ref=e744] [cursor=pointer]:
                - /url: /solutions/inspection-services
          - list [ref=e746]:
            - listitem [ref=e747]:
              - link "Industries" [ref=e748] [cursor=pointer]:
                - /url: /industries
                - heading "Industries" [level=5] [ref=e749]
            - listitem [ref=e750]:
              - link "Refining" [ref=e751] [cursor=pointer]:
                - /url: /industries#industryCard5
            - listitem [ref=e752]:
              - link "Chemical" [ref=e753] [cursor=pointer]:
                - /url: /industries#industryCard6
            - listitem [ref=e754]:
              - link "Midstream" [ref=e755] [cursor=pointer]:
                - /url: /industries#industryCard7
            - listitem [ref=e756]:
              - link "Aviation" [ref=e757] [cursor=pointer]:
                - /url: /industries#industryCard8
            - listitem [ref=e758]:
              - link "Renewables" [ref=e759] [cursor=pointer]:
                - /url: /industries#industryCard9
            - listitem [ref=e760]:
              - link "Power Generation" [ref=e761] [cursor=pointer]:
                - /url: /industries#industryCard10
            - listitem [ref=e762]:
              - link "Mining" [ref=e763] [cursor=pointer]:
                - /url: /industries#industryCard11
            - listitem:
              - link:
                - /url: ""
          - list [ref=e765]:
            - listitem [ref=e766]:
              - link "Resources" [ref=e767] [cursor=pointer]:
                - /url: javascript:void(0);
                - heading "Resources" [level=5] [ref=e768]
            - listitem [ref=e769]:
              - link "News" [ref=e770] [cursor=pointer]:
                - /url: /resources/learn/news
            - listitem [ref=e771]:
              - link "Insights" [ref=e772] [cursor=pointer]:
                - /url: /resources/learn/insights
            - listitem [ref=e773]:
              - link "Webinars" [ref=e774] [cursor=pointer]:
                - /url: /resources/learn/webinars
            - listitem:
              - link:
                - /url: ""
            - listitem [ref=e775]:
              - link "Case Studies" [ref=e776] [cursor=pointer]:
                - /url: /resources/evaluate/case-studies
            - listitem [ref=e777]:
              - link "Technical Documents" [ref=e778] [cursor=pointer]:
                - /url: /resources/evaluate/technical-documents
            - listitem [ref=e779]:
              - link "Certifications" [ref=e780] [cursor=pointer]:
                - /url: /resources/evaluate/patents-and-certs
            - listitem:
              - link:
                - /url: ""
          - list [ref=e782]:
            - listitem [ref=e783]:
              - link "Get Started" [ref=e784] [cursor=pointer]:
                - /url: /get-started
                - heading "Get Started" [level=5] [ref=e785]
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
          - list [ref=e787]:
            - listitem [ref=e788]:
              - link "Careers" [ref=e789] [cursor=pointer]:
                - /url: /careers
                - heading "Careers" [level=5] [ref=e790]
          - list [ref=e792]:
            - listitem [ref=e793]:
              - link "Contact" [ref=e794] [cursor=pointer]:
                - /url: /contact-us
                - heading "Contact" [level=5] [ref=e795]
            - listitem [ref=e796]:
              - link "40 Washington St, Suite 2000. Westborough, MA 01581" [ref=e797] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e799]: 40 Washington St, Suite 2000. Westborough, MA 01581
            - listitem [ref=e800]:
              - link "+16172748389" [ref=e801] [cursor=pointer]:
                - /url: https://squarerobot.centricdxb.com/contact-us
                - generic [ref=e803]: "+16172748389"
            - listitem [ref=e804]:
              - link "info@squarerobot.com" [ref=e805] [cursor=pointer]:
                - /url: mailto:info@squarerobot.com
                - generic [ref=e807]: info@squarerobot.com
        - img "Separator" [ref=e809]
      - generic [ref=e810]:
        - paragraph [ref=e812]: © 2026 Square Robot. All rights reserved.
        - generic [ref=e814]:
          - paragraph [ref=e815]:
            - text: Designed and Developed by
            - link "Centric" [ref=e816] [cursor=pointer]:
              - /url: https://www.centricdxb.com/
          - generic [ref=e817]: "|"
          - link "Privacy Policy" [ref=e818] [cursor=pointer]:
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