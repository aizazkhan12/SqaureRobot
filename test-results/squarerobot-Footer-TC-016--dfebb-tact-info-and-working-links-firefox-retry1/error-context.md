# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: squarerobot.spec.ts >> Footer >> TC-016: Footer displays contact info and working links
- Location: tests\squarerobot.spec.ts:191:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('footer').getByText(/617.274.8389/)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('footer').getByText(/617.274.8389/)

```

```yaml
- banner:
  - navigation:
    - link "Square Robot":
      - /url: /
      - img "Square Robot"
    - button "Search":
      - img
    - link "Contact Us":
      - /url: /contact-us
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem:
        - link "About Us":
          - /url: /about-us
      - listitem:
        - link "Solutions":
          - /url: javascript:void(0);
      - listitem:
        - link "Industries":
          - /url: /industries
      - listitem:
        - link "Resources":
          - /url: javascript:void();
      - listitem:
        - link "Get Started":
          - /url: /get-started
      - listitem:
        - link "Careers":
          - /url: /careers
- main:
  - heading "The World Leader in Robotic Tank Inspection" [level=1]
  - paragraph: Square Robot's SR-3 autonomous inspection platform delivers API 653 and EEEMUA 159-compliant internal tank inspections while your tanks stay fully in service. No operational disruption. No confined space entry. Just precise, actionable data.
  - link "Explore the SR-3 Platform Arrow Right":
    - /url: /solutions/sr-3-platform
    - text: Explore the SR-3 Platform
    - img "Arrow Right"
  - heading "About Us" [level=4]
  - heading "Inspection That Works" [level=3]
  - heading "As Hard As Your Tanks Do" [level=2]
  - paragraph: Square Robot combines advanced robotics, high-resolution sensors, and intelligent automation to deliver internal tank inspections that are safer, faster, and more accurate, without taking your assets out of service.
  - link "Learn About Our Technology Arrow Right":
    - /url: /about-us
    - text: Learn About Our Technology
    - img "Arrow Right"
  - img "lottie-animation-container":
    - img
  - heading "400+" [level=3]
  - paragraph: Tanks Inspected
  - img "lottie-animation-container":
    - img
  - heading "$170M" [level=3]
  - paragraph: Cost Saved
  - img "lottie-animation-container":
    - img
  - heading "236000+" [level=3]
  - paragraph: Confined Space Hours Eliminated
  - img "lottie-animation-container":
    - img
  - heading "895" [level=3]
  - paragraph: Tonnes CO2E Contained
  - link "About Section Image arrow white":
    - /url: /about-us
    - img "About Section Image"
    - img "arrow white"
  - link:
    - /url: /about-us
  - link "About Section Image":
    - /url: /about-us
    - img "About Section Image"
  - heading "Solutions" [level=4]
  - heading "Why Leading Operators" [level=3]
  - heading "Choose Square Robot" [level=2]
  - paragraph: Square Robot delivers safer, zero-downtime inspections with high-resolution data and actionable insights, redefining how operators manage tank integrity.
  - img "lottie-animation-container":
    - img
  - heading "400+" [level=3]
  - heading "Tanks Inspected Globally" [level=3]
  - heading "17" [level=3]
  - heading "Countries Served" [level=3]
  - heading "236K+" [level=3]
  - heading "Confined Space Hours Eliminated" [level=3]
  - heading "$150M" [level=3]
  - heading "Reduction in Inspection Downtime" [level=3]
  - heading "Robotic Tank Inspection Platform" [level=4]
  - heading "The SR-3 Platform in Action" [level=3]
  - paragraph: See how the SR-3 navigates tank environments, captures high-resolution data sets, and delivers deeper insight into asset integrity without a single worker entering the tank.
  - link "Explore the SR-3 Arrow Right":
    - /url: /solutions/sr-3-platform
    - text: Explore the SR-3
    - img "Arrow Right"
  - img "Robotic Tank Media"
  - img "Robotic Tank Media"
  - heading "Patented" [level=3]
  - heading "Navigation" [level=4]
  - img "Arrow Right"
  - link "Expand":
    - /url: javascript:void(0)
  - paragraph: The SR-3 uses patented navigation to deliver corrosion readings within a six inch radius of location and position the robot’s phased array ultrasonic probe for access into the tank’s critical zone.
  - heading "Robust Corrosion" [level=3]
  - heading "Detection" [level=4]
  - img "Arrow Right"
  - link "Expand":
    - /url: javascript:void(0)
  - paragraph: Square Robot conducted a multi year study to answer the question of defect detection capabilities. Our PAUT system surpassed API 653 Annex G sizing expectations, reaching 99.6 percent confidence.
  - heading "Certified" [level=3]
  - heading "Inspections & Reports" [level=4]
  - img "Arrow Right"
  - link "Expand":
    - /url: javascript:void(0)
  - paragraph: Square Robot's experienced team of experts sets the standards for compliant API 653, EEMUA 159 and subsequent Extreme Value Analysis reports following both API 581 and EMMUA 247 standards.
  - heading "Solutions" [level=4]
  - heading "Inspection ROI:" [level=3]
  - heading "The Square Robot Advantage" [level=2]
  - paragraph: When tanks stay online during inspection, the financial impact is significant. Square Robot's on-stream robotic inspection eliminates downtime costs, reduces confined space labor, and delivers superior data; turning inspection from a liability into a competitive advantage.
  - link "See the Commercial Impact Arrow Right":
    - /url: /solutions/inspection-services
    - text: See the Commercial Impact
    - img "Arrow Right"
  - heading "Eliminate" [level=2]
  - heading "Downtime Costs" [level=3]
  - paragraph: On-stream inspections keep tanks in full service throughout the process. Whether inspecting while the tank is static or flowing, tank owners have continuous production revenue while staying in compliance.
  - button "Toggle details"
  - heading "Reduce" [level=2]
  - heading "Total Inspection Costs" [level=3]
  - paragraph: By eliminating the need to take the tank offline for inspection, robotic inspection eliminates costs associated with product removal and cleaning, waste disposal and degassing- dramatically reducing the total cost of each inspection program.
  - button "Toggle details"
  - heading "Protect" [level=2]
  - heading "Asset Integrity" [level=3]
  - paragraph: High density data sets give operators a clear and comprehensive picture of their tank's integrity, supporting proactive maintenance decisions before small issues become costly failures.
  - button "Toggle details"
  - heading "Improve" [level=2]
  - heading "Maintenance Planning" [level=3]
  - paragraph: Comprehensive, digitzied inspection reports allow asset owners to move from reactive maintenance to strategic, risk-based asset management across their entire tank portfolio.
  - button "Toggle details"
  - heading [level=4]
  - heading "Built for the World's" [level=3]
  - heading "Most Critical Infrastructure" [level=2]
  - paragraph: From refining and petrochemicals to aviation, terminals and power generation; Square Robot's SR-3 platform is engineered for any industry that depends on aboveground storage tanks operating safely and reliably.
  - link "Explore Industries Arrow Right":
    - /url: /industries
    - text: Explore Industries
    - img "Arrow Right"
  - link "Refining Refining":
    - /url: /case-studies?industry=5
    - img "Refining"
    - heading "Refining" [level=3]
  - link "Power Generation Power Generation":
    - /url: /case-studies?industry=10
    - img "Power Generation"
    - heading "Power Generation" [level=3]
  - link "Mining Mining":
    - /url: /case-studies?industry=11
    - img "Mining"
    - heading "Mining" [level=3]
  - link "Renewables Renewables":
    - /url: /case-studies?industry=9
    - img "Renewables"
    - heading "Renewables" [level=3]
  - link "Aviation Aviation":
    - /url: /case-studies?industry=8
    - img "Aviation"
    - heading "Aviation" [level=3]
  - link "Chemical Chemical":
    - /url: /case-studies?industry=6
    - img "Chemical"
    - heading "Chemical" [level=3]
  - heading [level=4]
  - heading "Insights & Resources" [level=3]
  - paragraph: Square Robot's experts regularly publish technical insights, industry analysis, and inspection best practices, helping operators stay ahead of regulatory requirements and emerging technologies.
  - link "Explore All Arrow Right":
    - /url: /resources/learn/insights
    - text: Explore All
    - img "Arrow Right"
  - link "Square Robot, Inc. Announces New Funding and Collaboration News Square Robot, Inc. Announces New Funding and Collaboration December 15, 2025":
    - /url: /resources/news/square-robot-inc.-announces-new-funding-and-collaboration
    - img "Square Robot, Inc. Announces New Funding and Collaboration"
    - text: News
    - heading "Square Robot, Inc. Announces New Funding and Collaboration" [level=3]
    - text: December 15, 2025
  - img "Arrow Right"
  - img "Explore videos showcasing robotic inspections, technology innovations, and real-world applications."
  - text: Videos
  - heading "Explore videos showcasing robotic inspections, technology innovations, and real-world applications." [level=3]
  - link "Watch now":
    - /url: https://www.youtube.com/@squarerobotinc/videos
    - img
    - text: Watch now
  - img "lottie-animation-container":
    - img
  - text: Webinar
  - heading "Square Robot’s PAUT Data Quality Evaluation (PDQE)—advancing beyond standard POD studies" [level=4]
  - text: "Date: April 1, 2025"
  - link "View Webinars Arrow Right":
    - /url: /resources/learn/webinars
    - text: View Webinars
    - img "Arrow Right"
  - link "lottie-animation-container Technical Documents Square Robot On-stream Inspection SR-3HT Robot Catalog Robot Catalog":
    - /url: /resources/technical-document/Side-launcher-system
    - img "lottie-animation-container":
      - img
    - text: Technical Documents
    - heading "Square Robot On-stream Inspection SR-3HT Robot Catalog" [level=4]
    - img "Robot Catalog"
  - link "3x 32' DIESEL TANKS | MINING SITE Case Study 3X 32' Diesel Tanks | Mining Site":
    - /url: /resources/case-studies/3x-32-diesel-tanks-mining-site
    - img "3x 32' DIESEL TANKS | MINING SITE"
    - text: Case Study
    - heading "3X 32' Diesel Tanks | Mining Site" [level=3]
  - img "lottie-animation-container":
    - img
  - heading "Tools" [level=4]
  - heading "See what on-Stream" [level=3]
  - heading "Inspection could save you" [level=2]
  - paragraph: Estimate your savings in confined space labor hours, inspection days, and total inspection costs using Square Robot's interactive Value Calculator.
  - button "Get Started"
  - img "lottie-animation-container":
    - img
  - img "lottie-animation-container":
    - img
  - heading "FAQs" [level=4]
  - heading "Everything you need to" [level=3]
  - heading "know to Get Started" [level=2]
  - paragraph: From understanding benefits and cost savings to planning your first inspection, explore key answers that help you make decisions.
  - heading "Are Square Robot inspections API 653 compliant?" [level=2]:
    - button "Are Square Robot inspections API 653 compliant?"
  - heading "What makes on-stream inspection different from traditional inspection?" [level=2]:
    - button "What makes on-stream inspection different from traditional inspection?"
  - heading "What types of tanks can the SR-3 inspect?" [level=2]:
    - button "What types of tanks can the SR-3 inspect?"
  - img "lottie-animation-container":
    - img
  - heading "Careers" [level=4]
  - heading "Build the Future" [level=3]
  - heading "of Inspection" [level=2]
  - paragraph: Square Robot is building autonomous inspection robots that protect workers, keep critical infrastructure online, and generate data that drives smarter operations. If you're driven to solve real industrial challenges with cutting-edge technology, we want to hear from you.
  - link "Learn More Arrow Right":
    - /url: https://squarerobot.centricdxb.com/careers
    - text: Learn More
    - img "Arrow Right"
  - img "lottie-animation-container":
    - img
  - heading "Contact Us" [level=4]
  - heading "Ready to Inspect" [level=3]
  - heading "Smarter?" [level=2]
  - paragraph: Connect with our team to discuss your inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
  - text: Full Name
  - textbox "Full Name":
    - /placeholder: Enter Full Name
  - text: Email
  - textbox "Email":
    - /placeholder: example@domain.com
  - text: Phone +1
  - textbox "Phone":
    - /placeholder: Enter 10–13 digit number
  - text: Company
  - textbox "Company":
    - /placeholder: Company Name
  - text: Leave us a message
  - textbox "Leave us a message":
    - /placeholder: Please type your message here...
  - text: How did you hear about us?
  - combobox "How did you hear about us?":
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
  - iframe
  - button "Send Message Arrow Right":
    - text: Send Message
    - img "Arrow Right"
- contentinfo:
  - link:
    - /url: /
  - link:
    - /url: https://www.linkedin.com/company/square-robot-company/
  - link:
    - /url: https://www.youtube.com/channel/UCpJpsuuriOZKJaVHXxXD4dw
  - img
  - list:
    - listitem:
      - link "About Us":
        - /url: /about-us
        - heading "About Us" [level=5]
    - listitem:
      - link "Company Overview":
        - /url: /about-us#robotDesignSection
    - listitem:
      - link "Our Core Pillars":
        - /url: /about-us#corePillarsSection
    - listitem:
      - link "Milestones":
        - /url: /about-us#ourJourneySection
    - listitem:
      - link "Achievements":
        - /url: /about-us#aboutCertificationSection
    - listitem:
      - link "Leadership Team":
        - /url: /about-us#meetTheTeamSection
    - listitem:
      - link "Global Operations":
        - /url: /about-us#responsibleOperationsSection
    - listitem:
      - link "Office Locations":
        - /url: /about-us#worldwideSection
  - list:
    - listitem:
      - link "Solutions":
        - /url: javascript:void(0);
        - heading "Solutions" [level=5]
    - listitem:
      - link "SR-3 Platform":
        - /url: /solutions/sr-3-platform
    - listitem:
      - link "Inspection Services":
        - /url: /solutions/inspection-services
  - list:
    - listitem:
      - link "Industries":
        - /url: /industries
        - heading "Industries" [level=5]
    - listitem:
      - link "Refining":
        - /url: /industries#industryCard5
    - listitem:
      - link "Chemical":
        - /url: /industries#industryCard6
    - listitem:
      - link "Midstream":
        - /url: /industries#industryCard7
    - listitem:
      - link "Aviation":
        - /url: /industries#industryCard8
    - listitem:
      - link "Renewables":
        - /url: /industries#industryCard9
    - listitem:
      - link "Power Generation":
        - /url: /industries#industryCard10
    - listitem:
      - link "Mining":
        - /url: /industries#industryCard11
    - listitem:
      - link:
        - /url: ""
  - list:
    - listitem:
      - link "Resources":
        - /url: javascript:void(0);
        - heading "Resources" [level=5]
    - listitem:
      - link "News":
        - /url: /resources/learn/news
    - listitem:
      - link "Insights":
        - /url: /resources/learn/insights
    - listitem:
      - link "Webinars":
        - /url: /resources/learn/webinars
    - listitem:
      - link:
        - /url: ""
    - listitem:
      - link "Case Studies":
        - /url: /resources/evaluate/case-studies
    - listitem:
      - link "Technical Documents":
        - /url: /resources/evaluate/technical-documents
    - listitem:
      - link "Certifications":
        - /url: /resources/evaluate/patents-and-certs
    - listitem:
      - link:
        - /url: ""
  - list:
    - listitem:
      - link "Get Started":
        - /url: /get-started
        - heading "Get Started" [level=5]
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
  - list:
    - listitem:
      - link "Careers":
        - /url: /careers
        - heading "Careers" [level=5]
  - list:
    - listitem:
      - link "Contact":
        - /url: /contact-us
        - heading "Contact" [level=5]
    - listitem:
      - link "40 Washington St, Suite 2000. Westborough, MA 01581":
        - /url: https://squarerobot.centricdxb.com/contact-us
    - listitem:
      - link "+16172748389":
        - /url: https://squarerobot.centricdxb.com/contact-us
    - listitem:
      - link "info@squarerobot.com":
        - /url: mailto:info@squarerobot.com
  - img "Separator"
  - paragraph: © 2026 Square Robot. All rights reserved.
  - paragraph:
    - text: Designed and Developed by
    - link "Centric":
      - /url: https://www.centricdxb.com/
  - text: "|"
  - link "Privacy Policy":
    - /url: /privacy-policy
```

# Test source

```ts
  104 |     await page.getByRole('link', { name: /get started/i }).first().click();
  105 | 
  106 |     // Verify user landed on a different page (not the bare homepage)
  107 |     await expect(page).not.toHaveURL(new RegExp(`^${escapeRegex(BASE_URL)}\\/?$`));
  108 | 
  109 |     // Verify page has a visible heading
  110 |     await expect(page.locator('h1, h2').first()).toBeVisible();
  111 |   });
  112 | 
  113 | });
  114 | 
  115 | // ─── Contact Form ─────────────────────────────────────────────────────────────
  116 | 
  117 | test.describe('Contact Form', () => {
  118 | 
  119 |   test('TC-011: Happy path — submit form with valid data', async ({ page }) => {
  120 |     // Navigate to Contact Us page
  121 |     await page.goto(`${BASE_URL}/contact-us`);
  122 | 
  123 |     // Fill Full Name
  124 |     await page.getByLabel(/full name/i).fill('Test User');
  125 | 
  126 |     // Fill Email
  127 |     await page.getByLabel(/email/i).fill('testuser@example.com');
  128 | 
  129 |     // Fill Phone
  130 |     await page.getByLabel(/phone/i).fill('+1-555-000-0000');
  131 | 
  132 |     // Fill Company
  133 |     await page.getByLabel(/company/i).fill('Test Corp');
  134 | 
  135 |     // Fill Message
  136 |     await page.getByLabel(/message/i).fill('This is a test inquiry from an automated test.');
  137 | 
  138 |     // Select a referral source from dropdown
  139 |     await page.getByLabel(/referral source|how did you hear/i).selectOption({ index: 1 });
  140 | 
  141 |     // Submit the form
  142 |     await page.getByRole('button', { name: /submit|send/i }).click();
  143 | 
  144 |     // Verify success message — site returns "Your message has been sent"
  145 |     await expect(
  146 |       page.getByText(/message has been sent|we will be in touch|thank you|success/i).first()
  147 |     ).toBeVisible({ timeout: 15000 });
  148 |   });
  149 | 
  150 |   test('TC-012: Validation — empty form submit shows errors', async ({ page }) => {
  151 |     // Navigate to Contact Us page
  152 |     await page.goto(`${BASE_URL}/contact-us`);
  153 | 
  154 |     // Submit without filling any field
  155 |     await page.getByRole('button', { name: /submit|send/i }).click();
  156 | 
  157 |     // Verify validation errors — site adds is-invalid class to invalid fields
  158 |     const invalidField = page.locator('.is-invalid, [class*="contact-field-error"]:not(:empty)').first();
  159 |     await expect(invalidField).toBeVisible();
  160 | 
  161 |     // Verify page did not navigate away — use plain string containment, not a raw regex with unescaped URL
  162 |     expect(page.url()).toContain('squarerobot.centricdxb.com');
  163 |   });
  164 | 
  165 |   test('TC-013: Validation — invalid email shows error', async ({ page }) => {
  166 |     // Navigate to Contact Us page
  167 |     await page.goto(`${BASE_URL}/contact-us`);
  168 | 
  169 |     // Fill required fields with valid data
  170 |     await page.getByLabel(/full name/i).fill('Test User');
  171 |     await page.getByLabel(/company/i).fill('Test Corp');
  172 |     await page.getByLabel(/message/i).fill('Test message');
  173 | 
  174 |     // Enter an invalid email
  175 |     await page.getByLabel(/email/i).fill('notanemail');
  176 | 
  177 |     // Submit the form
  178 |     await page.getByRole('button', { name: /submit|send/i }).click();
  179 | 
  180 |     // Site adds Bootstrap is-invalid class (no aria-invalid attribute)
  181 |     const emailField = page.getByLabel(/email/i);
  182 |     await expect(emailField).toHaveClass(/is-invalid/);
  183 |   });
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
> 204 |     await expect(footer.getByText(/617.274.8389/)).toBeVisible();
      |                                                    ^ Error: expect(locator).toBeVisible() failed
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
  303 |     expect(hasHorizontalScroll).toBe(false);
  304 | 
```