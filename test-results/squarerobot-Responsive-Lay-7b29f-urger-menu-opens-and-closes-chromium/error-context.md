# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: squarerobot.spec.ts >> Responsive Layout >> TC-021: Mobile (375px) — hamburger menu opens and closes
- Location: tests\squarerobot.spec.ts:235:7

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  locator('[class*="collapse"], [class*="mobile-nav"], [class*="nav-menu"]').first()
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" with timeout 5000ms
  - waiting for locator('[class*="collapse"], [class*="mobile-nav"], [class*="nav-menu"]').first()
    3 × locator resolved to <div id="mainNavbar" class="navbar-collapse collapsing">…</div>
      - unexpected value "visible"
    10 × locator resolved to <div id="mainNavbar" class="navbar-collapse collapse show">…</div>
       - unexpected value "visible"

```

```yaml
- list:
  - listitem
  - listitem
  - listitem
  - listitem
  - listitem
  - listitem
  - listitem
```

# Test source

```ts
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
> 262 |     await expect(mobileNav).not.toBeVisible();
      |                                 ^ Error: expect(locator).not.toBeVisible() failed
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