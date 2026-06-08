# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: squarerobot.spec.ts >> Contact Form >> TC-011: Happy path — submit form with valid data
- Location: tests\squarerobot.spec.ts:119:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByText(/message has been sent|we will be in touch|thank you|success/i).first()
Expected: visible
Received: hidden
Timeout:  15000ms

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByText(/message has been sent|we will be in touch|thank you|success/i).first()
    32 × locator resolved to <p>Your message has been sent1. We will be in touch …</p>
       - unexpected value "hidden"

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
  - heading "Contact Us" [level=2]
  - text: Ready to Discuss Your
  - heading "Inspection Program?" [level=1]
  - heading "Contact Us" [level=4]
  - heading "How Square Robot" [level=3]
  - heading "Can Help" [level=2]
  - paragraph: Square Robot's inspection specialists work with operators across every major tank-dependent industry to evaluate inspection needs, assess tank candidacy, and design inspection programs that deliver measurable safety and commercial benefits.
  - heading "Our Locations" [level=3]
  - img "Dotted world map showing Square Robot global reach"
  - heading "Office Locations" [level=3]
  - list:
    - listitem:
      - strong: Engineering, Manufacturing & Administration 40 Washington St, Suite 2000
      - text: Westborough, MA 01581
    - listitem:
      - strong: Sales & Operations
      - text: "12302 FM 529, Suite 1 Houston, TX 77041 Tel: +1 281.569.4949"
  - heading "Service Regions" [level=3]
  - list:
    - listitem: North America
    - listitem: Europe
    - listitem: Middle East
    - listitem: Asia-Pacific
    - listitem: Latin America
  - heading "Contact Us" [level=4]
  - heading "Let's Talk About" [level=3]
  - heading "Your Tanks" [level=2]
  - paragraph: inspection program, evaluate SR-3 platform compatibility, or schedule a demonstration.
  - text: Full Name
  - textbox "Full Name":
    - /placeholder: Enter Full Name
    - text: Test User
  - text: Email
  - textbox "Email":
    - /placeholder: example@domain.com
    - text: testuser@example.com
  - text: Phone +1
  - textbox "Phone":
    - /placeholder: Enter 10–13 digit number
    - text: +1-555-000-00
  - text: Phone number must be between 10 and 13 digits. Company
  - textbox "Company":
    - /placeholder: Company Name
    - text: Test Corp
  - text: Leave us a message
  - textbox "Leave us a message":
    - /placeholder: Please type your message here...
    - text: This is a test inquiry from an automated test.
  - text: How did you hear about us?
  - combobox "How did you hear about us?":
    - option "How did you hear about us?"
    - option "Google / Organic Search" [selected]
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
  47  | 
  48  |   test('TC-002: Primary navigation contains all 8 items', async ({ page }) => {
  49  |     // Navigate to homepage
  50  |     await page.goto(BASE_URL);
  51  | 
  52  |     // Use first() on each to avoid strict-mode violations when a link appears in both nav and footer
  53  |     await expect(page.getByRole('link', { name: /^home$/i }).first()).toBeVisible();
  54  |     await expect(page.getByRole('link', { name: /about us/i }).first()).toBeVisible();
  55  |     await expect(page.getByRole('link', { name: /solutions/i }).first()).toBeVisible();
  56  |     await expect(page.getByRole('link', { name: /industries/i }).first()).toBeVisible();
  57  |     await expect(page.getByRole('link', { name: /resources/i }).first()).toBeVisible();
  58  |     await expect(page.getByRole('link', { name: /get started/i }).first()).toBeVisible();
  59  |     await expect(page.getByRole('link', { name: /careers/i }).first()).toBeVisible();
  60  |     await expect(page.getByRole('link', { name: /contact us/i }).first()).toBeVisible();
  61  |   });
  62  | 
  63  |   test('TC-003: Solutions dropdown contains SR-3 Platform and Inspection Services', async ({ page }) => {
  64  |     // Navigate to homepage
  65  |     await page.goto(BASE_URL);
  66  | 
  67  |     // Hover over Solutions to reveal dropdown
  68  |     await page.getByRole('link', { name: /solutions/i }).first().hover();
  69  | 
  70  |     // Verify dropdown items are visible
  71  |     await expect(page.getByRole('link', { name: /sr-3 platform/i }).first()).toBeVisible();
  72  |     await expect(page.getByRole('link', { name: /inspection services/i }).first()).toBeVisible();
  73  |   });
  74  | 
  75  |   test('TC-003b: Solutions > SR-3 Platform navigates correctly', async ({ page }) => {
  76  |     // Navigate to homepage
  77  |     await page.goto(BASE_URL);
  78  | 
  79  |     // Open Solutions dropdown and click SR-3 Platform
  80  |     await page.getByRole('link', { name: /solutions/i }).first().hover();
  81  |     await page.getByRole('link', { name: /sr-3 platform/i }).first().click();
  82  | 
  83  |     // Verify navigation moved away from homepage (matches with or without trailing slash)
  84  |     await expect(page).not.toHaveURL(new RegExp(`^${escapeRegex(BASE_URL)}\\/?$`));
  85  |   });
  86  | 
  87  |   test('TC-004: Resources dropdown opens correctly', async ({ page }) => {
  88  |     // Navigate to homepage
  89  |     await page.goto(BASE_URL);
  90  | 
  91  |     // Hover over Resources nav item
  92  |     await page.getByRole('link', { name: /resources/i }).first().hover();
  93  | 
  94  |     // Verify dropdown items are visible
  95  |     await expect(page.getByRole('link', { name: /learn/i }).first()).toBeVisible();
  96  |     await expect(page.getByRole('link', { name: /evaluate/i }).first()).toBeVisible();
  97  |   });
  98  | 
  99  |   test('TC-018: Get Started CTA navigates to a meaningful page', async ({ page }) => {
  100 |     // Navigate to homepage
  101 |     await page.goto(BASE_URL);
  102 | 
  103 |     // Click Get Started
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
> 147 |     ).toBeVisible({ timeout: 15000 });
      |       ^ Error: expect(locator).toBeVisible() failed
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
```