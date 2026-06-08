import { test, expect } from '@playwright/test';

const BASE_URL = 'http://squarerobot.centricdxb.com';

// Escapes special regex characters in a plain string so it can be used safely inside new RegExp()
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ─── Homepage & Content ───────────────────────────────────────────────────────

test.describe('Homepage & Content', () => {

  test('TC-001: Homepage loads with correct hero headline', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Verify page title is not blank
    await expect(page).not.toHaveTitle('');

    // Verify hero headline is visible
    await expect(
      page.getByText('The World Leader in Robotic Tank Inspection').first()
    ).toBeVisible();
  });

  test('TC-005: Key statistics are visible', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Scroll to statistics section
    await page.evaluate(() => window.scrollBy(0, 600));

    // Wait for animated counters to finish
    await page.waitForTimeout(2000);

    // Verify each statistic is present (site renders 236000+ without comma)
    await expect(page.getByText(/400\+/).first()).toBeVisible();
    await expect(page.getByText(/\$170M/).first()).toBeVisible();
    await expect(page.getByText(/236000\+/).first()).toBeVisible();
    await expect(page.getByText(/17 countries/i).first()).toBeVisible();
  });

});

// ─── Navigation ───────────────────────────────────────────────────────────────

test.describe('Navigation', () => {

  test('TC-002: Primary navigation contains all 8 items', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Use first() on each to avoid strict-mode violations when a link appears in both nav and footer
    await expect(page.getByRole('link', { name: /^home$/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /about us/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /solutions/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /industries/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /resources/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /get started/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /careers/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /contact us/i }).first()).toBeVisible();
  });

  test('TC-003: Solutions dropdown contains SR-3 Platform and Inspection Services', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Hover over Solutions to reveal dropdown
    await page.getByRole('link', { name: /solutions/i }).first().hover();

    // Verify dropdown items are visible
    await expect(page.getByRole('link', { name: /sr-3 platform/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /inspection services/i }).first()).toBeVisible();
  });

  test('TC-003b: Solutions > SR-3 Platform navigates correctly', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Open Solutions dropdown and click SR-3 Platform
    await page.getByRole('link', { name: /solutions/i }).first().hover();
    await page.getByRole('link', { name: /sr-3 platform/i }).first().click();

    // Verify navigation moved away from homepage (matches with or without trailing slash)
    await expect(page).not.toHaveURL(new RegExp(`^${escapeRegex(BASE_URL)}\\/?$`));
  });

  test('TC-004: Resources dropdown opens correctly', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Hover over Resources nav item
    await page.getByRole('link', { name: /resources/i }).first().hover();

    // Verify dropdown items are visible
    await expect(page.getByRole('link', { name: /learn/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /evaluate/i }).first()).toBeVisible();
  });

  test('TC-018: Get Started CTA navigates to a meaningful page', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Click Get Started
    await page.getByRole('link', { name: /get started/i }).first().click();

    // Verify user landed on a different page (not the bare homepage)
    await expect(page).not.toHaveURL(new RegExp(`^${escapeRegex(BASE_URL)}\\/?$`));

    // Verify page has a visible heading
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });

});

// ─── Contact Form ─────────────────────────────────────────────────────────────

test.describe('Contact Form', () => {

  test('TC-011: Happy path — submit form with valid data', async ({ page }) => {
    // Navigate to Contact Us page
    await page.goto(`${BASE_URL}/contact-us`);

    // Fill Full Name
    await page.getByLabel(/full name/i).fill('Test User');

    // Fill Email
    await page.getByLabel(/email/i).fill('testuser@example.com');

    // Fill Phone
    await page.getByLabel(/phone/i).fill('+1-555-000-0000');

    // Fill Company
    await page.getByLabel(/company/i).fill('Test Corp');

    // Fill Message
    await page.getByLabel(/message/i).fill('This is a test inquiry from an automated test.');

    // Select a referral source from dropdown
    await page.getByLabel(/referral source|how did you hear/i).selectOption({ index: 1 });

    // Submit the form
    await page.getByRole('button', { name: /submit|send/i }).click();

    // Verify success message — site returns "Your message has been sent"
    await expect(
      page.getByText(/message has been sent|we will be in touch|thank you|success/i).first()
    ).toBeVisible({ timeout: 15000 });
  });

  test('TC-012: Validation — empty form submit shows errors', async ({ page }) => {
    // Navigate to Contact Us page
    await page.goto(`${BASE_URL}/contact-us`);

    // Submit without filling any field
    await page.getByRole('button', { name: /submit|send/i }).click();

    // Verify validation errors — site adds is-invalid class to invalid fields
    const invalidField = page.locator('.is-invalid, [class*="contact-field-error"]:not(:empty)').first();
    await expect(invalidField).toBeVisible();

    // Verify page did not navigate away — use plain string containment, not a raw regex with unescaped URL
    expect(page.url()).toContain('squarerobot.centricdxb.com');
  });

  test('TC-013: Validation — invalid email shows error', async ({ page }) => {
    // Navigate to Contact Us page
    await page.goto(`${BASE_URL}/contact-us`);

    // Fill required fields with valid data
    await page.getByLabel(/full name/i).fill('Test User');
    await page.getByLabel(/company/i).fill('Test Corp');
    await page.getByLabel(/message/i).fill('Test message');

    // Enter an invalid email
    await page.getByLabel(/email/i).fill('notanemail');

    // Submit the form
    await page.getByRole('button', { name: /submit|send/i }).click();

    // Site adds Bootstrap is-invalid class (no aria-invalid attribute)
    const emailField = page.getByLabel(/email/i);
    await expect(emailField).toHaveClass(/is-invalid/);
  });

});

// ─── Footer ───────────────────────────────────────────────────────────────────

test.describe('Footer', () => {

  test('TC-016: Footer displays contact info and working links', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    const footer = page.locator('footer');

    // Verify office address
    await expect(footer.getByText(/40 Washington St/i)).toBeVisible();

    // Verify phone number — site displays as +1 617-274-8389
    await expect(footer.getByText(/617.274.8389/)).toBeVisible();

    // Verify email address
    await expect(footer.getByText(/info@squarerobot\.com/i)).toBeVisible();

    // Verify Privacy Policy link exists
    await expect(footer.getByRole('link', { name: /privacy policy/i })).toBeVisible();

    // Verify LinkedIn social link is present
    await expect(footer.getByRole('link', { name: /linkedin/i })).toBeVisible();

    // Verify YouTube social link is present
    await expect(footer.getByRole('link', { name: /youtube/i })).toBeVisible();
  });

  test('TC-016b: Privacy Policy page loads real content', async ({ page }) => {
    // Navigate directly to privacy policy (link opens same-tab)
    await page.goto(`${BASE_URL}/privacy-policy`);
    await page.waitForLoadState('domcontentloaded');

    // Verify it is not a 404 and has real legal content
    await expect(page.locator('body')).not.toContainText(/404|not found/i);
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });

});

// ─── Responsive Layout ────────────────────────────────────────────────────────

test.describe('Responsive Layout', () => {

  test('TC-021: Mobile (375px) — hamburger menu opens and closes', async ({ browser }) => {
    // Create mobile context
    const context = await browser.newContext({
      viewport: { width: 375, height: 812 },
    });
    const page = await context.newPage();

    // Navigate to homepage
    await page.goto(BASE_URL);

    // Hamburger button should be visible on mobile
    const hamburger = page.locator(
      '[class*="hamburger"], [class*="menu-toggle"], [aria-label*="menu"], button[class*="nav"]'
    ).first();
    await expect(hamburger).toBeVisible();

    // Open hamburger menu
    await hamburger.click();

    // Nav links should now be visible
    await expect(page.getByRole('link', { name: /home/i }).first()).toBeVisible();

    // Close hamburger menu
    await hamburger.click();

    // Mobile nav drawer/container should be collapsed — check the nav wrapper is hidden
    const mobileNav = page.locator('[class*="collapse"], [class*="mobile-nav"], [class*="nav-menu"]').first();
    await expect(mobileNav).not.toBeVisible();

    await context.close();
  });

  test('TC-021b: Mobile (375px) — no horizontal scroll on homepage', async ({ browser }) => {
    // Create mobile context
    const context = await browser.newContext({
      viewport: { width: 375, height: 812 },
    });
    const page = await context.newPage();

    // Navigate to homepage
    await page.goto(BASE_URL);

    // Scroll through all sections
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Check for horizontal overflow
    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalScroll).toBe(false);

    await context.close();
  });

  test('TC-020: Tablet (768px) — no horizontal scroll and layout adapts', async ({ browser }) => {
    // Create tablet context
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
    });
    const page = await context.newPage();

    // Navigate to homepage
    await page.goto(BASE_URL);

    // Verify no horizontal scroll
    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalScroll).toBe(false);

    // Verify hero headline still visible
    await expect(
      page.getByText('The World Leader in Robotic Tank Inspection').first()
    ).toBeVisible();

    await context.close();
  });

});

// ─── Accessibility (Basic) ────────────────────────────────────────────────────

test.describe('Accessibility Basics', () => {

  test('TC-022: Page has a non-empty title and one h1', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Title must not be blank
    const title = await page.title();
    expect(title.trim().length).toBeGreaterThan(0);

    // Exactly one h1 on the page
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);
  });

  test('TC-024: All images have alt attributes', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Find images without alt attribute
    const imagesWithoutAlt = await page.locator('img:not([alt])').count();
    expect(imagesWithoutAlt).toBe(0);
  });

  test('TC-023: Keyboard navigation — Tab reaches interactive elements', async ({ page }) => {
    // Navigate to homepage
    await page.goto(BASE_URL);

    // Tab through first 5 interactive elements and verify focus lands on one
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
    }

    // At least one element should be focused
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
    expect(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']).toContain(focusedTag);
  });

});
