# Test Plan: Square Robot Website
**URL:** http://squarerobot.centricdxb.com  
**Date:** 2026-06-08  
**Prepared by:** QA Agent  
**Scope:** Informational website — functional, content, navigation, form, responsiveness, and accessibility testing

---

## 1. Scope & Objectives

Validate that the Square Robot website:
- Displays all content sections correctly
- Navigation routes users to the correct pages/sections
- Contact form and value calculator work as expected
- The site renders properly across common viewports
- Basic accessibility standards are met
- All external/internal links are functional

---

## 2. Test Environment

| Item | Detail |
|---|---|
| Base URL | http://squarerobot.centricdxb.com |
| Browsers | Chrome (latest), Firefox (latest), Safari (latest) |
| Viewports | Desktop 1440px, Tablet 768px, Mobile 375px |
| Tools | Playwright, manual browser testing |

---

## 3. Test Scenarios

### TC-001: Homepage Load & Hero Section
**Priority:** Critical  
**Assumptions:** Fresh browser session, no cache.

**Steps:**
1. Navigate to `http://squarerobot.centricdxb.com`
2. Observe page load completion (no console errors)
3. Verify hero headline reads "The World Leader in Robotic Tank Inspection"
4. Verify the page title/tab is set (not blank)
5. Verify the hero section is fully visible without horizontal scroll

**Expected Results:**
- Page loads within 5 seconds
- Hero headline is visible and correctly spelled
- No layout overflow on desktop viewport
- No JavaScript console errors on load

---

### TC-002: Primary Navigation — Links Present
**Priority:** Critical

**Steps:**
1. Navigate to homepage
2. Locate the top navigation bar
3. Verify the following items are visible: Home, About Us, Solutions, Industries, Resources, Get Started, Careers, Contact Us
4. Confirm navigation is not obscured or clipped

**Expected Results:**
- All 8 nav items are visible
- Nav is sticky or prominently placed at top of page

---

### TC-003: Navigation — Solutions Dropdown
**Priority:** High

**Steps:**
1. Navigate to homepage
2. Hover or click on "Solutions" in the nav
3. Verify dropdown contains: SR-3 Platform, Inspection Services
4. Click "SR-3 Platform" and verify it navigates to the correct page/section
5. Return and click "Inspection Services" and verify correct navigation

**Expected Results:**
- Dropdown appears on hover/click
- Both sub-items are clickable and navigate correctly
- Browser back button returns user to homepage

---

### TC-004: Navigation — Resources Dropdown
**Priority:** High

**Steps:**
1. Hover or click "Resources" in the nav
2. Verify dropdown contains Learn and Evaluate sections
3. Click each item and confirm navigation

**Expected Results:**
- Dropdown opens correctly
- Each link routes to the correct destination (no 404s)

---

### TC-005: Key Statistics Section Visibility
**Priority:** High

**Steps:**
1. Navigate to homepage
2. Scroll to the statistics section
3. Verify the following figures are displayed:
   - 400+ tanks inspected globally
   - $170M in cost savings
   - 236,000+ confined space hours eliminated
   - 17 countries served

**Expected Results:**
- All 4 statistics are visible with correct values
- Numbers are not cut off or overlapping on any viewport

---

### TC-006: Solutions Section — SR-3 Platform Content
**Priority:** High

**Steps:**
1. Navigate to homepage
2. Scroll to the Solutions section
3. Verify SR-3 Platform card/section is visible
4. Confirm it mentions: patented navigation, corrosion detection, certified reports
5. Click the SR-3 Platform CTA/link

**Expected Results:**
- SR-3 Platform section renders correctly
- CTA navigates to the dedicated SR-3 page

---

### TC-007: Solutions Section — Inspection Services Content
**Priority:** High

**Steps:**
1. Scroll to the Solutions section on homepage
2. Verify Inspection Services content is visible
3. Confirm ROI messaging includes: eliminating downtime, reducing costs, protecting assets
4. Click the Inspection Services CTA/link

**Expected Results:**
- Content is legible and complete
- CTA navigates correctly

---

### TC-008: Industry Coverage Section
**Priority:** Medium

**Steps:**
1. Scroll to the Industries section on homepage
2. Verify the following industries are listed: Refining, Power Generation, Mining, Renewables, Aviation, Chemical
3. Click the "Industries" nav link and confirm it routes correctly

**Expected Results:**
- All 6 industries are displayed
- Industry nav link works

---

### TC-009: Resources Section — Content Types Present
**Priority:** Medium

**Steps:**
1. Navigate to Resources section (via nav or scroll)
2. Verify presence of: News/updates, Technical insights, Webinars, Case studies, White papers, Certifications

**Expected Results:**
- All resource types are listed or linked
- No placeholder or Lorem Ipsum text visible

---

### TC-010: FAQ Section
**Priority:** Medium

**Steps:**
1. Scroll to or navigate to the FAQ section
2. Verify FAQ items are present
3. Click each FAQ item to expand/collapse
4. Verify answers address: API compliance, on-stream vs. traditional inspection, tank compatibility

**Expected Results:**
- FAQs expand and collapse correctly
- Answer text is readable and complete

---

### TC-011: Contact Form — Happy Path
**Priority:** Critical

**Steps:**
1. Navigate to the Contact Us page/section
2. Fill in all fields:
   - Full Name: "Test User"
   - Email: "testuser@example.com"
   - Phone: "+1-555-000-0000"
   - Company: "Test Corp"
   - Message: "This is a test inquiry."
   - Referral Source: Select any option from dropdown
3. Click the submit button

**Expected Results:**
- Form accepts all valid inputs
- Submit button is clickable
- Success confirmation message or redirect appears after submission
- No page crash or error

---

### TC-012: Contact Form — Required Field Validation
**Priority:** High

**Steps:**
1. Navigate to Contact Us form
2. Leave all fields empty
3. Click the submit button

**Expected Results:**
- Form does not submit
- Validation messages appear on required fields
- Page does not navigate away

---

### TC-013: Contact Form — Invalid Email Validation
**Priority:** High

**Steps:**
1. Navigate to Contact Us form
2. Enter an invalid email: "notanemail"
3. Fill remaining required fields with valid data
4. Click submit

**Expected Results:**
- Form does not submit
- Email field shows a validation error

---

### TC-014: Value Calculator — Input and Output
**Priority:** High

**Steps:**
1. Navigate to the Value Calculator section
2. Enter valid values into all calculator input fields
3. Observe calculated output (labor hours saved, cost savings estimate)

**Expected Results:**
- Calculator accepts numeric input
- Output updates dynamically or on click
- No NaN, undefined, or blank results shown

---

### TC-015: Value Calculator — Invalid Input Handling
**Priority:** Medium

**Steps:**
1. Navigate to Value Calculator
2. Enter non-numeric characters (e.g., letters, symbols) into numeric fields
3. Observe behavior

**Expected Results:**
- Fields reject or sanitize non-numeric input
- No JavaScript error or crash

---

### TC-016: Footer — Content and Links
**Priority:** Medium

**Steps:**
1. Scroll to the footer
2. Verify the following are present:
   - Office address: 40 Washington St, Suite 2000, Westborough, MA 01581
   - Phone: +1-617-274-8389
   - Email: info@squarerobot.com
   - LinkedIn and YouTube social icons
   - Privacy Policy link
3. Click the Privacy Policy link
4. Click LinkedIn and YouTube icons

**Expected Results:**
- All contact details are visible
- Privacy Policy opens correct page (no 404)
- Social links open in a new tab to correct platforms

---

### TC-017: Internal Links — No Broken Links (Happy Path)
**Priority:** High

**Steps:**
1. Starting from homepage, click every internal nav link
2. Verify each link loads a valid page (200 response, content visible)
3. Use browser back to return after each

**Expected Results:**
- No 404 or 500 errors
- Each page loads content relevant to the link label

---

### TC-018: "Get Started" CTA
**Priority:** High

**Steps:**
1. Click the "Get Started" button/link in the navigation
2. Observe where it routes (contact form, signup, or dedicated page)

**Expected Results:**
- Routes to a meaningful destination (not homepage)
- Page content is relevant to getting started

---

### TC-019: Careers Page
**Priority:** Medium

**Steps:**
1. Click "Careers" in the navigation
2. Verify the careers page loads
3. Check for job listings, application process, or relevant content

**Expected Results:**
- Careers page loads with content
- If no open positions, a "no positions available" message is shown (not a blank page)

---

### TC-020: Responsive Layout — Tablet (768px)
**Priority:** High

**Steps:**
1. Set browser viewport to 768px width
2. Navigate to homepage
3. Check: navigation (hamburger menu or adapted layout), hero section, statistics, contact form

**Expected Results:**
- Navigation adapts correctly (no overlap/overflow)
- All sections stack properly
- Touch targets are adequately sized

---

### TC-021: Responsive Layout — Mobile (375px)
**Priority:** High

**Steps:**
1. Set browser viewport to 375px width
2. Navigate to homepage
3. Verify hamburger menu exists and opens/closes correctly
4. Scroll through all sections
5. Navigate to contact form and verify all fields are usable

**Expected Results:**
- No horizontal scroll on any section
- Hamburger menu is functional
- Form fields are full-width and keyboard-accessible
- Text is legible (no tiny font sizes)

---

### TC-022: Page Title & Meta — Basic SEO
**Priority:** Low

**Steps:**
1. Navigate to homepage
2. Check browser tab title (should not be blank or "Untitled")
3. Inspect page for meta description tag
4. Check for an `<h1>` tag on the homepage

**Expected Results:**
- Page title is descriptive and includes "Square Robot" or similar
- Meta description is present and not empty
- Exactly one `<h1>` exists on the homepage

---

### TC-023: Accessibility — Keyboard Navigation
**Priority:** Medium

**Steps:**
1. Navigate to homepage
2. Press Tab repeatedly to cycle through interactive elements
3. Verify focus indicators are visible on all focusable elements
4. Navigate to contact form and complete it using keyboard only

**Expected Results:**
- All links, buttons, and form fields are reachable via Tab
- Focus indicator (outline) is visible
- No keyboard traps

---

### TC-024: Accessibility — Images Alt Text
**Priority:** Medium

**Steps:**
1. Navigate to homepage
2. Inspect all images for `alt` attributes
3. Verify decorative images have `alt=""` and informational images have descriptive alt text

**Expected Results:**
- No images with missing `alt` attributes
- Alt text is meaningful for content images

---

### TC-025: Page Load Performance — Basic Check
**Priority:** Low

**Steps:**
1. Open browser DevTools → Network tab
2. Navigate to homepage with cache disabled (hard reload)
3. Observe total page load time and number of requests

**Expected Results:**
- Page loads in under 5 seconds on a standard connection
- No console errors (404s for assets, JS errors)

---

## 4. Out of Scope

- Backend server testing
- Database validation
- Security/penetration testing
- Load/stress testing

---

## 5. Pass/Fail Criteria

| Severity | Definition |
|---|---|
| Critical | Core functionality broken (homepage fails to load, contact form crashes) — test run fails |
| High | Important feature broken (nav links 404, form validation absent) — must fix before release |
| Medium | Minor functional gap — fix in next iteration |
| Low | Cosmetic or SEO issue — log for backlog |

---

## 6. Test Execution Checklist

- [ ] TC-001 Homepage Load
- [ ] TC-002 Nav Links Present
- [ ] TC-003 Solutions Dropdown
- [ ] TC-004 Resources Dropdown
- [ ] TC-005 Statistics Visibility
- [ ] TC-006 SR-3 Platform Content
- [ ] TC-007 Inspection Services Content
- [ ] TC-008 Industries Section
- [ ] TC-009 Resources Content Types
- [ ] TC-010 FAQ Section
- [ ] TC-011 Contact Form Happy Path
- [ ] TC-012 Contact Form Required Fields
- [ ] TC-013 Contact Form Invalid Email
- [ ] TC-014 Value Calculator Happy Path
- [ ] TC-015 Value Calculator Invalid Input
- [ ] TC-016 Footer Content & Links
- [ ] TC-017 Internal Links
- [ ] TC-018 Get Started CTA
- [ ] TC-019 Careers Page
- [ ] TC-020 Responsive Tablet
- [ ] TC-021 Responsive Mobile
- [ ] TC-022 SEO Basics
- [ ] TC-023 Keyboard Navigation
- [ ] TC-024 Images Alt Text
- [ ] TC-025 Page Load Performance
