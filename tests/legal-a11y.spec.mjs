import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SITE = ['index.html', 'about.html', 'buying.html', 'selling.html', 'listings.html'];
const LEGAL = ['privacy.html', 'terms.html', 'cookies.html', 'refund-policy.html'];
const ALL = [...SITE, ...LEGAL];
const FORM_PAGES = ['index.html', 'about.html', 'buying.html', 'selling.html'];

async function fillAllButConsent(page) {
  await page.fill('#name', 'Test Person');
  await page.fill('#email', 'test@example.com');
  await page.selectOption('#interest', 'buying');
  await page.fill('#message', 'Test only, not sent.');
}

test.describe('legal pages', () => {
  for (const f of LEGAL) {
    test(`${f} loads cleanly with draft notice, date and policy content`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      const res = await page.goto('/' + f);
      expect(res.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('.draft-note')).toContainText('not formal legal advice');
      await expect(page.locator('.legal-updated time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      await expect(page.locator('.legal-toc a').first()).toBeVisible();
      // every table-of-contents link points at a heading on the page
      const ids = await page.locator('.legal-toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href').slice(1)));
      for (const id of ids) await expect(page.locator(`h2#${id}`)).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }

  test('policy pages cover the required New Zealand points', async ({ page }) => {
    await page.goto('/privacy.html');
    let t = await page.locator('main').innerText();
    for (const s of ['Privacy Act 2020', 'IPP 12', 'IPP 6', 'IPP 7', 'privacy.org.nz', '[Privacy Officer name]', 'United States']) expect(t).toContain(s);
    await page.goto('/terms.html');
    t = await page.locator('main').innerText();
    for (const s of ['Consumer Guarantees Act 1993', 'Fair Trading Act 1986', 'laws of New Zealand', 'not legal, financial', 'not a registered valuation', 'Copyright Act 1994']) expect(t).toContain(s);
    await page.goto('/cookies.html');
    t = await page.locator('main').innerText();
    for (const s of ['does not set any cookies', 'Meta Pixel', 'Google Analytics']) expect(t).toContain(s);
    await page.goto('/refund-policy.html');
    t = await page.locator('main').innerText();
    for (const s of ['cannot buy anything or pay any money', 'Real Estate Agents Act 2008', 'section 130', 'Consumer Guarantees Act 1993', '[Agency cancellation/refund terms placeholder]']) expect(t).toContain(s);
  });
});

test.describe('footer: legal links and website details on every page', () => {
  for (const f of ALL) {
    test(f, async ({ page, request }) => {
      await page.goto('/' + f);
      const legal = page.locator('footer nav[aria-label="Legal"] a');
      await expect(legal).toHaveText(['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Refund & Cancellation Policy']);
      for (const href of await legal.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
        expect((await request.get('/' + href)).status(), href).toBe(200);
      }
      const details = page.locator('footer [data-website-details]');
      await expect(details).toContainText('Shelter Realty Ltd, Licensed REAA 2008');
      await expect(details).toContainText('[REA licence number]');
      await expect(details).toContainText('[NZBN / company number]');
      await expect(details).toContainText('288 Te Atatu Road');
      await expect(details).toContainText('027 818 3669');
      await expect(details.locator('a[href^="https://www.rea.govt.nz/"]')).toHaveCount(2);
      await expect(details.locator('a[href="https://www.settled.govt.nz/"]')).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('© 2026 Espee Kaipo');
      await expect(page.locator('a[href="#[privacy policy]"]')).toHaveCount(0);
    });
  }
});

test.describe('form consent', () => {
  for (const f of FORM_PAGES) {
    test(`${f}: consent is unchecked, required, linked, and blocks sending when unticked`, async ({ page }) => {
      await page.goto('/' + f);
      const box = page.locator('#consent');
      await expect(box).not.toBeChecked();
      await expect(box).toHaveAttribute('required', '');
      await expect(box).toHaveAttribute('aria-required', 'true');
      await expect(page.locator('label[for="consent"] a[href="privacy.html"]')).toHaveCount(1);
      await expect(page.locator('label[for="consent"] a[href="terms.html"]')).toHaveCount(1);
      await expect(page.locator('fieldset.consent legend')).toHaveText('Privacy and consent');
      await fillAllButConsent(page);
      await page.click('form[data-contact-form] button[type="submit"]');
      await expect(box).toHaveAttribute('aria-invalid', 'true');
      await expect(page.locator('#consent-error')).toBeVisible();
      await expect(page.locator('#consent-error')).toContainText('tick the box');
      await expect(box).toBeFocused();
      await expect(page.locator('[data-form-status]')).not.toContainText('not connected yet');
      await expect(page.locator('[data-form-status]')).toHaveAttribute('aria-live', 'polite');
      // ticking clears the error and allows the (placeholder) submission
      await box.check();
      await expect(page.locator('#consent-error')).toBeHidden();
      await expect(box).not.toHaveAttribute('aria-invalid', 'true');
      await page.click('form[data-contact-form] button[type="submit"]');
      await expect(page.locator('[data-form-status]')).toContainText('not connected yet');
    });
  }

  test('without JavaScript, native validation still blocks an unticked consent box', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    const posts = [];
    page.on('request', (r) => { if (r.method() !== 'GET') posts.push(r.url()); });
    await page.goto('/index.html');
    await fillAllButConsent(page);
    expect(await page.locator('form[data-contact-form]').evaluate((f) => f.checkValidity())).toBe(false);
    await page.click('form[data-contact-form] button[type="submit"]');
    await page.waitForTimeout(300);
    expect(posts).toEqual([]);
    expect(page.url()).toContain('/index.html');
    await ctx.close();
  });

  test('empty submit: every required field gets a linked error and focus moves to the first', async ({ page }) => {
    await page.goto('/about.html');
    await page.click('form[data-contact-form] button[type="submit"]');
    for (const id of ['name', 'email', 'interest', 'message', 'consent']) {
      const c = page.locator('#' + id);
      await expect(c).toHaveAttribute('aria-invalid', 'true');
      const describedby = await c.getAttribute('aria-describedby');
      expect(describedby).toContain(id + '-error');
      await expect(page.locator(`#${id}-error`)).toBeVisible();
    }
    await expect(page.locator('#name')).toBeFocused();
    await expect(page.locator('[data-form-status]')).toContainText('Please fix 5 fields');
    await page.fill('#email', 'not-an-email');
    await page.locator('#email').blur();
    await expect(page.locator('#email-error')).toContainText('name@example.com');
  });

  test('no marketing opt-in is pre-ticked anywhere', async ({ page }) => {
    for (const f of FORM_PAGES) {
      await page.goto('/' + f);
      expect(await page.locator('form input[type="checkbox"]:checked').count()).toBe(0);
    }
  });
});

test.describe('keyboard-only use', () => {
  test('skip link is the first stop and moves focus to main', async ({ page }) => {
    for (const f of ALL) {
      await page.goto('/' + f);
      await page.keyboard.press('Tab');
      const skip = page.locator('a.skip-link');
      await expect(skip).toBeFocused();
      await expect(skip).toBeVisible();
      await page.keyboard.press('Enter');
      expect(page.url()).toContain('#main');
    }
  });

  test('form can be completed and sent with the keyboard alone', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('#name').focus();
    await page.keyboard.type('Keyboard Person');
    await page.keyboard.press('Tab');
    await expect(page.locator('#email')).toBeFocused();
    await page.keyboard.type('kb@example.com');
    await page.keyboard.press('Tab');
    await expect(page.locator('#phone')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#interest')).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');
    await expect(page.locator('#address')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#message')).toBeFocused();
    await page.keyboard.type('Sent with the keyboard only.');
    // Tab through the Privacy Policy link in the note, then to the checkbox
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(page.locator('#consent')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.locator('#consent')).toBeChecked();
    // Two policy links inside the label, then the submit button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(page.locator('form[data-contact-form] button[type="submit"]')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-form-status]')).toContainText('not connected yet');
  });

  test('silent walkthrough video has a keyboard-operable text description', async ({ page }) => {
    await page.goto('/index.html');
    const summary = page.locator('#walkthrough details.video-desc summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#walkthrough details.video-desc')).toHaveAttribute('open', '');
    await expect(page.locator('#walkthrough details.video-desc p')).toContainText('living room');
  });

  test('form controls show a visible focus outline', async ({ page }) => {
    await page.goto('/index.html');
    await page.locator('#name').focus();
    await page.keyboard.press('Tab');
    const outline = await page.locator('#email').evaluate((el) => getComputedStyle(el).outlineStyle + ' ' + getComputedStyle(el).outlineWidth);
    expect(outline).toMatch(/solid 2px/);
  });

  test('mobile menu: Escape closes it and returns focus to the toggle', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    for (const f of ['index.html', 'privacy.html']) {
      await page.goto('/' + f);
      const toggle = page.locator('[data-menu-toggle]');
      await toggle.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#site-menu')).toBeVisible();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(page.locator('#site-menu')).toBeHidden();
      await expect(toggle).toBeFocused();
    }
    await ctx.close();
  });
});

test.describe('page structure, images and privacy footprint', () => {
  for (const f of ALL) {
    test(`${f}: lang, one h1, landmarks, alt on every image, no cookies or storage`, async ({ page }) => {
      const external = [];
      page.on('request', (r) => { if (new URL(r.url()).hostname !== '127.0.0.1') external.push(r.url()); });
      await page.goto('/' + f);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-NZ');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('header.site-header')).toHaveCount(1);
      await expect(page.locator('main#main')).toHaveCount(1);
      await expect(page.locator('footer.site-footer')).toHaveCount(1);
      await expect(page.locator('nav[aria-label="Primary"]')).toHaveCount(1);
      const missingAlt = await page.locator('img:not([alt])').count();
      expect(missingAlt).toBe(0);
      // Headings never skip a level going down
      const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
      for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1], `${f} heading ${i}`).toBeLessThanOrEqual(1);
      await page.waitForTimeout(200);
      expect(await page.context().cookies()).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(external).toEqual([]);
    });
  }
});

test.describe('axe: no WCAG 2.1 A/AA violations (all pages, incl. legal and error states)', () => {
  for (const f of ALL) {
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      test(`${f} @${w}`, async ({ browser }) => {
        const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: w, height: h } });
        const p = await ctx.newPage();
        await p.goto('/' + f);
        await p.waitForTimeout(300);
        if (FORM_PAGES.includes(f)) {
          // Check the form in its error state and with the status message showing
          await p.click('form[data-contact-form] button[type="submit"]');
        }
        const results = await new AxeBuilder({ page: p })
          .exclude('.footer-word')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
        await ctx.close();
      });
    }
  }

  test('success message colour meets 4.5:1', async ({ page }) => {
    await page.goto('/index.html');
    await fillAllButConsent(page);
    await page.check('#consent');
    await page.click('form[data-contact-form] button[type="submit"]');
    const results = await new AxeBuilder({ page }).include('[data-form-status]').withTags(['wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });
});
